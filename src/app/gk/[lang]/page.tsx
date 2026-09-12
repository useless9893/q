import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Sparkles, Brain, Award, BookOpen, CheckCircle } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { GKQuizEngine } from "@/components/gk/GKQuizEngine";
import { SITE_CONFIG } from "@/lib/constants";
import { GKLanguage, getGKQuestions } from "@/data/gk-questions";

interface GKPageProps {
  params: Promise<{
    lang: string;
  }>;
}

const SUPPORTED_LANGUAGES: GKLanguage[] = ["english", "hindi"];

/**
 * Pre-renders both English and Hindi GK quiz routes statically at build time.
 */
export async function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map((lang) => ({
    lang,
  }));
}

/**
 * Generates dynamic SEO metadata targeting Tier 2 keywords:
 * English: "gk questions", "general knowledge questions", "gk question answer" (951K volume)
 * Hindi: "gk questions in hindi", "samanya gyan prashn uttar" (135K volume)
 */
export async function generateMetadata({ params }: GKPageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!SUPPORTED_LANGUAGES.includes(lang as GKLanguage)) {
    return {
      title: "GK Quiz Not Found",
      description: "The requested general knowledge quiz could not be found.",
    };
  }

  const isHindi = lang === "hindi";
  const pageUrl = `${SITE_CONFIG.url}/gk/${lang}`;

  const title = isHindi
    ? "GK Questions in Hindi (सामान्य ज्ञान प्रश्नोत्तरी) — Online Practice Quiz"
    : "GK Questions — Interactive General Knowledge Quiz & Practice Tests";

  const description = isHindi
    ? "सामान्य ज्ञान (GK) के महत्वपूर्ण वस्तुनिष्ठ प्रश्न और उत्तर। इतिहास, भूगोल, सामान्य विज्ञान और सामयिकी के 10-प्रश्न अभ्यास क्विज से अपनी तैयारी जांचें।"
    : "Practice top General Knowledge (GK) questions with an interactive 10-question quiz. Covers Indian History, Geography, Science, and Current Affairs with detailed explanations.";

  const keywords = isHindi
    ? [
        "gk questions in hindi",
        "gk question answer in hindi",
        "samanya gyan prashn uttar",
        "hindi gk quiz online",
        "general knowledge in hindi 2026",
      ]
    : [
        "gk questions",
        "general knowledge questions",
        "gk question answer",
        "online gk quiz for competitive exams",
        "general knowledge practice test",
      ];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        en: `${SITE_CONFIG.url}/gk/english`,
        hi: `${SITE_CONFIG.url}/gk/hindi`,
        "x-default": `${SITE_CONFIG.url}/gk`,
      },
    },
    openGraph: {
      title: `${title} | QuestionBodh`,
      description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: isHindi ? "hi_IN" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | QuestionBodh`,
      description,
    },
    other: isHindi
      ? {
          "content-language": "hi",
        }
      : undefined,
  };
}

export default async function GKQuizPage({ params }: GKPageProps) {
  const { lang } = await params;

  if (!SUPPORTED_LANGUAGES.includes(lang as GKLanguage)) {
    notFound();
  }

  const language = lang as GKLanguage;
  const isHindi = language === "hindi";
  const pageUrl = `${SITE_CONFIG.url}/gk/${language}`;

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "GK Questions", href: "/gk" },
    { label: isHindi ? "हिन्दी (Hindi)" : "English", href: `/gk/${language}` },
  ];

  const questions = getGKQuestions(language);

  // Schema.org Quiz & WebPage structured data
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: isHindi ? "GK Questions in Hindi" : "GK Questions",
        description: isHindi
          ? "सामान्य ज्ञान प्रश्नोत्तरी एवं अभ्यास परीक्षा"
          : "Interactive General Knowledge Questions and Quiz Engine",
        inLanguage: isHindi ? "hi" : "en",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "Quiz",
        "@id": `${pageUrl}#quiz`,
        name: isHindi ? "सामान्य ज्ञान प्रश्नोत्तरी (GK Quiz)" : "General Knowledge (GK) Quiz",
        description: isHindi
          ? "प्रतियोगी परीक्षाओं के लिए सामान्य ज्ञान वस्तुनिष्ठ प्रश्नोत्तरी और विस्तृत व्याख्या"
          : "Comprehensive General Knowledge practice quiz covering History, Geography, and Science with verified answers and explanations.",
        educationalLevel: "All Competitive Exams",
        inLanguage: isHindi ? "hi" : "en",
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        hasPart: questions.slice(0, 25).map((q, idx) => ({
          "@type": "Question",
          position: idx + 1,
          name: q.question,
          text: q.question,
          eduQuestionType: "Multiple choice",
          suggestedAnswer: q.options.map((opt, optIdx) => ({
            "@type": "Answer",
            position: optIdx + 1,
            text: opt,
          })),
          acceptedAnswer: {
            "@type": "Answer",
            text: q.options[q.correctAnswer],
            comment: {
              "@type": "Comment",
              text: q.explanation,
            },
          },
        })),
      },
    ],
  };

  return (
    <>
      {/* Dynamic <html lang="hi"> override for Hindi GK quiz */}
      {isHindi && (
        <script
          id="hindi-gk-lang-override"
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang = "hi";`,
          }}
        />
      )}

      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-bg-body text-text-primary" lang={isHindi ? "hi" : "en"}>
        {/* Breadcrumb Bar */}
        <div className="border-b border-border-subtle bg-bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Breadcrumb items={breadcrumbItems} />
          </div>
        </div>

        {/* Hero Banner with Dynamic H1 */}
        <header className="border-b border-border-subtle bg-radial from-brand-navy-light/50 via-bg-body to-bg-body py-10 sm:py-14 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
              <Brain className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isHindi ? "दैनिक अभ्यास इंजन • GK टेस्ट" : "Interactive Practice Engine • GK Quiz"}
              </span>
            </div>

            {/* Dynamic H1 */}
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-white leading-tight">
              {isHindi ? (
                <>
                  GK Questions <span className="text-brand-gold">in Hindi</span>
                  <span className="block text-xl sm:text-2xl font-normal text-text-secondary mt-2">
                    (सामान्य ज्ञान प्रश्नोत्तरी)
                  </span>
                </>
              ) : (
                <>
                  GK Questions & <span className="text-brand-gold">Quiz</span>
                </>
              )}
            </h1>

            <p className="text-text-secondary text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {isHindi
                ? "इतिहास, भूगोल और सामान्य विज्ञान के चुने हुए महत्वपूर्ण प्रश्नों के साथ अपने ज्ञान का परीक्षण करें। प्रत्येक प्रश्न के साथ विस्तृत व्याख्या उपलब्ध है।"
                : "Challenge yourself with curated questions across Indian History, Physical Geography, and General Science. Each question includes an immediate answer key and conceptual explanation."}
            </p>

            {/* Feature Highlights Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-text-muted">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-success" />
                {isHindi ? "तत्काल परिणाम व व्याख्या" : "Instant Feedback & Explanation"}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-brand-gold" />
                {isHindi ? "प्रतियोगी परीक्षा स्तर" : "Competitive Exam Standard"}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-info" />
                {isHindi ? "व्हाट्सएप स्कोर शेयर" : "WhatsApp Score Sharing"}
              </span>
            </div>
          </div>
        </header>

        {/* Main Interactive Quiz Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <GKQuizEngine initialLanguage={language} />

          {/* Study Tips & Preparation Guide Below Quiz */}
          <div className="max-w-4xl mx-auto mt-16 p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-brand-gold" />
              <h2 className="font-heading text-lg sm:text-xl font-bold text-text-primary">
                {isHindi
                  ? "सामान्य ज्ञान में उच्च अंक प्राप्त करने की युक्तियाँ (Tips for High GK Scores)"
                  : "Proven Strategies to Master General Knowledge for Competitive Exams"}
              </h2>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-text-secondary">
              <li className="flex items-start gap-2.5">
                <span className="text-brand-gold font-bold">1.</span>
                <span>
                  {isHindi
                    ? "अवधारणाओं और ऐतिहासिक तिथियों को केवल रटने के बजाय उनके अंतर्निहित संदर्भ और कारणों को समझें।"
                    : "Focus on conceptual connections rather than isolated rote memorization; understand why historical events triggered subsequent policy changes."}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-gold font-bold">2.</span>
                <span>
                  {isHindi
                    ? "भूगोल के अध्ययन में मानचित्रों और नदी प्रणालियों का नियमित अभ्यास अत्यंत लाभकारी होता है।"
                    : "Leverage physical maps and drainage network diagrams to visually anchor river origins, mountain passes, and border frontiers."}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-gold font-bold">3.</span>
                <span>
                  {isHindi
                    ? "दैनिक 10 प्रश्नों की नियमित क्विज हल करने से परीक्षा हॉल में स्मरण शक्ति और निर्णय गति 2x बढ़ जाती है।"
                    : "Daily 10-question rapid quiz drills build high cognitive recall speed and eliminate negative marking uncertainty under timed conditions."}
                </span>
              </li>
            </ul>
          </div>
        </main>
      </div>
    </>
  );
}
