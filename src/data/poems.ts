export interface PoemFAQ {
  question: string;
  answer: string;
}

export interface PoemDownload {
  title: string;
  filename: string;
  url: string;
  size: string;
  description?: string;
}

export interface Poem {
  id: string;
  slug: string; // "unseen-poems-hindi"
  title: string; // "Unseen Poems in Hindi with Questions and Answers"
  hindiTitle: string; // "अपठित काव्यांश (Unseen Hindi Poem)"
  description: string;
  class: string;
  subject: string;
  category: string;
  board: string;
  language: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keywords: string[];
  totalCombinedVolume: number;
  difficulty: number;
  content: null;
  hasPdf?: boolean;
  downloads?: PoemDownload[];
  faqs: PoemFAQ[];
  relatedPaperIds: string[];
}

export const POEMS: Poem[] = [
  {
    id: "p1-unseen-poems-hindi",
    slug: "unseen-poems-hindi",
    title: "Unseen Poems in Hindi with Questions and Answers",
    hindiTitle: "अपठित काव्यांश — अभ्यास प्रश्न व उत्तर",
    description:
      "Practice unseen poems in Hindi with questions and answers for school exams. Includes solved Hindi comprehension passages, practice exercises, and model answer keys for CBSE and State Boards.",
    class: "All Classes (Classes 6–12)",
    subject: "Hindi (हिंदी)",
    category: "Unseen Poems / अपठित काव्यांश",
    board: "CBSE / State Board / ICSE",
    language: "Hindi",
    primaryKeyword: "unseen poem in hindi with questions and answers",
    secondaryKeywords: [
      "unseen poems with questions and answers in hindi",
      "hindi poem with questions and answers",
    ],
    keywords: [
      "unseen poem in hindi with questions and answers",
      "unseen poems with questions and answers in hindi",
      "hindi poem with questions and answers",
      "apatit kavyansh in hindi with questions and answers",
      "hindi poem comprehension with questions",
    ],
    totalCombinedVolume: 958000,
    difficulty: 11,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "हिंदी अपठित काव्यांश (Hindi Unseen Poem) — संपूर्ण प्रश्नोत्तरी PDF",
        filename: "Hindi_Unseen_Poem_Kavayansh.pdf",
        url: "/questions/Hindi_Unseen_Poem_Kavayansh.pdf",
        size: "440 KB",
        description:
          "कक्षा 6 से 12 के विद्यार्थियों हेतु परीक्षा उपयोगी अपठित काव्यांश, काव्यांश आधारित बोध प्रश्न, बहुविकल्पीय प्रश्न (MCQ) तथा आदर्श उत्तर कुंजी।",
      },
    ],
    faqs: [
      {
        question: "अपठित काव्यांश क्या है (What is an unseen poem in Hindi)?",
        answer:
          "अपठित काव्यांश (Unseen Poem) वह कविता या पद्यांश होता है जो विद्यार्थियों की पाठ्यपुस्तक से नहीं लिया जाता। परीक्षा में यह छात्रों की काव्यानुभूति, भाव-ग्रहण क्षमता, व्याकरण बोध और शब्दावली का मूल्यांकन करने के लिए पूछा जाता है।",
      },
      {
        question:
          "अपठित काव्यांश के प्रश्नों को कैसे हल करें (How to solve unseen poems in Hindi)?",
        answer:
          "सबसे पहले कविता को दो बार ध्यानपूर्वक पढ़ें ताकि उसका केंद्रीय भाव और रस समझ आ सके। कठिन शब्दों के संदर्भ में निहित प्रतीकात्मक अर्थ को पकड़ें। प्रश्नों को पढ़कर संबंधित पंक्तियों को चिह्नित करें और अपने शब्दों में संक्षिप्त व सटीक उत्तर लिखें।",
      },
      {
        question:
          "अपठित काव्यांश में किस प्रकार के प्रश्न पूछे जाते हैं (What types of questions are asked)?",
        answer:
          "हिंदी अपठित काव्यांश में सामान्यतः चार प्रकार के प्रश्न आते हैं: (1) भावार्थ एवं आशय स्पष्टीकरण, (2) उपयुक्त शीर्षक का चयन, (3) व्याकरण व काव्य-सौंदर्य (अलंकार, रस, पर्यायवाची, विलोम), और (4) काव्यांश का मुख्य संदेश या नैतिक शिक्षा।",
      },
      {
        question:
          "क्या सीबीएसई कक्षा 9 और 10 में अपठित काव्यांश पूछा जाता है?",
        answer:
          "हाँ, सीबीएसई (CBSE) तथा विभिन्न राज्य बोर्डों की कक्षा 6 से 12 तक की हिंदी परीक्षाओं के खंड 'क' (अपठित बोध) में अपठित काव्यांश अनिवार्य रूप से पूछा जाता है। यह आमतौर पर 5 से 8 अंकों का होता है।",
      },
      {
        question:
          "Where can I download unseen poems in Hindi with questions and answers PDF?",
        answer:
          "You can download the verified Hindi Unseen Poem (अपठित काव्यांश) PDF complete with questions, MCQs, and model answers directly on this page using the free one-click download button above.",
      },
    ],
    relatedPaperIds: [
      "p3-class-8-biology",
      "p4-class-8-maths",
      "p2-class-9-bengali",
      "p6-class-10-telugu",
    ],
  },
];

/**
 * Returns a poem by its slug.
 */
export function getPoemBySlug(slug: string): Poem | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim();
  return POEMS.find((p) => p.slug.toLowerCase() === clean);
}

/**
 * Returns all poems.
 */
export function getAllPoems(): Poem[] {
  return POEMS;
}
