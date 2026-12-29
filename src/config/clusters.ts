export interface ClusterConfig {
  slug: 'pdf-tools' | 'image-tools' | 'video-tools' | 'document-converters';
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroHeading: string;
  heroSummary: string;
  toolSlugs: string[];
  blogSlugs: string[];
  cheatSheetTitle: string;
  cheatSheetRows: {
    goal: string;
    recommendedTool: string;
    toolSlug: string;
    targetSpec: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const TOPIC_CLUSTERS: ClusterConfig[] = [
  {
    slug: 'pdf-tools',
    name: 'PDF Tools',
    metaTitle: 'Free Online PDF Tools — Merge, Split, Compress & Resize to A4',
    metaDescription:
      'Complete suite of 100% private browser PDF tools: merge, split, rotate, watermark, resize to ISO A4, and compress PDFs to 100KB or 200KB without cloud uploads.',
    heroEyebrow: 'PDF Toolkit Hub',
    heroHeading: 'Complete Browser PDF Toolkit — Fast, Free & Zero Uploads',
    heroSummary:
      'Prepare visa packets, merge contracts, resize mixed scans to ISO A4, and compress PDFs under strict 100KB or 200KB portal limits directly inside your browser.',
    toolSlugs: [
      'merge-pdf',
      'split-pdf',
      'compress-pdf',
      'compress-pdf-to-200kb',
      'compress-pdf-to-100kb',
      'resize-pdf-to-a4',
      'rotate-pdf',
      'watermark-pdf',
      'add-page-numbers-to-pdf',
      'pdf-to-zip',
      'image-to-pdf',
      'word-to-pdf',
      'google-docs-to-pdf',
    ],
    blogSlugs: [
      'compress-pdf-under-100kb-200kb-for-ssc-upsc-visa',
      'how-to-merge-split-and-resize-pdfs-for-visas-and-applications',
      'compress-pdf-for-visa',
      'word-to-pdf',
      'convert-word-and-google-docs-to-pdf-cleanly',
      'why-browser-based-file-tools-are-safer-than-cloud-converters',
    ],
    cheatSheetTitle: 'Quick PDF Workflow Cheat Sheet',
    cheatSheetRows: [
      {
        goal: 'Visa / Govt Portal under 200KB',
        recommendedTool: 'Compress PDF to 200KB',
        toolSlug: 'compress-pdf-to-200kb',
        targetSpec: 'Exact ≤ 200KB PDF output',
      },
      {
        goal: 'Strict Exam / Form under 100KB',
        recommendedTool: 'Compress PDF to 100KB',
        toolSlug: 'compress-pdf-to-100kb',
        targetSpec: 'Exact ≤ 100KB PDF output',
      },
      {
        goal: 'Standardize mixed scan sizes',
        recommendedTool: 'Resize PDF to A4 Online',
        toolSlug: 'resize-pdf-to-a4',
        targetSpec: 'ISO A4 (210 × 297 mm)',
      },
      {
        goal: 'Combine certificates & IDs',
        recommendedTool: 'Merge PDF',
        toolSlug: 'merge-pdf',
        targetSpec: 'Single ordered PDF packet',
      },
      {
        goal: 'Extract or remove pages',
        recommendedTool: 'Split PDF',
        toolSlug: 'split-pdf',
        targetSpec: 'Individual or ranged PDFs',
      },
    ],
    faqs: [
      {
        question: 'Are my PDFs uploaded to a server when I merge or compress them?',
        answer:
          'No. Every PDF tool on iLoveTools runs locally inside your browser memory using pdf-lib and WebAssembly, so contracts, tax returns, and passport scans never leave your device.',
      },
      {
        question: 'Which PDF compressor should I use for visa or university portals?',
        answer:
          'If a portal specifies a strict kilobyte limit, use Compress PDF to 200KB or Compress PDF to 100KB. For general email sharing, use the standard PDF Compressor.',
      },
      {
        question: 'Do iLoveTools PDF exports add watermarks or page limits?',
        answer:
          'Never. All PDF tools are 100% free with unlimited pages and zero watermarks.',
      },
    ],
  },
  {
    slug: 'image-tools',
    name: 'Image Tools',
    metaTitle: 'Free Image & Exam Photo Tools — 50KB, 100KB, HEIC & Crop',
    metaDescription:
      'Compress images to 50KB or 100KB, resize signatures to 20KB, convert iPhone HEIC to JPG, and crop photos cleanly in your browser with zero uploads.',
    heroEyebrow: 'Image & Photo Hub',
    heroHeading: 'Image Optimization, HEIC Conversion & Exact KB Resizers',
    heroSummary:
      'Built for passport photos, SSC/UPSC exam portals, web performance, and iPhone HEIC compatibility — all processed locally via HTML5 Canvas and WebAssembly.',
    toolSlugs: [
      'compress-image',
      'compress-image-to-50kb',
      'compress-image-to-100kb',
      'resize-signature-to-20kb',
      'resize-image',
      'crop-photo',
      'heic-to-jpg',
      'png-to-jpg',
      'jpg-to-png',
    ],
    blogSlugs: [
      'compress-image-to-50kb',
      'resize-signature-to-20kb',
      'how-to-convert-iphone-heic-photos-to-jpg-without-losing-quality',
      'heic-vs-jpg-vs-png-vs-webp-comparison',
    ],
    cheatSheetTitle: 'Common Photo & Exam Portal Targets',
    cheatSheetRows: [
      {
        goal: 'Passport / SSC / UPSC Photo',
        recommendedTool: 'Compress Image to 50KB',
        toolSlug: 'compress-image-to-50kb',
        targetSpec: 'JPG/PNG under 50KB',
      },
      {
        goal: 'Applicant Signature Scan',
        recommendedTool: 'Resize Signature to 20KB',
        toolSlug: 'resize-signature-to-20kb',
        targetSpec: 'Crisp signature ≤ 20KB',
      },
      {
        goal: 'Job / Admission Photo Upload',
        recommendedTool: 'Compress Image to 100KB',
        toolSlug: 'compress-image-to-100kb',
        targetSpec: 'High-clarity ≤ 100KB',
      },
      {
        goal: 'Open iPhone photos on Windows',
        recommendedTool: 'HEIC to JPG Converter',
        toolSlug: 'heic-to-jpg',
        targetSpec: 'Universal .jpg output',
      },
    ],
    faqs: [
      {
        question: 'How do I hit an exact 50KB or 20KB limit without blurry text?',
        answer:
          'Start by cropping unnecessary margins with Photo Crop, then run Compress Image to 50KB or Resize Signature to 20KB so compression preserves facial features and ink contrast.',
      },
      {
        question: 'Can I convert multiple iPhone HEIC photos to JPG at once?',
        answer:
          'Yes. The HEIC to JPG Converter decodes Apple HEIC/HEIF photos locally in your browser without requiring paid Windows extensions.',
      },
    ],
  },
  {
    slug: 'video-tools',
    name: 'Video Tools',
    metaTitle: 'Free Browser Video Tools — Compress, Crop, Mute & GIF Maker',
    metaDescription:
      'Compress MP4 videos for Discord and WhatsApp, crop video dimensions without watermarks, mute audio tracks, or extract MP3 and GIFs locally in your browser.',
    heroEyebrow: 'Video & Audio Hub',
    heroHeading: 'Hardware-Accelerated Browser Video & Audio Utilities',
    heroSummary:
      'Shrink large 4K clips for Discord (10MB), WhatsApp (16MB), or Gmail (25MB), crop frame dimensions, strip background noise, or create looping GIFs with zero server upload wait.',
    toolSlugs: [
      'compress-video',
      'crop-video',
      'mute-video',
      'video-to-mp3',
      'video-to-gif',
    ],
    blogSlugs: [
      'compress-video-for-discord-under-10mb',
      'how-to-mute-background-noise-from-mp4-video',
      'how-to-compress-large-videos-for-whatsapp-discord-and-email',
      'why-browser-based-file-tools-are-safer-than-cloud-converters',
    ],
    cheatSheetTitle: 'Platform Video Size & Format Guide',
    cheatSheetRows: [
      {
        goal: 'Discord Free / Email (10–25MB)',
        recommendedTool: 'Video Compressor',
        toolSlug: 'compress-video',
        targetSpec: 'Smaller MP4 via WebCodecs',
      },
      {
        goal: 'Remove background noise / speech',
        recommendedTool: 'Remove Audio (Mute Video)',
        toolSlug: 'mute-video',
        targetSpec: 'Silent MP4, no watermark',
      },
      {
        goal: 'Reframe for Reels / Shorts / 16:9',
        recommendedTool: 'Crop Video Without Watermark',
        toolSlug: 'crop-video',
        targetSpec: 'Exact pixel crop & aspect ratio',
      },
      {
        goal: 'Extract lecture / music audio',
        recommendedTool: 'Video to MP3 Converter',
        toolSlug: 'video-to-mp3',
        targetSpec: 'Clean .mp3 audio track',
      },
      {
        goal: 'Create looping doc / chat clip',
        recommendedTool: 'Video to GIF Converter',
        toolSlug: 'video-to-gif',
        targetSpec: 'Lightweight animated .gif',
      },
    ],
    faqs: [
      {
        question: 'Why is browser video compression faster than cloud upload sites?',
        answer:
          'Cloud sites require uploading a 200MB video before processing starts. iLoveTools uses your browser’s hardware-accelerated WebCodecs pipeline to transcode directly on your machine.',
      },
      {
        question: 'Does Crop Video or Mute Video add any watermark?',
        answer:
          'Never. Every exported MP4, MP3, and GIF is 100% watermark-free.',
      },
    ],
  },
  {
    slug: 'document-converters',
    name: 'Document Converters',
    metaTitle: 'Free Document Converters — PDF to Excel, Word, PPTX & Docs',
    metaDescription:
      'Convert PDF to Excel (.xlsx), Word (.docx), PowerPoint (.pptx), JPG, or export Google Docs to PDF locally in your browser with full privacy.',
    heroEyebrow: 'Document & Office Hub',
    heroHeading: 'Office Document & Spreadsheet Converters Without Cloud Risk',
    heroSummary:
      'Turn locked PDFs into editable Excel workbooks, Word documents, and PowerPoint decks — or convert Word, Google Docs, and images into clean PDFs locally.',
    toolSlugs: [
      'pdf-to-excel',
      'pdf-to-word',
      'pdf-to-powerpoint',
      'pdf-to-jpg',
      'word-to-pdf',
      'google-docs-to-pdf',
      'image-to-pdf',
      'heic-to-jpg',
      'png-to-jpg',
      'jpg-to-png',
      'qr-code-generator',
      'password-generator',
      'word-counter',
      'case-converter',
    ],
    blogSlugs: [
      'convert-word-and-google-docs-to-pdf-cleanly',
      'how-to-extract-tables-from-pdf-to-excel-cleanly',
      'word-to-pdf',
      'how-to-create-strong-passwords-and-qr-codes-safely',
      'browser-tools-vs-cloud-pdf-converters',
    ],
    cheatSheetTitle: 'Document Conversion Quick Matrix',
    cheatSheetRows: [
      {
        goal: 'Extract financial / invoice tables',
        recommendedTool: 'PDF to Excel Converter',
        toolSlug: 'pdf-to-excel',
        targetSpec: 'Editable .xlsx workbook',
      },
      {
        goal: 'Edit contract or letter text',
        recommendedTool: 'PDF to Word Converter',
        toolSlug: 'pdf-to-word',
        targetSpec: 'Editable .docx document',
      },
      {
        goal: 'Turn PDF deck into slides',
        recommendedTool: 'PDF to PowerPoint Converter',
        toolSlug: 'pdf-to-powerpoint',
        targetSpec: 'Editable .pptx slides',
      },
      {
        goal: 'Lock Word formatting for sharing',
        recommendedTool: 'Word to PDF Converter',
        toolSlug: 'word-to-pdf',
        targetSpec: 'Universal .pdf layout',
      },
    ],
    faqs: [
      {
        question: 'Is it safe to convert bank statements from PDF to Excel here?',
        answer:
          'Yes. Table extraction executes inside your browser tab with zero server transmission or storage.',
      },
      {
        question: 'Can I convert a PDF back into images for slides or social posts?',
        answer:
          'Yes. Use PDF to JPG Converter to export each PDF page as a crisp image.',
      },
    ],
  },
];

export function getClusterBySlug(slug: string): ClusterConfig | undefined {
  return TOPIC_CLUSTERS.find((c) => c.slug === slug);
}

export function getClusterForTool(toolSlug: string): ClusterConfig {
  return (
    TOPIC_CLUSTERS.find((c) => c.toolSlugs.includes(toolSlug)) || TOPIC_CLUSTERS[0]
  );
}

export function getBlogSlugsForTool(toolSlug: string): string[] {
  const directMatches: Record<string, string[]> = {
    'compress-image-to-50kb': ['compress-image-to-50kb', 'heic-vs-jpg-vs-png-vs-webp-comparison'],
    'resize-signature-to-20kb': ['resize-signature-to-20kb', 'compress-image-to-50kb'],
    'heic-to-jpg': ['how-to-convert-iphone-heic-photos-to-jpg-without-losing-quality', 'heic-vs-jpg-vs-png-vs-webp-comparison'],
    'compress-video': ['compress-video-for-discord-under-10mb', 'how-to-compress-large-videos-for-whatsapp-discord-and-email'],
    'mute-video': ['how-to-mute-background-noise-from-mp4-video', 'why-browser-based-file-tools-are-safer-than-cloud-converters'],
    'crop-video': ['how-to-compress-large-videos-for-whatsapp-discord-and-email'],
    'pdf-to-excel': ['how-to-extract-tables-from-pdf-to-excel-cleanly', 'browser-tools-vs-cloud-pdf-converters'],
    'word-to-pdf': ['convert-word-and-google-docs-to-pdf-cleanly', 'word-to-pdf'],
    'google-docs-to-pdf': ['convert-word-and-google-docs-to-pdf-cleanly'],
    'merge-pdf': ['how-to-merge-split-and-resize-pdfs-for-visas-and-applications', 'browser-tools-vs-cloud-pdf-converters'],
    'resize-pdf-to-a4': ['how-to-merge-split-and-resize-pdfs-for-visas-and-applications', 'compress-pdf-for-visa'],
    'compress-pdf': ['compress-pdf-for-visa', 'how-to-merge-split-and-resize-pdfs-for-visas-and-applications'],
    'compress-pdf-to-200kb': ['compress-pdf-under-100kb-200kb-for-ssc-upsc-visa', 'compress-pdf-for-visa'],
    'compress-pdf-to-100kb': ['compress-pdf-under-100kb-200kb-for-ssc-upsc-visa', 'compress-pdf-for-visa'],
    'password-generator': ['how-to-create-strong-passwords-and-qr-codes-safely'],
    'qr-code-generator': ['how-to-create-strong-passwords-and-qr-codes-safely'],
  };
  if (directMatches[toolSlug]) return directMatches[toolSlug];
  return getClusterForTool(toolSlug).blogSlugs.slice(0, 2);
}
