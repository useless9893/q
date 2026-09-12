# Google SEO APIs Audit Report: questionbodh.com

**Domain:** `https://www.questionbodh.com/`  
**Generated At:** September 12, 2026  
**Credential Tier Detected:** **Tier 1 (API Key + Service Account OAuth2)**  
- **API Key:** `AIzaSyDnNeGsjpF22iFZeiN0NKJCyx4uPZkcS5w` (Active & Verified: PageSpeed Insights, Chrome UX Report)  
- **Service Account:** `questionbodh@questionbodh-seo.iam.gserviceaccount.com` (Active & Verified: GSC Site Full User)

---

## 1. Credentials & Connectivity Verification

| Component | Status | Verified Endpoints |
|-----------|--------|--------------------|
| **Google Cloud API Key** | 🟢 **ACTIVE** | Google PageSpeed Insights v5, CrUX API |
| **Service Account (OAuth2)** | 🟢 **AUTHENTICATED** | Search Console Sites API, Sitemaps API, URL Inspection API |
| **GSC Property Permission** | 🟢 **siteFullUser** | `https://www.questionbodh.com/` |
| **CrUX Real-User Field Data** | 🟡 **Insufficient Traffic** | Site is new; falls back to Lighthouse Lab metrics (Expected for fresh domains) |

---

## 2. Google Search Console: Sitemap Status

Google Search Console successfully fetched and processed your sitemap:

- **Sitemap URL:** `https://www.questionbodh.com/sitemap.xml`
- **Last Submitted:** September 11, 2026, 06:11:40 UTC
- **Last Downloaded by Googlebot:** September 12, 2026, 06:37:24 UTC
- **Errors:** `0`
- **Warnings:** `0`
- **Submitted URLs Count:** `66`

> **Note:** All 66 submitted URLs from your sitemap were recognized and accepted with **zero errors**.

---

## 3. Google URL Inspection API (Live Verdicts)

We queried Google Search Console's URL Inspection API for key URLs:

| URL | Coverage State | Verdict | Robots.txt | Page Fetch | Crawled As |
|-----|----------------|---------|------------|------------|------------|
| `/` (Homepage) | **Submitted and indexed** | 🟢 **PASS** | `ALLOWED` | `SUCCESSFUL` | `MOBILE` |
| `/question-papers/class-9/bengali` | **Discovered - currently not indexed** | 🟡 **NEUTRAL** | `ALLOWED` | Pending | Googlebot Mobile |
| `/gk/hindi` | **Discovered - currently not indexed** | 🟡 **NEUTRAL** | `ALLOWED` | Pending | Googlebot Mobile |
| `/board/bihar-board` | **Discovered - currently not indexed** | 🟡 **NEUTRAL** | `ALLOWED` | Pending | Googlebot Mobile |

### Key Takeaways:
1. **Homepage:** Successfully indexed by Googlebot Mobile (`googleCanonical: https://www.questionbodh.com/`).
2. **Deep Pages:** Are in Google's crawl queue (`Discovered - currently not indexed`). Google discovered them directly via `sitemap.xml`.
3. **Breadcrumb Schema Fix:** The critical `BreadcrumbList` schema errors (missing intermediate item IDs) identified earlier have been fixed and verified locally across all template routes. When Google next crawls these queued URLs, they will be eligible for Google rich results with 0 errors.

---

## 4. Google PageSpeed Insights (Lighthouse Core Web Vitals)

### Desktop Performance
- **Performance:** 🟢 **99 / 100**
- **Accessibility:** 🟢 **96 / 100**
- **Best Practices:** 🟢 **100 / 100**
- **SEO:** 🟢 **100 / 100**

| Metric | Value | Rating |
|--------|-------|--------|
| **First Contentful Paint (FCP)** | `0.8 s` | 🟢 Good |
| **Largest Contentful Paint (LCP)** | `0.8 s` | 🟢 Good |
| **Total Blocking Time (TBT)** | `50 ms` | 🟢 Good |
| **Cumulative Layout Shift (CLS)** | `0` | 🟢 Good |
| **Speed Index** | `0.8 s` | 🟢 Good |

---

### Mobile Performance
- **Performance:** 🟡 **61 / 100** (Simulated Slow 4G Mobile)
- **Accessibility:** 🟢 **96 / 100**
- **Best Practices:** 🟢 **100 / 100**
- **SEO:** 🟢 **100 / 100**

| Metric | Value | Rating | Recommendation |
|--------|-------|--------|----------------|
| **First Contentful Paint (FCP)** | `5.7 s` | 🟠 Needs Improvement | Preload critical hero assets / reduce render-blocking CSS |
| **Largest Contentful Paint (LCP)** | `8.6 s` | 🔴 Poor | Optimize and compress hero banner image, use WebP/AVIF format |
| **Total Blocking Time (TBT)** | `60 ms` | 🟢 Good | Excellent JS execution speed |
| **Cumulative Layout Shift (CLS)** | `0` | 🟢 Good | Zero visual shift / stable layout |
| **Speed Index** | `5.7 s` | 🟠 Needs Improvement | Optimize image delivery & font loading |

---

## 5. Recommended Action Plan

1. **Optimize Mobile LCP Image (Immediate Performance Win):**
   - Ensure the hero background or main banner image has `fetchpriority="high"`, is properly sized for mobile screens, and served in modern formats (`.webp` or `.avif`).
2. **Accelerate Indexation of Discovered Pages:**
   - With the breadcrumb schema fixed, pages in `Discovered - currently not indexed` will automatically process through Googlebot.
   - Internal linking from the homepage and high-level category hubs to deep class/board pages will speed up crawl priority.
