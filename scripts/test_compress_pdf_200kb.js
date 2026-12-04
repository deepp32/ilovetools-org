const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const BASE_URL = 'http://localhost:3000';
const ASSETS_DIR = path.join(__dirname, '..', 'test_assets_audit');
const validPdf = path.join(ASSETS_DIR, 'valid_mixed.pdf');
const corruptPdf = path.join(ASSETS_DIR, 'corrupt.pdf');
const emptyPdf = path.join(ASSETS_DIR, 'empty.pdf');

async function runQA() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, acceptDownloads: true });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));

  let passed = 0;
  let failed = 0;
  const check = (name, ok, detail) => {
    if (ok) { passed++; console.log(`  ✓ PASS: [${name}] ${detail}`); }
    else { failed++; console.log(`  ❌ FAIL: [${name}] ${detail}`); }
  };

  // 1. Page Load + Mobile Overflow
  await page.goto(`${BASE_URL}/compress-pdf-to-200kb`, { waitUntil: 'domcontentloaded' });
  await page.locator('#file-upload-input').waitFor({ state: 'attached', timeout: 10000 });
  const hasH1 = (await page.locator('h1').count()) === 1;
  await page.setViewportSize({ width: 375, height: 812 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
  check('SEO & Mobile', hasH1 && !overflow, `H1=${hasH1}, mobileOverflow=${overflow}`);
  await page.setViewportSize({ width: 1280, height: 800 });

  // 2. Zero-byte PDF
  await page.locator('#file-upload-input').setInputFiles(emptyPdf);
  await page.waitForTimeout(400);
  await page.locator('button[aria-label^="Execute"]').click();
  await page.waitForTimeout(1000);
  const errEmpty = await page.locator('text=/empty|0 bytes|invalid/i').first().isVisible().catch(() => false);
  const dlEmpty = await page.locator('button[aria-label^="Download processed"]').isVisible().catch(() => false);
  check('Zero-byte PDF', errEmpty && !dlEmpty, `Rejected cleanly (errVisible=${errEmpty})`);

  // 3. Corrupt PDF
  await page.goto(`${BASE_URL}/compress-pdf-to-200kb`, { waitUntil: 'domcontentloaded' });
  await page.locator('#file-upload-input').waitFor({ state: 'attached', timeout: 10000 });
  await page.locator('#file-upload-input').setInputFiles(corruptPdf);
  await page.waitForTimeout(400);
  await page.locator('button[aria-label^="Execute"]').click();
  await page.waitForTimeout(1500);
  const errCorrupt = await page.locator('text=/invalid|unable|corrupt|failed/i').first().isVisible().catch(() => false);
  const dlCorrupt = await page.locator('button[aria-label^="Download processed"]').isVisible().catch(() => false);
  check('Corrupt PDF', errCorrupt && !dlCorrupt, `Rejected cleanly (errVisible=${errCorrupt})`);

  // 4. Valid PDF + Presets + Download + Reset
  await page.goto(`${BASE_URL}/compress-pdf-to-200kb`, { waitUntil: 'domcontentloaded' });
  await page.locator('#file-upload-input').waitFor({ state: 'attached', timeout: 10000 });
  await page.locator('#file-upload-input').setInputFiles(validPdf);
  await page.waitForTimeout(400);
  await page.locator('button:has-text("100 KB")').click();
  await page.locator('button[aria-label^="Execute"]').click();
  const dlBtn = page.locator('button[aria-label^="Download processed"]');
  await dlBtn.waitFor({ timeout: 12000 });
  const dlP = page.waitForEvent('download', { timeout: 5000 });
  await dlBtn.click();
  const dl = await dlP;
  const outPath = path.join(ASSETS_DIR, 'qa_200kb_out.pdf');
  await dl.saveAs(outPath);
  const sz = fs.statSync(outPath).size;
  fs.unlinkSync(outPath);
  check('Valid PDF + 100KB Preset', sz > 0 && sz <= 100 * 1024, `Downloaded ${dl.suggestedFilename()} (${sz} bytes <= 102400 bytes)`);

  check('Zero PageErrors', pageErrors.length === 0, `pageErrors=${pageErrors.length}`);

  await browser.close();
  console.log(`\n110% QA GATE RESULT: ${passed} PASSED | ${failed} FAILED`);
  if (failed > 0) process.exit(1);
}

runQA().catch((e) => { console.error(e); process.exit(1); });
