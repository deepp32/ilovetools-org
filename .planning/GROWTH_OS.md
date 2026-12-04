# iLoveTools.org — Autonomous Growth & Tool Lifecycle OS

## Core Operating Principles
1. **Zero Blind Tool Spam:** Never add a tool just to increase page count. Every new tool must solve a **real, validated, underserved problem**.
2. **Daily Full-Site Audit:** Every single day, audit **all live tools** and static pages (`/`, `/about`, `/contact`, `/privacy`, `/terms`, `robots.txt`, `sitemap.xml`, `ads.txt`, `llms.txt`) for broken flows, JS errors, mobile layout, speed, and SEO health.
3. **Daily Site-Wide & All-Tools Upgrades:** Continuously improve existing tools every day (faster processing, better UX/UI, richer FAQs, higher-CTR metadata, stronger internal links, and AdSense optimization).
4. **110% Readiness Gate:** No tool goes live until it passes full adversarial Playwright QA (valid, zero-byte, corrupt, edge cases, mobile/desktop, zero `pageerror`s, SEO metadata, `sitemap`, and `llms.txt`).
5. **15–20 Day Observation & Pruning:** Every tool earns its spot on the site. If a tool fails to attract traffic after a fair 15–20 day indexing window AND an SEO/UX upgrade, it is pruned and `301`-redirected to keep site quality high for Google Search & AdSense.

---

## Phase 1: Daily Multi-Source Rare Opportunity Discovery
Before building any new tool, the **Opportunity Research Agent** must score candidates across 4 signals:
1. **Real Search Demand:** Queries from Google Search Console, Bing Webmaster Tools, or autocomplete/long-tail gaps (e.g., specific file constraints like *"compress PDF under 200KB for passport portal"*).
2. **Underserved / Broken Competitor Gap:** Existing tools either charge money, force sign-up, add watermarks, or upload sensitive files to servers.
3. **100% Client-Side Feasibility:** Can be solved cleanly in-browser (`pdf-lib`, WebCodecs, Mediabunny, Canvas, SheetJS, WASM) with zero server uploads.
4. **Real-Life Target:** Clear user persona (students, job applicants, developers, Discord/social creators, small businesses).

**Rule:** Only proceed to build when **all 4 criteria = YES**.

---

## Phase 2: 110% QA Gate (Pre-Launch Checklist)
Every new or upgraded tool must pass:
- [ ] Valid input produces accurate, non-zero, openable output
- [ ] Zero-byte (`0 B`) input shows a friendly validation error (never a broken download)
- [ ] Corrupt/garbage input is rejected cleanly (never a fake success)
- [ ] Boundary/overflow inputs handled with zero uncaught `pageerror`
- [ ] Mobile (`375px`) & Desktop (`1280px`) layouts have zero horizontal overflow
- [ ] Unique `metaTitle`, `metaDescription`, single `<h1>`, 3-step guide, and technical FAQs
- [ ] Added to `src/config/tools.ts`, `src/app/sitemap.ts`, `public/sitemap.xml`, `public/llms.txt`, and `extension/`

---

## Phase 3: 15–20 Day Tool Performance & Pruning Lifecycle
A dedicated **Tool Lifecycle Tracker Agent** evaluates every tool over a **15–20 day cycle**:

| Days Live | Condition | Action |
| :--- | :--- | :--- |
| **Day 1 – 14** | **Indexing & Observation Window** | Ping IndexNow, verify `HTTP 200` + sitemap, let Google/Bing crawl and rank. Do not judge prematurely. |
| **Day 15** | **Getting Impressions/Clicks** | Status = **ACTIVE (Keep)**. Identify top queries and double down on internal links. |
| **Day 15** | **0 Traffic (while peer tools get traffic)** | Status = **UPGRADE NEEDED**. Rewrite `metaTitle`/`metaDescription` for higher CTR, expand FAQ/editorial guide, add stronger internal links from homepage & related tools. Wait 5 more days. |
| **Day 20+** | **Still 0 Traffic after Upgrade** | Status = **PRUNE (With Safeguards)**. Only prune if peer tools are actively getting traffic. Never prune core tools or drop below the **30-tool floor**. Remove only dead experimental pages and `301` redirect to the closest parent tool. |

### Anti-Zero-Tools Safeguard Rules
1. **30-Tool Minimum Floor:** The platform will **never** prune below **30 live tools**.
2. **Core Flagship Lock:** Core everyday tools (`merge-pdf`, `split-pdf`, `compress-pdf`, `compress-video`, `compress-image`, `image-to-pdf`, `pdf-to-excel`, `pdf-to-word`, `qr-code-generator`, `password-generator`, `word-counter`, `case-converter`) are **permanent** and never pruned.
3. **Relative-Performance Check:** Never prune a tool if the overall site is still in an indexing lag. Pruning only applies to *new experimental tools* when other tools on the site are already receiving traffic.

---

## Phase 4: Making Data Fetching 100% Hands-Free
To pull yesterday's real traffic and search queries automatically without manual screenshots, add these read-only keys to `.env.local` (never commit `.env.local` to git):
1. **Bing Webmaster API (`BING_WEBMASTER_API_KEY`):**
   - Generate in Bing Webmaster Tools → Settings → API Access.
   - Enables `scripts/daily_audit_and_pulse.js` to fetch daily clicks, impressions, and top search queries automatically.
2. **Google Search Console / GA4 (`GSC_SERVICE_ACCOUNT_JSON`):**
   - Optional read-only Google Cloud Service Account added as a Restricted User in Search Console & Viewer in GA4.
   - Enables automated daily +2% to +3% traffic delta tracking.
