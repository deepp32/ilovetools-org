const { chromium } = require('playwright');
const path = require('path');

async function verify() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('http://localhost:4000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const countText = await page.locator('#liveCountText').innerText();
  const oppCount = await page.locator('#oppList .opp-item').count();
  const toolsCount = await page.locator('#toolsGrid .tool-chip').count();

  // Test Custom Date popup
  await page.locator('#dateToggleBtn').click();
  await page.waitForTimeout(200);
  const popupVisible = await page.locator('#datePopup').isVisible();
  await page.locator('.date-opt[data-range="Last Month"]').click();
  const chartTitle = await page.locator('#chartTitle').innerText();

  await page.screenshot({
    path: 'C:/Users/Test/.gemini/antigravity/brain/a443697c-e3aa-4472-bc24-8c9cfc13ca4e/localhost_4000_live.png',
    fullPage: true,
  });

  await browser.close();
  console.log(`✓ Live Check: countText="${countText}", opportunities=${oppCount}, toolsGrid=${toolsCount}, popupVisible=${popupVisible}, chartTitle="${chartTitle}", pageErrors=${errors.length}`);
  if (errors.length > 0 || toolsCount < 33 || !popupVisible) process.exit(1);
}

verify().catch((e) => { console.error(e); process.exit(1); });
