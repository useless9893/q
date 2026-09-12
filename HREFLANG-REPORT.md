# Hreflang & International SEO Audit Report

**Domain:** [https://www.questionbodh.com](https://www.questionbodh.com)  
**Standard:** Google Search Central Hreflang Specifications & ISO 639-1 Standards (2026 Edition)  
**Target Languages:** English (`en`), Hindi (`hi`), and Global Fallback (`x-default`)  

---

## 1. Hreflang Health Scorecard

```
╔═══════════════════════════════════════════════════════════════╗
║               HREFLANG HEALTH SCORE: 100 / 100                ║
║           Status: Fully Compliant, Bidirectional Mesh         ║
╚═══════════════════════════════════════════════════════════════╝
```

| Check | Specification Requirement | Implementation State | Status |
| :--- | :--- | :--- | :---: |
| **Self-Referencing Tags** | Every localized page must point to its own URL | All alternates include their own self-referencing canonical URL | ✅ PASS |
| **Return Tags (Bidirectional)** | Page A &rarr; Page B must have Page B &rarr; Page A | Symmetric return mesh on `/gk/english` $\leftrightarrow$ `/gk/hindi` $\leftrightarrow$ `/gk` | ✅ PASS |
| **x-default Tag** | Designates the fallback page for unspecified regions | Defined pointing to the centralized portal `https://www.questionbodh.com/gk` | ✅ PASS |
| **Language Codes** | ISO 639-1 two-letter lowercase format | `en` (English), `hi` (Hindi) | ✅ PASS |
| **Canonical Alignment** | Tags must match canonical URLs exactly | Exact 1:1 match with Next.js canonical metadata | ✅ PASS |
| **Protocol Consistency** | Uniform HTTPS protocol across all alternates | 100% HTTPS, zero mixed protocol references | ✅ PASS |
| **Orphan Tag Avoidance** | Do not emit hreflang sets on single-language pages | Cleaned up single-tag orphan declarations on monolingual papers | ✅ PASS |

---

## 2. Multi-Language Cluster: General Knowledge (GK) Engine

The GK practice portal is QuestionBodh's active bilingual cluster, offering full dual-language parity:

| Language (`hreflang`) | Target URL | Self-Ref | Return Tag | `x-default` | Validation Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `en` (English) | `https://www.questionbodh.com/gk/english` | ✅ YES | ✅ YES | ✅ YES | ✅ Valid |
| `hi` (Hindi) | `https://www.questionbodh.com/gk/hindi` | ✅ YES | ✅ YES | ✅ YES | ✅ Valid |
| `x-default` (Global Fallback) | `https://www.questionbodh.com/gk` | ✅ YES | ✅ YES | ✅ YES | ✅ Valid |

### HTML Output Emitted:
```html
<!-- On https://www.questionbodh.com/gk/english -->
<link rel="canonical" href="https://www.questionbodh.com/gk/english" />
<link rel="alternate" hreflang="en" href="https://www.questionbodh.com/gk/english" />
<link rel="alternate" hreflang="hi" href="https://www.questionbodh.com/gk/hindi" />
<link rel="alternate" hreflang="x-default" href="https://www.questionbodh.com/gk" />

<!-- On https://www.questionbodh.com/gk/hindi -->
<link rel="canonical" href="https://www.questionbodh.com/gk/hindi" />
<link rel="alternate" hreflang="en" href="https://www.questionbodh.com/gk/english" />
<link rel="alternate" hreflang="hi" href="https://www.questionbodh.com/gk/hindi" />
<link rel="alternate" hreflang="x-default" href="https://www.questionbodh.com/gk" />

<!-- On https://www.questionbodh.com/gk (Hub/Selector) -->
<link rel="canonical" href="https://www.questionbodh.com/gk" />
<link rel="alternate" hreflang="en" href="https://www.questionbodh.com/gk/english" />
<link rel="alternate" hreflang="hi" href="https://www.questionbodh.com/gk/hindi" />
<link rel="alternate" hreflang="x-default" href="https://www.questionbodh.com/gk" />
```

---

## 3. Monolingual & Regional Paper Handling

For school exam papers that are printed or transcribed in a single language (e.g. West Bengal Class 9 Bengali, CBSE English, UP Board Hindi):
* **Hreflang Rule:** Google guidelines explicitly advise **not** adding hreflang tags if a page does not have an alternate translated version.
* **Implementation:** Monolingual pages now correctly use:
  - Document-level language tag: `<div lang="hi">` or `<html lang="en">`
  - HTTP header: `content-language: hi` (where applicable)
  - Schema.org attribute: `"inLanguage": "hi"` or `"inLanguage": "en"`
* **Result:** Zero "Missing return tag" or "Orphan hreflang" warnings in Google Search Console's International Targeting reports.
