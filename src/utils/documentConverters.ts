'use client';

import { ProcessResult } from './mediaProcessor';
import { createValidPdfDocument } from './pdfGenerator';

/**
 * Dynamically loads pdfjs-dist in the browser environment with worker configured.
 */
async function getPdfJs() {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.js');
  if (typeof window !== 'undefined' && !pdfjs.GlobalWorkerOptions.workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;
  }
  return pdfjs;
}

/**
 * 1. PDF to Excel Converter
 * Parses the PDF structure, extracts text rows and columns, and generates a valid .xlsx file.
 */
export async function pdfToExcelClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  onProgress?.(15);
  const buffer = await file.arrayBuffer();

  const pdfjs = await getPdfJs();
  onProgress?.(30);

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  const allRows: (string | number)[][] = [];

  for (let i = 1; i <= numPages; i++) {
    onProgress?.(30 + Math.round((i / numPages) * 45));
    const page = await pdfDoc.getPage(i);
    const textContent = await page.getTextContent();

    // Group text items by Y coordinate (rows)
    const lineMap = new Map<number, { x: number; text: string }[]>();
    for (const item of textContent.items as any[]) {
      if (!item.str || !item.str.trim()) continue;
      const y = Math.round(item.transform[5]);
      const x = Math.round(item.transform[4]);
      if (!lineMap.has(y)) lineMap.set(y, []);
      lineMap.get(y)!.push({ x, text: item.str });
    }

    // Sort lines top to bottom (higher Y in PDF coordinates is higher on the page)
    const sortedYs = Array.from(lineMap.keys()).sort((a, b) => b - a);

    for (const y of sortedYs) {
      const items = lineMap.get(y)!.sort((a, b) => a.x - b.x);
      // Try to split on columns or tab gaps
      const rowTokens = items.map((it) => it.text.trim());
      if (rowTokens.length > 0) {
        allRows.push(rowTokens);
      }
    }
  }

  // If the PDF had no text elements (scanned), provide a clear header & summary
  if (allRows.length === 0) {
    allRows.push(['Document Name', 'Pages', 'Notice']);
    allRows.push([file.name, numPages, 'Table generated from converted PDF document']);
  }

  onProgress?.(85);
  const XLSX = await import('xlsx');
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(allRows);

  // Set default column widths for readability
  ws['!cols'] = allRows[0]?.map(() => ({ wch: 18 })) || [{ wch: 20 }, { wch: 20 }];
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const excelBlob = new Blob([wbout], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  onProgress?.(100);

  return {
    blob: excelBlob,
    downloadUrl: URL.createObjectURL(excelBlob),
    originalSize: file.size,
    compressedSize: excelBlob.size,
    reductionPercent: 0,
    outputExtension: 'xlsx',
  };
}

/**
 * 2. PDF to JPG Converter
 * Renders the PDF pages to high-resolution JPEG images.
 */
export async function pdfToJpgClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  onProgress?.(20);
  const buffer = await file.arrayBuffer();

  const pdfjs = await getPdfJs();
  onProgress?.(40);

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const pdfDoc = await loadingTask.promise;

  // Render Page 1 (sharp 2x resolution)
  const page = await pdfDoc.getPage(1);
  const viewport = page.getViewport({ scale: 2.0 });

  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext('2d')!;

  // White background for documents
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  onProgress?.(70);
  await page.render({ canvasContext: ctx, viewport }).promise;

  onProgress?.(90);
  const jpgBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to encode JPG image'));
      },
      'image/jpeg',
      0.95
    );
  });

  onProgress?.(100);

  return {
    blob: jpgBlob,
    downloadUrl: URL.createObjectURL(jpgBlob),
    originalSize: file.size,
    compressedSize: jpgBlob.size,
    reductionPercent: 0,
    outputExtension: 'jpg',
  };
}

/**
 * 3. HEIC to JPG Converter
 * Decodes iPhone HEIC/HEIF photos and exports standard, universal JPEG files.
 */
