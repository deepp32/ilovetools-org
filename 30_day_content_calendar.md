# iLoveTools.org — 30-Day Content Calendar & SEO Action Items
## Days 1–15: Organic Search Velocity

---

## Phase 1 Baseline (Day 1–5): Done ✅

| Action | File | Status |
|--------|------|--------|
| IndexNow ping — 110 URLs submitted | `scripts/ping_indexnow.js` | ✅ HTTP 200 OK |
| Duplicate title fix (Hindi/Gujarati) | `src/config/i18n.ts` | ✅ 42 entries stripped |
| Legacy 301 redirects (4 slugs) | `next.config.ts` | ✅ Added |
| Dynamic sitemap active | `src/app/sitemap.ts` | ✅ No static shadow |
| AI crawler coverage (llms.txt) | `public/llms.txt` | ✅ 35/35 tools |
| Growth chart dashboard | `public/growth_chart.html` | ✅ Interactive SVG |
| ECONNREFUSED fix (settings.json) | `C:\Users\Test\.claude\settings.json` | ✅ `http://[::1]:3001` |
| ECONNREFUSED fix (server bind) | `freellmapi\server\src\index.ts` | ✅ Dual-stack `ipv6Only: false` |

**Daily task (Days 1–5):** Run `node scripts/ping_indexnow.js` each morning to keep Bing crawling fresh URLs. Submit sitemap manually in Google Search Console.

---

## Days 6–15: Content Calendar

### Long-tail keyword targets (high intent, low competition)

| # | Keyword (English) | Hindi / Gujarati variant | Target page / tool | Intent |
|---|-------------------|--------------------------|-------------------|--------|
| 1 | compress pdf to 100kb for visa application | 100kb mein pdf dabayein | compress-pdf-to-100kb | Tool conversion |
| 2 | resize signature to 20kb for SSC exam | SSC exam signature 20kb | resize-signature-to-20kb | Tool conversion |
| 3 | convert word to pdf without watermark | word se pdf bina watermark | word-to-pdf | Tool conversion |
| 4 | image to pdf converter online free | image se pdf online muft | image-to-pdf | Tool conversion |
| 5 | jpg to pdf compressor under 50kb | jpg se pdf 50kb tak | compress-image-to-50kb | Tool conversion |
| 6 | png to pdf without losing quality | png se pdf gunvatta na gawaye | png-to-pdf | Tool conversion |
| 7 | pdf to word converter online | pdf se word online | pdf-to-word | Tool conversion |
| 8 | mp3 to mp4 converter online | mp3 se mp4 online | mp3-to-mp4 | Tool conversion |
| 9 | url encoder decoder online | url encode decode online | url-encoder-decoder | Tool conversion |
| 10 | json formatter online free | json formatter online muft | json-formatter | Tool conversion |

### Blog post schedule

| Day | Post title | Target keyword | Tool CTA | Localized versions |
|-----|-----------|----------------|----------|-------------------|
| 6 | "How to Compress PDF to 100kb for Visa Applications Online" | compress pdf to 100kb | compress-pdf-to-100kb | `/hi/compress-pdf-to-100kb`, `/gu/compress-pdf-to-100kb` |
| 7 | "Resize Your Signature to 20kb for SSC Exam Form Upload" | resize signature to 20kb | resize-signature-to-20kb | `/hi/resize-signature-to-20kb`, `/gu/resize-signature-to-20kb` |
| 8 | "Convert Word to PDF Without Watermark: Free Online Tool" | convert word to pdf without watermark | word-to-pdf | `/hi/word-to-pdf`, `/gu/word-to-pdf` |
| 9 | "Compress Image to 50kb Online for Passport Size Photo" | compress image to 50kb | compress-image-to-50kb | `/hi/compress-image-to-50kb`, `/gu/compress-image-to-50kb` |
| 10 | "Image to PDF Converter Online Free No Watermark" | image to pdf converter online free | image-to-pdf | `/hi/image-to-pdf`, `/gu/image-to-pdf` |
| 11 | "Compress JPEG to 50KB Online for Passport & Document Photos" | compress jpg to 50kb | compress-image-to-50kb | `/hi/compress-image-to-50kb`, `/gu/compress-image-to-50kb` |
| 12 | "PNG to PDF Converter Online Free No Watermark" | png to pdf converter online free | png-to-pdf | `/hi/png-to-pdf`, `/gu/png-to-pdf` |
| 13 | "PDF to Word Converter Online Free" | pdf to word converter online free | pdf-to-word | `/hi/pdf-to-word`, `/gu/pdf-to-word` |
| 14 | "MP3 to MP4 Converter Online Free" | mp3 to mp4 converter online free | mp3-to-mp4 | `/hi/mp3-to-mp4`, `/gu/mp3-to-mp4` |
| 15 | "URL Encoder/Decoder Online Free" | url encoder decoder online free | url-encoder-decoder | `/hi/url-encoder-decoder`, `/gu/url-encoder-decoder` |

### Daily checklist (Days 6–15)

- [ ] Publish 1 new blog post per day (Days 6–10)
- [ ] Interlink each blog post to its target tool page (English + `/hi` + `/gu`)
- [ ] Add FAQ JSON-LD schema to each tool page (top 10 tools)
- [ ] Run `node scripts/ping_indexnow.js` after each new post
- [ ] Share each post on X/Twitter with `#productivity #webtools #freeresources`
- [ ] Post each tool on relevant Reddit communities (r/IndianJobs, r/USJobs, r/scholarships)
- [ ] Monitor GSC for impressions/clicks daily
- [ ] WhatsApp-share top 3 tools with student/exam-prep groups

### Expected traffic ramp (Days 6–15)

| Day | Projected daily users | Cumulative |
|-----|----------------------|------------|
| 6   | 200                  | ~2,500     |
| 7   | 300                  | ~2,800     |
| 8   | 400                  | ~3,200     |
| 9   | 500                  | ~3,700     |
| 10  | 600                  | ~4,300     |
| 11–15| 700–900 avg         | ~8,000     |

---

## Days 16–30: Referral & Conversion (template)

| Day | Action |
|-----|--------|
| 16–20 | Reddit X/Twitter daily tool tips; WhatsApp "share to unlock" CTAs |
| 21–25 | Guest posts on ed-tech blogs; email newsletter welcome sequence |
| 26–28 | A/B test tool ordering on homepage; exit-intent bookmark modal |
| 29–30 | New Year Resolution Tools landing page; final push to 30k |

---

## Verification commands

```bash
# 1. Re-run IndexNow ping (after each new page)
node scripts/ping_indexnow.js

# 2. Verify server dual-stack listening
Get-NetTCPConnection -LocalPort 3001

# 3. Verify Claude Code settings
type C:\Users\Test\.claude\settings.json | Select-String ANTHROPIC_BASE_URL

# 4. Test API connectivity
Invoke-WebRequest -Uri "http://[::1]:3001/v1/chat/completions" -Method POST ...
```

---

**Next immediate step:** Start Day 6 blog post ("How to Compress PDF to 100kb for Visa Applications Online") and publish it live on iLoveTools.org, then run `node scripts/ping_indexnow.js` to notify Bing immediately.
