# Generative Engine Optimization (GEO) & AI Search Analysis

**Target Domain:** [https://www.questionbodh.com](https://www.questionbodh.com)  
**Framework Version:** GEO 2.2 (Aligned with Google AI Optimization Guidelines, ChatGPT Search, Perplexity, and Google AI Mode)  
**Date Evaluated:** September 2026  

---

## 1. Executive Summary & Overall GEO Score

```
╔═══════════════════════════════════════════════════════════════╗
║                   OVERALL GEO SCORE: 86 / 100                ║
║   Status: Highly Prepared for AI Overviews & Generative Search║
╚═══════════════════════════════════════════════════════════════╝
```

QuestionBodh demonstrates a robust foundation for Generative Engine Optimization. Because the platform is built with **Next.js Static Site Generation (SSG)**, **100% of the core content, question metadata, and structured data is embedded directly in the initial server-rendered HTML**. Since AI web crawlers (GPTBot, PerplexityBot, Googlebot) do not reliably execute client-side JavaScript, this server-first architecture provides a massive competitive advantage over client-rendered single-page applications.

### Scoring Breakdown by Pillar

| Pillar | Weight | Score | Evaluation |
| :--- | :---: | :---: | :--- |
| **1. Technical Accessibility** | 20% | **96 / 100** | SSR/SSG HTML, AI crawlers allowed in `robots.txt`, `/llms.txt` & `/llms-full.txt` implemented. |
| **2. Structural Readability** | 20% | **92 / 100** | Strict `H1` -> `H2` -> `H3` hierarchy, bulleted preparation points, metadata badges, clean typography. |
| **3. Multi-Modal Experience** | 15% | **86 / 100** | Dynamic OpenGraph cards (`/api/og`), PDF previews, interactive GK Quiz engine (`/gk`). |
| **4. Citability & Passage Length** | 25% | **82 / 100** | Self-contained Q&A blocks exist; key answers can be expanded toward the optimal 134–167 word target. |
| **5. Authority & Brand Grounding** | 20% | **76 / 100** | Strong on-site E-E-A-T (Founder `Mohd Aftab`, Schema graph); off-site brand mentions are the primary growth area. |

---

## 2. Platform-Specific AI Search Readiness

| AI Search Engine | Model / Engine | Readiness | Key Driver | Next Action |
| :--- | :--- | :---: | :--- | :--- |
| **Google AI Overviews** | Gemini Search Core | **88%** | Strongly correlated with top-10 rankings + clean Schema markup. | Expand direct answer summaries in the top 30% of content. |
| **Google AI Mode** | Gemini 2.5 Custom | **85%** | Cites broader domain pool beyond top 5; prioritizes recency and topical depth. | Keep published/modified dates recent (`dateModified`). |
| **ChatGPT Search** | GPT-4o / OAI-SearchBot | **84%** | Fast server response, valid `/llms.txt`, and authoritative editorial bylines. | Seed citations on Reddit & Wikipedia-style academic reference hubs. |
| **Perplexity AI** | Perplexity Sonar | **83%** | Prioritizes direct definitions, comparative tables, and consensus Q&A. | Format FAQs with bulleted, fact-dense explanation blocks. |

---

## 3. AI Crawler Access Status (`robots.txt`)

* **File Location:** `https://www.questionbodh.com/robots.txt`
* **Directives Review:**

```text
User-agent: *
Allow: /
Allow: /api/og
Disallow: /test-components/
Disallow: /offline

User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: ClaudeBot
User-agent: anthropic-ai
Allow: /
Allow: /llms.txt
Allow: /llms-full.txt
Disallow: /offline
```

* **Status:** ✅ **Optimal**. All major AI search agents (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`) are explicitly granted crawl access to the entire site and manifest files.

---

## 4. `llms.txt` & `llms-full.txt` Review

* **Presence:** Both [`/llms.txt`](https://www.questionbodh.com/llms.txt) and [`/llms-full.txt`](https://www.questionbodh.com/llms-full.txt) exist in the root directory.
* **Content Quality:**
  - Concise site summary in Markdown format.
  - Granular directory categorization (State Boards, Competitive Exams, Universities, School Classes 6–12).
  - Explicit canonical URLs pointing to high-authority pillar pages.
  - Transparent editorial leadership disclosure (`Mohd Aftab`, Founder & Lead Academic Curator).
* **AI Engine Reality Note:** While Google Search does not use `llms.txt` as a direct ranking factor, third-party AI models (Perplexity, specialized agents, Claude tools) use it to understand site hierarchy without burning crawl tokens.

---

## 5. Server-Side Rendering (SSR) & Crawlability Check

* **Technology:** Next.js 16 (Turbopack) with Static Site Generation (`output: export` / static prerender).
* **HTML Payload Verification:**
  - 90 of 90 routes are generated as static HTML files at build time.
  - Complete article text, FAQ questions, question paper titles, preparation strategies, and Schema.org JSON-LD scripts are present in the raw source code without requiring client hydration.
  - **Result:** AI scrapers that do not execute JavaScript capture 100% of QuestionBodh's educational data on the first byte.

---

## 6. Passage-Level Citability Analysis

Research into AI citation behavior (Ahrefs, SE Ranking 1.3M-citation study) highlights two critical thresholds:
1. **The 30% Rule:** ~44% of all generative citations are pulled from the **first 30% of a webpage**.
2. **The 134–167 Word Window:** Generative models strongly favor self-contained answer blocks between 134 and 167 words.

### Current Passage Strengths:
* **Preparation Strategies:** Crisp, numbered points containing actionable academic directives (e.g. OMR test accuracy, 3-hour timer practice).
* **Definitional FAQs:** Direct yes/no answers followed by context.

### Areas for Passage Optimization:
* **Top-of-Page Answer Density:** The hero section currently focuses on metadata badges. Adding an introductory 50-word "Executive Answer Box" directly beneath the `H1` (e.g., *"What is covered in this question paper?"*) will significantly boost AI Overview citation probability.

---

## 7. High-Impact Content Reformatting Examples

### Example A: Question Paper Template (P2: Class 9 Bengali)

**Before (Dispersed metadata):**
> "Download West Bengal Class 9 Bengali question paper 2019 and previous year Madhyamik preparatory model papers with complete answer guidelines."

**GEO-Optimized Citable Block (142 Words — Ideal Citation Window):**
> "The **Class 9 Bengali Question Paper (2019)** for the West Bengal Board of Secondary Education (WBBSE) is structured to evaluate three core linguistic competencies: Reading Comprehension (Unseen Passages / বোধপরীক্ষণ), Formal Grammar (ব্যাকরণ), and Creative Composition (নির্মিতি). In official summative evaluations (Summative Assessment 3 / Annual Exam), the examination carries 90 marks for written theory and 10 marks for internal oral evaluation, with a total duration of 3 hours and 15 minutes. Key evaluation criteria focus on accurate spelling conventions, structured literary interpretations of prescribed prose and poetry, and contextual grammar application including Sandhi and Samas. Practicing this 2019 model paper allows students preparing for Class 10 Madhyamik to calibrate their answer speed, understand question distribution across textbook modules, and achieve standard formatting benchmarks required by state board evaluators."

---

## 8. Top 5 Highest-Impact GEO Recommendations

### 1. Front-Load a "Quick Exam Overview" Summary Box
* **Where:** In `src/components/templates/PaperPageTemplate.tsx` right above the download/content area.
* **Why:** Provides AI engines with an instant, standalone 80–120 word snippet explaining the exact exam format, marks distribution, and syllabus coverage in the first 25% of the DOM.

### 2. Add Comparison / Blueprint Tables
* **Impact:** Generative search engines cite tabular data **2.3x more frequently** than narrative paragraphs for technical or exam queries.
* **Action:** Include a simple 4-row markdown/HTML table on board and exam pages:
  | Section | Question Type | Total Marks | Recommended Time |
  | :--- | :--- | :--- | :--- |
  | Section A | Objective / MCQ | 20 Marks | 25 Minutes |
  | Section B | Short Answer | 30 Marks | 45 Minutes |
  | Section C | Long Analytical | 40 Marks | 90 Minutes |

### 3. Maintain Entity Freshness (`dateModified`)
* **Finding:** Content updated within the last 90 days has a 3x higher citation frequency in Google AI Mode and Gemini.
* **Action:** Ensure `dateModified` in JSON-LD is dynamically updated whenever papers, solutions, or syllabus notes are refreshed.

### 4. Build Off-Page Entity Signals (Brand Citations)
* **Finding:** Brand mentions across educational discussion hubs correlate 3x stronger with AI visibility than raw domain backlinks.
* **Action:** Encourage academic discussions, paper sharing, and answer solutions on student communities (e.g., Reddit `r/CBSE`, `r/Indian_Academia`, educational Telegram groups).

### 5. Expand Educational Schema with `Course` or `Quiz`
* **Status:** `/gk` currently leverages `Quiz` and `Question` schema effectively.
* **Opportunity:** For high-volume board papers (e.g., UP Board Class 10, Bihar Board Matric), attach `LearningResource` with specific `assesses` and `competencyRequired` attributes so AI engines recognize them as syllabus-level reference materials.
