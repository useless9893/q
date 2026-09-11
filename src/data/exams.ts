export interface ExamFAQ {
  question: string;
  answer: string;
}

export interface CompetitiveExam {
  id: string;
  slug: string[]; // e.g. ['polytechnic', 'english'] or ['iit-genius']
  fullPath: string; // "/competitive-exams/polytechnic/english"
  title: string;
  description: string;
  examName: string; // e.g. "Polytechnic Diploma 1st Year Examination"
  conductingBody: string; // e.g. "State Board of Technical Education and Training (SBTET / BTE)"
  eligibility: string; // e.g. "10th / SSC Pass students admitted to Polytechnic / Diploma Engineering"
  examPattern: string; // e.g. "Grammar, Reading Comprehension & Technical Communication"
  duration: string; // e.g. "3.0 Hours"
  totalMarks: string; // e.g. "100 Marks (Passing: 35%)"
  subject: string;
  category: string;
  language: string;
  years: string[];
  examTypes: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  keywords: string[];
  totalCombinedVolume: number;
  difficulty: number;
  content: null;
  faqs: ExamFAQ[];
  relatedPaperIds: string[];
}

export const COMPETITIVE_EXAMS: CompetitiveExam[] = [
  {
    id: "p5-polytechnic-english",
    slug: ["polytechnic", "english"],
    fullPath: "/competitive-exams/polytechnic/english",
    title: "Polytechnic English Question Paper 1st Year (Diploma)",
    description:
      "Download Polytechnic diploma 1st year English question papers. Practice previous semester questions, communication skills, and grammar model question papers with marking blueprint.",
    examName: "Polytechnic 1st Year Diploma Examination (D.Engg)",
    conductingBody: "State Board of Technical Education and Training (SBTET / BTE)",
    eligibility:
      "10th / Matriculation Pass students admitted to recognized 3-Year Engineering & Technology Diploma courses",
    examPattern:
      "Part A: Objective Grammar & Vocabulary (20 Marks), Part B: Reading Comprehension (20 Marks), Part C: Technical & Professional Communication (60 Marks)",
    duration: "3.0 Hours",
    totalMarks: "100 Marks (Passing: 35% / 35 Marks)",
    subject: "Communication English",
    category: "Polytechnic / Diploma",
    language: "English",
    years: ["2021", "2022", "2023"],
    examTypes: ["Semester 1", "Annual"],
    primaryKeyword: "polytechnic english question paper 1st year",
    secondaryKeywords: [
      "polytechnic english question paper 1st year diploma",
      "diploma 1st year english paper",
    ],
    keywords: [
      "polytechnic english question paper 1st year",
      "polytechnic english question paper 1st year diploma",
      "diploma 1st year english paper",
      "polytechnic 1st sem english model question paper",
      "bte diploma 1st year english previous question papers",
    ],
    totalCombinedVolume: 201000,
    difficulty: 9,
    content: null,
    faqs: [
      {
        question: "What is the syllabus for Polytechnic 1st year English examination?",
        answer:
          "The Polytechnic diploma 1st year English curriculum comprises Applied Grammar (Tenses, Voice, Reported Speech, Prepositions), Reading Comprehension of technical passages, Dialogue Writing, Formal Letter & Email writing, and Paragraph Composition.",
      },
      {
        question: "How can I pass the Polytechnic 1st year English diploma paper easily?",
        answer:
          "Focus on scoring full marks in Part A grammar (20 marks) and reading comprehension passages (20 marks). Practice standard formats for leave letters, official emails, and resume writing to secure high partial credits in descriptive sections.",
      },
      {
        question: "Is English a compulsory subject in 1st year Polytechnic engineering?",
        answer:
          "Yes, Communication English (or Technical Communication) is a mandatory foundation credit course across all engineering branches (Mechanical, Civil, Electrical, Computer Science, and Electronics).",
      },
      {
        question: "Where can I download Polytechnic English 1st year previous papers PDF?",
        answer:
          "Verified previous semester question papers along with model answer sheets will be provided as free one-click PDF downloads directly on this QuestionBodh page.",
      },
    ],
    relatedPaperIds: ["p8-iit-genius", "p6-class-10-telugu", "p4-class-8-maths"],
  },
  {
    id: "p8-iit-genius",
    slug: ["iit-genius"],
    fullPath: "/competitive-exams/iit-genius",
    title: "IIT Genius Question Paper & Previous Year Test Papers",
    description:
      "Practice IIT Genius question papers and previous year sample papers. Test your aptitude, science, and mathematics skills for talent search and foundation scholarship competitions.",
    examName: "IIT Genius National Talent Search Examination",
    conductingBody: "National Foundation / FIITJEE & Partner Talent Search Council",
    eligibility:
      "Students studying in Classes 8, 9, 10, 11, and 12 aspiring for early JEE Advanced & STEM foundations",
    examPattern:
      "Section 1: Mental Ability & Logical Reasoning (IQ), Section 2: Mathematics, Section 3: Physics & Chemistry (Objective MCQs with negative marking)",
    duration: "3.0 Hours",
    totalMarks: "120 Questions (Marking: +3 for Correct, -1 for Incorrect)",
    subject: "Aptitude, Mathematics & Science",
    category: "Scholarship / Talent Search",
    language: "English",
    years: ["2022", "2023"],
    examTypes: ["Talent Search", "Scholarship"],
    primaryKeyword: "iit genius question paper",
    secondaryKeywords: [
      "iit genius previous year question papers",
      "iit genius sample questions",
    ],
    keywords: [
      "iit genius question paper",
      "iit genius previous year question papers",
      "iit genius sample questions",
      "iit genius exam syllabus",
      "iit genius scholarship test paper",
    ],
    totalCombinedVolume: 220000,
    difficulty: 16,
    content: null,
    faqs: [
      {
        question: "What is the IIT Genius talent search examination?",
        answer:
          "IIT Genius is a prestigious nationwide talent search competition designed to identify, mentor, and sponsor meritorious school students with exceptional analytical ability, mathematical thinking, and STEM potential for IIT JEE preparation.",
      },
      {
        question: "What is the difficulty level of the IIT Genius question paper?",
        answer:
          "The questions range from moderate to highly conceptual. Unlike school board exams that test rote memorization, IIT Genius tests multi-step problem solving, pattern recognition, and conceptual depth in Physics, Chemistry, and Mathematics.",
      },
      {
        question: "Is there negative marking in the IIT Genius exam?",
        answer:
          "Yes, most editions follow standard competitive exam marking schemes (+3 or +4 for correct answers, -1 for incorrect responses, and 0 for unattempted questions). Accuracy is critical.",
      },
      {
        question: "How should I prepare for IIT Genius test questions?",
        answer:
          "Focus on strong fundamentals in NCERT science and maths, solve Olympiad level reasoning puzzles, and practice previous years' sample question papers under strict 3-hour exam conditions.",
      },
    ],
    relatedPaperIds: ["p4-class-8-maths", "p5-polytechnic-english", "p3-class-8-biology"],
  },
];

/**
 * Resolves an exam by its slug array.
 */
export function getExamBySlug(slug: string[]): CompetitiveExam | undefined {
  if (!slug || slug.length === 0) return undefined;
  const joinedSlug = slug.map((s) => s.toLowerCase().trim()).join("/");

  return COMPETITIVE_EXAMS.find(
    (e) => e.slug.map((s) => s.toLowerCase().trim()).join("/") === joinedSlug
  );
}

/**
 * Returns all competitive exams.
 */
export function getAllExams(): CompetitiveExam[] {
  return COMPETITIVE_EXAMS;
}