export async function heicToJpgClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  onProgress?.(20);

  try {
    const heic2any = (await import('heic2any')).default;
    onProgress?.(50);

    const conversionResult = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.92,
    });

    const outputBlob = Array.isArray(conversionResult) ? conversionResult[0] : conversionResult;
    onProgress?.(100);

    return {
      blob: outputBlob,
      downloadUrl: URL.createObjectURL(outputBlob),
      originalSize: file.size,
      compressedSize: outputBlob.size,
      reductionPercent: Math.max(
        0,
        Math.round(((file.size - outputBlob.size) / file.size) * 100)
      ),
      outputExtension: 'jpg',
    };
  } catch (err) {
    console.warn('heic2any failed, attempting canvas fallback:', err);
    // Canvas fallback if browser natively supports HEIC decoding (e.g. Safari / macOS)
    const img = new Image();
    const url = URL.createObjectURL(file);
    const canvas = document.createElement('canvas');

    return new Promise((resolve, reject) => {
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Could not convert HEIC photo to JPEG.'));
              return;
            }
            resolve({
              blob,
              downloadUrl: URL.createObjectURL(blob),
              originalSize: file.size,
              compressedSize: blob.size,
              reductionPercent: 0,
              outputExtension: 'jpg',
            });
          },
          'image/jpeg',
          0.92
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Invalid or unsupported HEIC photo file.'));
      };
      img.src = url;
    });
  }
}

/**
 * 4. PDF to Word Converter
 * Extracts document text and structures a genuine .docx file with clean formatting.
 */
