const https = require('https');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.ilovetools.org';

function fetchUrl(url) {
  return new Promise((resolve) => {
    const start = Date.now();
    https
      .get(url, (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () =>
          resolve({
            url,
            status: res.statusCode,
            ms: Date.now() - start,
            hasH1: /<h1/i.test(body),
            hasDesc: /name=["']description["']/i.test(body),
            hasAdsense: body.includes('ca-pub-1992103509447219'),
            length: body.length,
          })
        );
      })
      .on('error', (err) => resolve({ url, status: 0, error: err.message, ms: Date.now() - start }));
  });
}

async function runPulse() {
  console.log(`\n🚀 iLoveTools Daily Pulse & Health Audit — ${new Date().toISOString()}`);
  console.log('====================================================================');

  // 1. Extract all tool slugs from src/config/tools.ts
  const toolsSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'config', 'tools.ts'), 'utf8');
  const slugs = [];
  const regex = /slug:\s*'([a-z0-9-]+)'/g;
  let m;
  while ((m = regex.exec(toolsSrc)) !== null) {
    if (!slugs.includes(m[1])) slugs.push(m[1]);
  }

  const staticPaths = ['/', '/about', '/contact', '/privacy', '/terms'];
  const metaFiles = ['/robots.txt', '/sitemap.xml', '/ads.txt', '/llms.txt'];

  const htmlUrls = [...staticPaths, ...slugs.map((s) => `/${s}`)].map((p) => `${BASE_URL}${p}`);
  const metaUrls = metaFiles.map((p) => `${BASE_URL}${p}`);

  const htmlResults = await Promise.all(htmlUrls.map(fetchUrl));
  const metaResults = await Promise.all(metaUrls.map(fetchUrl));

  let failures = 0;
  let totalLatency = 0;

  console.log(`\n📄 HTML Pages (${htmlResults.length} checked):`);
  for (const r of htmlResults) {
    totalLatency += r.ms;
    const ok = r.status === 200 && r.hasH1 && r.hasDesc;
    if (!ok) {
      failures++;
      console.log(`  ❌ FAIL: ${r.url} [HTTP ${r.status} | H1=${r.hasH1} | Desc=${r.hasDesc} | ${r.ms}ms]`);
    }
  }
  if (failures === 0) {
    console.log(`  ✓ ALL ${htmlResults.length} HTML pages returned 200 OK with valid <h1> & <meta description>`);
  }

  console.log(`\n🗂️ Metadata & Crawler Files (${metaResults.length} checked):`);
  for (const r of metaResults) {
    const ok = r.status === 200 && r.length > 20;
    if (!ok) failures++;
    console.log(`  ${ok ? '✓' : '❌'} ${r.url} [HTTP ${r.status} | ${r.length} bytes | ${r.ms}ms]`);
  }

  const avgMs = Math.round(totalLatency / (htmlResults.length || 1));
  console.log(`\n📊 Summary: ${htmlResults.length + metaResults.length - failures}/${htmlResults.length + metaResults.length} Healthy | Avg Response: ${avgMs}ms | Total Tools: ${slugs.length}`);

  // 2. Check for optional Bing Webmaster API Key
  const bingKey = process.env.BING_WEBMASTER_API_KEY;
  if (bingKey) {
    console.log('\n🔎 Fetching Bing Webmaster Query Stats...');
    const apiUrl = `https://ssl.bing.com/webmaster/api.svc/json/GetQueryStats?siteUrl=${encodeURIComponent(BASE_URL + '/')}&apikey=${encodeURIComponent(bingKey)}`;
    const bingRes = await fetchUrl(apiUrl);
    console.log(`  Bing API Status: HTTP ${bingRes.status}`);
  } else {
    console.log('\nℹ️  Tip: Set BING_WEBMASTER_API_KEY in .env.local for 100% hands-free daily query & click fetching.');
  }

  console.log('====================================================================\n');
  if (failures > 0) process.exit(1);
}

runPulse().catch((e) => {
  console.error(e);
  process.exit(1);
});