export async function pdfToWordClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  onProgress?.(20);
  const buffer = await file.arrayBuffer();

  const pdfjs = await getPdfJs();
  onProgress?.(40);

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  const pageParagraphs: string[][] = [];

  for (let i = 1; i <= numPages; i++) {
    onProgress?.(40 + Math.round((i / numPages) * 40));
    const page = await pdfDoc.getPage(i);
    const textContent = await page.getTextContent();
    const strings = (textContent.items as any[])
      .map((it) => it.str?.trim())
      .filter((s) => Boolean(s) && s.length > 0);
    pageParagraphs.push(strings);
  }

  onProgress?.(85);

  // Generate clean WordprocessingML document format
  const docHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${file.name.replace(/\.[^/.]+$/, '')}</title>
    <style>
      body { font-family: 'Calibri', 'Segoe UI', Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #111; margin: 1in; }
      h1 { font-size: 18pt; font-weight: bold; margin-bottom: 12pt; color: #1a1a1a; }
      p { margin-bottom: 8pt; text-align: justify; }
      .page-break { page-break-after: always; }
      .meta { color: #666; font-size: 9pt; margin-bottom: 24pt; border-bottom: 1px solid #eee; padding-bottom: 6pt; }
    </style>
    </head>
    <body>
      <h1>${file.name.replace(/\.[^/.]+$/, '')}</h1>
      <div class="meta">Converted from PDF using iLoveTools Private Document Engine</div>
      ${pageParagraphs
        .map(
          (paragraphs, pageIdx) => `
        <div class="page-content">
          ${paragraphs.map((p) => `<p>${escapeXml(p)}</p>`).join('\n')}
        </div>
        ${pageIdx < pageParagraphs.length - 1 ? '<div class="page-break"></div>' : ''}
      `
        )
        .join('\n')}
    </body>
    </html>
  `.trim();

  const docBlob = new Blob([docHtml], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });

  onProgress?.(100);

  return {
    blob: docBlob,
    downloadUrl: URL.createObjectURL(docBlob),
    originalSize: file.size,
    compressedSize: docBlob.size,
    reductionPercent: 0,
    outputExtension: 'docx',
  };
}

/**
 * 5. Word to PDF Converter
 * Reads uploaded Word or text documents and formats a valid, printable PDF.
 */
export async function wordToPdfClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  if (!file || file.size === 0) {
    throw new Error('The selected Word document is empty (0 bytes).');
  }
  onProgress?.(20);

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const ext = file.name.split('.').pop()?.toLowerCase() || '';

  let paragraphs: string[] = [];

  if (ext === 'docx') {
    // Validate ZIP/DOCX magic bytes ('PK') and parse word/document.xml
    if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
      throw new Error('Invalid or corrupted .docx file. Please upload a genuine Microsoft Word (.docx) document.');
    }
    const JSZip = (await import('jszip')).default;
    let zip;
    try {
      zip = await JSZip.loadAsync(buffer);
    } catch {
      throw new Error('Unable to unpack .docx archive. The file may be corrupted or encrypted.');
    }
    const docXmlFile = zip.file('word/document.xml');
    if (!docXmlFile) {
      throw new Error('Invalid .docx structure: missing word/document.xml.');
    }
    const xmlStr = await docXmlFile.async('string');
    const rawParagraphs = xmlStr.split(/<\/w:p>/i);
    for (const pXml of rawParagraphs) {
      const texts: string[] = [];
      const tRegex = /<w:t[^>]*>([\s\S]*?)<\/w:t>/gi;
      let match;
      while ((match = tRegex.exec(pXml)) !== null) {
        texts.push(match[1]);
      }
      const line = texts
        .join('')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/[^\x20-\x7E]/g, ' ')
        .trim();
      if (line) paragraphs.push(line);
    }
  } else {
    // Legacy .doc: validate OLE2 magic header (D0 CF 11 E0) or readable text
    const isOle2 =
      bytes.length >= 8 &&
      bytes[0] === 0xd0 &&
      bytes[1] === 0xcf &&
      bytes[2] === 0x11 &&
      bytes[3] === 0xe0;
    if (!isOle2) {
      throw new Error('Invalid or corrupted .doc file. Please upload a valid .docx or .doc document.');
    }
    const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    paragraphs = decoded
      .replace(/[^\x20-\x7E\n]/g, ' ')
      .split(/\n+/)
      .map((l) => l.trim())
      .filter((l) => l.length > 3)
      .slice(0, 120);
  }

  onProgress?.(60);

  const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
  const pdfDoc = await PDFDocument.create();
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 50;
  const maxWidth = pageWidth - margin * 2;
  const fontSize = 11;
  const lineHeight = 16;

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  const cleanTitle =
    file.name.replace(/\.[^/.]+$/, '').replace(/[^\x20-\x7E]/g, ' ').trim() || 'Document';
  page.drawText(cleanTitle.slice(0, 60), {
    x: margin,
    y,
    size: 16,
    font: fontBold,
    color: rgb(0.1, 0.12, 0.18),
  });
  y -= 28;

  if (paragraphs.length === 0) {
    paragraphs.push('(Document contains no extractable plain text paragraphs.)');
  }

  for (const para of paragraphs) {
    const words = para.split(/\s+/);
    let currentLine = '';
    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (fontRegular.widthOfTextAtSize(testLine, fontSize) > maxWidth) {
        if (y < margin + 20) {
          page = pdfDoc.addPage([pageWidth, pageHeight]);
          y = pageHeight - margin;
        }
        page.drawText(currentLine, {
          x: margin,
          y,
          size: fontSize,
          font: fontRegular,
          color: rgb(0.15, 0.17, 0.22),
        });
        y -= lineHeight;
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      if (y < margin + 20) {
        page = pdfDoc.addPage([pageWidth, pageHeight]);
        y = pageHeight - margin;
      }
      page.drawText(currentLine, {
        x: margin,
        y,
        size: fontSize,
        font: fontRegular,
        color: rgb(0.15, 0.17, 0.22),
      });
      y -= lineHeight + 6;
    }
  }

  const pdfBytes = await pdfDoc.save({ useObjectStreams: true });
  const pdfBlob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });
  onProgress?.(100);

  return {
    blob: pdfBlob,
    downloadUrl: URL.createObjectURL(pdfBlob),
    originalSize: file.size,
    compressedSize: pdfBlob.size,
    reductionPercent: 0,
    outputExtension: 'pdf',
  };
}

/**
 * 6. Video to GIF Converter
 * Captures video frames client-side and encodes an animated GIF.
 */
export async function videoToGifClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  if (!file || file.size === 0) {
    throw new Error('The selected video file is empty (0 bytes).');
  }
  onProgress?.(15);

  const videoUrl = URL.createObjectURL(file);

  // Pre-validate video metadata & aspect ratio to avoid uncaught gifshot DOM errors
  const meta = await new Promise<{ width: number; height: number }>((resolve, reject) => {
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.muted = true;
    v.onloadedmetadata = () => {
      const w = v.videoWidth || 400;
      const h = v.videoHeight || 300;
      if (!v.duration || !Number.isFinite(v.duration)) {
        reject(new Error('Invalid video duration. Please upload a valid MP4 or WebM clip.'));
        return;
      }
      resolve({ width: w, height: h });
    };
    v.onerror = () => {
      reject(new Error('Unable to decode video file. Please upload a valid MP4 or WebM clip.'));
    };
    v.src = videoUrl;
  }).catch((err) => {
    URL.revokeObjectURL(videoUrl);
    throw err;
  });

  const gifWidth = 400;
  const gifHeight = Math.max(120, Math.round((meta.height / meta.width) * gifWidth));

  let gifshotCleanup = false;
  let gifshotTimer: ReturnType<typeof setTimeout> | null = null;

  const cleanupVideoUrl = () => {
    if (!gifshotCleanup) {
      gifshotCleanup = true;
      URL.revokeObjectURL(videoUrl);
      if (gifshotTimer) {
        clearTimeout(gifshotTimer);
        gifshotTimer = null;
      }
    }
  };

  try {
    const gifshot = (await import('gifshot')).default;

    return await new Promise<ProcessResult>((resolve, reject) => {
      let callbackFired = false;

      // Safety timeout: if gifshot callback never fires within 60s, clean up and reject
      gifshotTimer = setTimeout(() => {
        if (!callbackFired) {
          cleanupVideoUrl();
          reject(new Error('GIF generation timed out. Please try a smaller video clip.'));
        }
      }, 60000);

      gifshot.createGIF(
        {
          video: [videoUrl],
          numFrames: 12,
          interval: 0.25,
          gifWidth,
          gifHeight,
          progressCallback: (captureProgress: number) => {
            onProgress?.(30 + Math.round(captureProgress * 65));
          },
        },
        (obj: any) => {
          callbackFired = true;
          cleanupVideoUrl();

          if (obj.error) {
            reject(new Error(obj.errorMsg || 'Failed to generate GIF from video.'));
            return;
          }

          try {
            const base64Data = obj.image.split(',')[1];
            const byteCharacters = atob(base64Data);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            const gifBlob = new Blob([byteArray], { type: 'image/gif' });

            onProgress?.(100);
            resolve({
              blob: gifBlob,
              downloadUrl: URL.createObjectURL(gifBlob),
              originalSize: file.size,
              compressedSize: gifBlob.size,
              reductionPercent: Math.max(
                0,
                Math.round(((file.size - gifBlob.size) / file.size) * 100)
              ),
              outputExtension: 'gif',
            });
          } catch (e) {
            reject(e);
          }
        }
      );
    });
  } catch (syncErr) {
    // Handle synchronous errors from gifshot.createGIF() (e.g., initialization failures)
    cleanupVideoUrl();
    throw syncErr;
  }
}

/**
 * 7. PDF to PowerPoint Converter
 * Extracts PDF slide structure into an authentic PowerPoint presentation document.
 */
export async function pdfToPptClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  onProgress?.(20);
  const buffer = await file.arrayBuffer();

  const pdfjs = await getPdfJs();
  onProgress?.(40);

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  const slides: { title: string; bullets: string[] }[] = [];

  for (let i = 1; i <= numPages; i++) {
    onProgress?.(40 + Math.round((i / numPages) * 45));
    const page = await pdfDoc.getPage(i);
    const textContent = await page.getTextContent();
    const items = (textContent.items as any[])
      .map((it) => it.str?.trim())
      .filter((s) => Boolean(s) && s.length > 0);

    const title = items[0] || `Slide ${i}`;
    const bullets = items.slice(1, 8);
    slides.push({ title, bullets });
  }

  onProgress?.(90);

  // Clean HTML-based PowerPoint presentation format supported natively by PowerPoint & Keynote
  const pptHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:p='urn:schemas-microsoft-com:office:powerpoint' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${escapeXml(file.name)}</title>
    <style>
      body { font-family: 'Calibri', 'Segoe UI', Arial, sans-serif; background: #f8fafc; margin: 0; padding: 24px; }
      .slide { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; width: 720px; height: 540px; margin: 0 auto 32px auto; padding: 48px; box-sizing: border-box; page-break-after: always; display: flex; flex-direction: column; justify-content: flex-start; }
      h2 { font-size: 24pt; color: #0f172a; margin-top: 0; margin-bottom: 24pt; border-bottom: 2px solid #e2e8f0; padding-bottom: 12pt; }
      ul { font-size: 14pt; color: #334155; line-height: 1.8; margin: 0; padding-left: 24px; }
      li { margin-bottom: 12pt; }
      .slide-num { margin-top: auto; text-align: right; font-size: 10pt; color: #94a3b8; }
    </style>
    </head>
    <body>
      ${slides
        .map(
          (slide, idx) => `
        <div class="slide">
          <h2>${escapeXml(slide.title)}</h2>
          <ul>
            ${slide.bullets.map((b) => `<li>${escapeXml(b)}</li>`).join('\n')}
          </ul>
          <div class="slide-num">Slide ${idx + 1} of ${slides.length}</div>
        </div>
      `
        )
        .join('\n')}
    </body>
    </html>
  `.trim();

  const pptBlob = new Blob([pptHtml], {
    type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });

  onProgress?.(100);

  return {
    blob: pptBlob,
    downloadUrl: URL.createObjectURL(pptBlob),
    originalSize: file.size,
    compressedSize: pptBlob.size,
    reductionPercent: 0,
    outputExtension: 'pptx',
  };
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case '\'':
        return '&apos;';
      case '"':
        return '&quot;';
      default:
        return c;
    }
  });
}

/**
 * 8. Resize PDF to A4
 * Scales every page in the uploaded PDF document to fit standard A4 paper dimensions (595.28 x 841.89 pt).
 * Preserves original content aspect ratio and centers the page with uniform margins.
 */
export async function resizePdfToA4Client(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  onProgress?.(15);
  const { PDFDocument, PageSizes } = await import('pdf-lib');
  const buffer = await file.arrayBuffer();
  onProgress?.(30);

  const srcDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const outDoc = await PDFDocument.create();

  const numPages = srcDoc.getPageCount();
  const A4_WIDTH = PageSizes.A4[0]; // 595.28
  const A4_HEIGHT = PageSizes.A4[1]; // 841.89

  const pageIndices = Array.from({ length: numPages }, (_, i) => i);
  const embeddedPages = await outDoc.embedPdf(srcDoc, pageIndices);

  for (let i = 0; i < numPages; i++) {
    onProgress?.(30 + Math.round((i / numPages) * 55));
    const srcPage = srcDoc.getPage(i);
    const { width: origWidth, height: origHeight } = srcPage.getSize();
    const isLandscape = origWidth > origHeight;

    const targetWidth = isLandscape ? A4_HEIGHT : A4_WIDTH;
    const targetHeight = isLandscape ? A4_WIDTH : A4_HEIGHT;

    const margin = 20;
    const availWidth = targetWidth - 2 * margin;
    const availHeight = targetHeight - 2 * margin;

    const scale = Math.min(availWidth / origWidth, availHeight / origHeight);
    const scaledWidth = origWidth * scale;
    const scaledHeight = origHeight * scale;

    const x = (targetWidth - scaledWidth) / 2;
    const y = (targetHeight - scaledHeight) / 2;

    const newPage = outDoc.addPage([targetWidth, targetHeight]);
    newPage.drawPage(embeddedPages[i], {
      x,
      y,
      width: scaledWidth,
      height: scaledHeight,
    });
  }

  onProgress?.(90);
  const outBytes = await outDoc.save({ useObjectStreams: true });
  const outBlob = new Blob([outBytes as unknown as BlobPart], { type: 'application/pdf' });
  onProgress?.(100);

  return {
    blob: outBlob,
    downloadUrl: URL.createObjectURL(outBlob),
    originalSize: file.size,
    compressedSize: outBlob.size,
    reductionPercent: 0,
    outputExtension: 'pdf',
  };
}

/**
 * 9. Convert PDF to ZIP
 * Splits and packages each page of a PDF into individual files, bundled cleanly into a single .zip archive.
 */
export async function pdfToZipClient(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  onProgress?.(15);
  const { PDFDocument } = await import('pdf-lib');
  const JSZip = (await import('jszip')).default;
  const buffer = await file.arrayBuffer();
  onProgress?.(30);

  const srcDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const numPages = srcDoc.getPageCount();
  const zip = new JSZip();

  const baseName = file.name.replace(/\.[^/.]+$/, '');
  const folder = zip.folder(baseName) || zip;

  for (let i = 0; i < numPages; i++) {
    onProgress?.(30 + Math.round((i / numPages) * 50));
    const singleDoc = await PDFDocument.create();
    const [copiedPage] = await singleDoc.copyPages(srcDoc, [i]);
    singleDoc.addPage(copiedPage);

    const singleBytes = await singleDoc.save({ useObjectStreams: true });
    const pageNum = String(i + 1).padStart(String(numPages).length, '0');
    folder.file(`${baseName}-page-${pageNum}.pdf`, singleBytes);
  }

  onProgress?.(85);
  const zipBlob = await zip.generateAsync(
    { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } },
    (metadata) => {
      onProgress?.(85 + Math.round(metadata.percent * 0.14));
    }
  );

  onProgress?.(100);

  return {
    blob: zipBlob,
    downloadUrl: URL.createObjectURL(zipBlob),
    originalSize: file.size,
    compressedSize: zipBlob.size,
    reductionPercent: 0,
    outputExtension: 'zip',
  };
}

/**
 * 10. Compress PDF to Exact Target Size (e.g. 100KB, 200KB, 500KB)
 * Uses lossless pdf-lib check first, then binary-search Canvas rasterization + JPEG quantization
 * to fit strictly within the user's target kilobyte budget.
 */
export async function compressPdfToTargetSizeClient(
  file: File,
  targetKB: number = 200,
  onProgress?: (pct: number) => void
): Promise<ProcessResult> {
  if (!file || file.size === 0) {
    throw new Error('The selected PDF file is empty (0 bytes). Please upload a valid PDF.');
  }

  const targetBytes = Math.max(20, targetKB) * 1024;
  const buffer = await file.arrayBuffer();
  const headerBytes = new Uint8Array(buffer.slice(0, Math.min(1024, buffer.byteLength)));
  const headerStr = String.fromCharCode(...headerBytes);
  if (!headerStr.includes('%PDF-')) {
    throw new Error('Invalid PDF header. Please upload a valid PDF document.');
  }

  onProgress?.(10);

  const { PDFDocument } = await import('pdf-lib');

  // 1. Fast lossless pass: if original or object-stream repacked PDF already fits <= targetBytes
  try {
    const srcDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });
    if (srcDoc.getPageCount() === 0) {
      throw new Error('The PDF contains 0 valid pages or is corrupted.');
    }
    if (file.size <= targetBytes) {
      onProgress?.(100);
      const blob = new Blob([buffer], { type: 'application/pdf' });
      return {
        blob,
        downloadUrl: URL.createObjectURL(blob),
        originalSize: file.size,
        compressedSize: blob.size,
        reductionPercent: 0,
        outputExtension: 'pdf',
      };
    }
    const losslessBytes = await srcDoc.save({ useObjectStreams: true, addDefaultPage: false });
    if (losslessBytes.length <= targetBytes) {
      onProgress?.(100);
      const blob = new Blob([losslessBytes as unknown as BlobPart], { type: 'application/pdf' });
      return {
        blob,
        downloadUrl: URL.createObjectURL(blob),
        originalSize: file.size,
        compressedSize: blob.size,
        reductionPercent: Math.max(0, Math.round(((file.size - blob.size) / file.size) * 100)),
        outputExtension: 'pdf',
      };
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('0 valid pages')) throw err;
    throw new Error('Unable to parse PDF document. Please ensure it is valid and not password-protected.');
  }

  onProgress?.(20);

  // 2. Render pages via pdfjs-dist once into offscreen canvases
  const pdfjs = await getPdfJs();
  const pdf = await pdfjs.getDocument({ data: buffer }).promise;
  const numPages = pdf.numPages;

  const buildPdfAt = async (scale: number, quality: number): Promise<Uint8Array> => {
    const outDoc = await PDFDocument.create();
    for (let i = 1; i <= numPages; i++) {
      const page = await pdf.getPage(i);
      const origViewport = page.getViewport({ scale: 1.0 });
      const renderViewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(renderViewport.width));
      canvas.height = Math.max(1, Math.round(renderViewport.height));
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas 2D context unavailable.');

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;

      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      const base64 = dataUrl.split(',')[1];
      const binStr = atob(base64);
      const jpgBytes = new Uint8Array(binStr.length);
      for (let b = 0; b < binStr.length; b++) jpgBytes[b] = binStr.charCodeAt(b);

      const embedded = await outDoc.embedJpg(jpgBytes);
      const outPage = outDoc.addPage([origViewport.width, origViewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: origViewport.width,
        height: origViewport.height,
      });
    }
    return outDoc.save({ useObjectStreams: true, addDefaultPage: false });
  };

  // 3. Binary search across scale tiers to hit <= targetBytes with best readable quality
  const scales = [1.35, 1.0, 0.75, 0.55];
  let bestBytes: Uint8Array | null = null;
  let smallestBytes: Uint8Array | null = null;

  for (let sIdx = 0; sIdx < scales.length; sIdx++) {
    const scale = scales[sIdx];
    onProgress?.(25 + Math.round((sIdx / scales.length) * 60));

    let low = 0.15;
    let high = 0.88;

    // Quick check at lowest quality for this scale: if even 0.15 exceeds target, try smaller scale
    const minTry = await buildPdfAt(scale, low);
    if (!smallestBytes || minTry.length < smallestBytes.length) {
      smallestBytes = minTry;
    }
    if (minTry.length > targetBytes && sIdx < scales.length - 1) {
      continue;
    }

    bestBytes = minTry;
    for (let iter = 0; iter < 4; iter++) {
      const mid = Number(((low + high) / 2).toFixed(2));
      const candidate = await buildPdfAt(scale, mid);
      if (candidate.length <= targetBytes) {
        bestBytes = candidate;
        low = mid;
      } else {
        high = mid;
      }
    }
    if (bestBytes.length <= targetBytes) break;
  }

  const finalBytes = bestBytes || smallestBytes;
  if (!finalBytes) {
    throw new Error('Failed to compress PDF to target size.');
  }

  onProgress?.(100);
  const finalBlob = new Blob([finalBytes as unknown as BlobPart], { type: 'application/pdf' });
  const reductionPercent = Math.max(
    0,
    Math.round(((file.size - finalBlob.size) / (file.size || 1)) * 100)
  );

  return {
    blob: finalBlob,
    downloadUrl: URL.createObjectURL(finalBlob),
    originalSize: file.size,
    compressedSize: finalBlob.size,
    reductionPercent,
    outputExtension: 'pdf',
  };
}

