export interface PaperDownload {
  title: string;
  filename: string;
  url: string;
  size: string;
  examType?: string;
  pattern?: string;
  marks?: number;
  time?: string;
  description?: string;
}

export interface Paper {
  id: string;
  slug: string[]; // ['class-8', 'biology'] or ['unseen-poems-hindi']
  fullPath?: string; // Canonical full route path
  title: string; // "8th Class Biology Question Paper"
  description: string; // SEO description
  class: string; // "8" or "Polytechnic" etc.
  subject: string; // "Biology"
  board: string; // "General" / "State Board" / "CBSE"
  years: string[]; // ["2017", "2018", "2019"]
  examTypes: string[]; // ["SA1", "SA2", "FA1", "FA3", "Annual"]
  language: string; // "English" / "Hindi" / "Both"
  primaryKeyword: string; // Main keyword for SEO
  secondaryKeywords: string[]; // All combined keywords
  keywords?: string[]; // Optional combined array for easy tag/meta use
  totalCombinedVolume: number; // Total search volume
  difficulty: number; // Average KD
  content: null | {
    summary?: string;
    instructions?: string[];
  };
  downloads?: PaperDownload[];
  hasPdf?: boolean;
  relatedPaperIds: string[]; // IDs of related papers
}

export const PAPERS: Paper[] = [
  // ==========================================
  // TIER 1 PAGES (P1 - P10)
  // ==========================================
  {
    id: "p1-unseen-poems-hindi",
    slug: ["unseen-poems-hindi"],
    fullPath: "/poems/unseen-poems-hindi",
    title: "Unseen Poem in Hindi with Questions and Answers",
    description:
      "Download and practice unseen poems in Hindi with questions and answers for school exams. Solved Hindi comprehension passages, practice exercises, and answer keys.",
    class: "All Classes",
    subject: "Hindi Poems",
    board: "CBSE / State Board",
    years: ["2023", "2024"],
    examTypes: ["Annual", "Unit Test"],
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
    ],
    totalCombinedVolume: 958000,
    difficulty: 11,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "हिंदी अपठित काव्यांश (Unseen Hindi Poem) — अभ्यास प्रश्न व उत्तर PDF",
        filename: "Hindi_Unseen_Poem_Kavayansh.pdf",
        url: "/questions/Hindi_Unseen_Poem_Kavayansh.pdf",
        size: "440 KB",
        examType: "School Board Exam / Term Assessment",
        pattern: "CBSE & State Board",
        description: "सम्पूर्ण अपठित काव्यांश, काव्यांश पर आधारित प्रश्न, बहुविकल्पीय प्रश्न (MCQ) तथा आदर्श उत्तर कुंजी सहित।",
      },
    ],
    relatedPaperIds: [
      "p57-class-10-hindi",
      "p12-class-7-hindi",
      "p22-class-8-hindi",
      "p3-class-8-biology",
      "p4-class-8-maths",
    ],
  },
  {
    id: "p2-class-9-bengali",
    slug: ["class-9", "bengali"],
    fullPath: "/question-papers/class-9/bengali",
    title: "Class 9 Bengali Question Paper 2019 & Madhyamik Model Papers",
    description:
      "Download West Bengal Class 9 Bengali question paper 2019 and previous year Madhyamik preparatory model papers with complete answer guidelines.",
    class: "9",
    subject: "Bengali",
    board: "State Board",
    years: ["2019", "2020"],
    examTypes: ["Summative", "Annual"],
    language: "Both",
    primaryKeyword: "class 9 bengali question 2019",
    secondaryKeywords: [
      "2019 bengali question paper",
      "bengali question of madhyamik 2019",
      "class eight bangla question",
    ],
    keywords: [
      "class 9 bengali question 2019",
      "2019 bengali question paper",
      "bengali question of madhyamik 2019",
      "class eight bangla question",
    ],
    totalCombinedVolume: 857000,
    difficulty: 11,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 Bengali Model Question Paper (WBBSE)",
        filename: "Class_IX_Bengali_Model_Question_Paper_QuestionBodh.pdf",
        url: "/questions/9th/Class_IX_Bengali_Model_Question_Paper_QuestionBodh.pdf",
        size: "40 KB",
        examType: "Summative Assessment / Model Evaluation",
        pattern: "West Bengal Board (WBBSE)",
        marks: 90,
        time: "3 Hours 15 Minutes",
        description:
          "Official Class 9 Bengali First Language model question paper with comprehensive questions covering prose, poetry, grammar, and composition.",
      },
    ],
    relatedPaperIds: [
      "p11-class-9-english",
      "p18-class-9-maths",
      "p4-class-8-maths",
      "p3-class-8-biology",
    ],
  },
  {
    id: "p3-class-8-biology",
    slug: ["class-8", "biology"],
    fullPath: "/question-papers/class-8/biology",
    title: "8th Class Biology Question Paper (SA1, SA2 & FA3)",
    description:
      "Download 8th class biology question papers for 2017, 2018, and 2019 SA1, SA2, and FA3 examinations. Comprehensive previous years papers for 8th standard biology.",
    class: "8",
    subject: "Biology",
    board: "State Board",
    years: ["2017", "2018", "2019"],
    examTypes: ["SA1", "SA2", "FA1", "FA3", "Annual"],
    language: "English",
    primaryKeyword: "8th class biology question paper",
    secondaryKeywords: [
      "8th standard biology question paper",
      "8th std biology question paper",
      "8 class biology question paper 2017",
      "8th class biology question paper 2017",
      "8th class biology question paper 2018",
      "biology question paper 2019 class 8",
      "8th class biology question paper 2018 sa2",
      "8th class biology question paper 2019 sa2",
      "8th class sa2 biology question paper",
      "8th class fa3 biology question paper",
      "biology 8th class question paper",
    ],
    keywords: [
      "8th class biology question paper",
      "8th standard biology question paper",
      "8th std biology question paper",
      "8 class biology question paper 2017",
      "8th class biology question paper 2017",
      "8th class biology question paper 2018",
      "biology question paper 2019 class 8",
      "8th class biology question paper 2018 sa2",
      "8th class biology question paper 2019 sa2",
      "8th class sa2 biology question paper",
      "8th class fa3 biology question paper",
      "biology 8th class question paper",
    ],
    totalCombinedVolume: 2850000,
    difficulty: 20,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 8 Science (Biology) Question Paper 2026-27 (Set 1 - 80 Marks)",
        filename: "class-8-science-biology-question-paper.pdf",
        url: "/questions/8th/class-8-science-biology-question-paper.pdf",
        size: "8.9 KB",
        examType: "Annual / Summative Assessment",
        pattern: "Standard 80 Marks Question Paper",
        marks: 80,
        time: "3 Hours",
        description:
          "Comprehensive 8th class science and biology question paper with 80 maximum marks. Covers cell structure, microorganisms, reproduction in animals, and crop production.",
      },
      {
        title: "Class 8 Science (Biology) Question Paper (Set 2 - 80 Marks)",
        filename: "class-8-science-biology-question-paper-v2.pdf",
        url: "/questions/8th/class-8-science-biology-question-paper-v2.pdf",
        size: "9.1 KB",
        examType: "Annual / Model Examination (Version 2)",
        pattern: "Alternate Model Paper Set 2",
        marks: 80,
        time: "3 Hours",
        description:
          "Alternate full-length 80 marks biology question paper for Class 8 students. Ideal for mock tests, terminal preparation, and self-assessment.",
      },
      {
        title: "Class 8 Biology ICSE Question Paper (80 Marks)",
        filename: "class-8-biology-icse-question-paper.pdf",
        url: "/questions/8th/class-8-biology-icse-question-paper.pdf",
        size: "10.0 KB",
        examType: "ICSE Board Pattern",
        pattern: "ICSE Board Examination Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Official ICSE board pattern Class 8 Biology question paper with 80 maximum marks. Includes objective, structural, and diagram-based questions.",
      },
    ],
    relatedPaperIds: [
      "p4-class-8-maths",
      "p10-class-8-social",
      "p23-class-8-physics",
      "p22-class-8-hindi",
      "p9-class-6-science",
    ],
  },
  {
    id: "p4-class-8-maths",
    slug: ["class-8", "maths"],
    fullPath: "/question-papers/class-8/maths",
    title: "8th Class Maths Question Paper 2018 & SA1 Model Papers",
    description:
      "Get 8th class maths question paper 2018, SA1 mathematics question paper, and 8th standard maths sample model question papers with exam pattern details.",
    class: "8",
    subject: "Maths",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["SA1", "Annual"],
    language: "English",
    primaryKeyword: "8th class maths question paper 2018",
    secondaryKeywords: [
      "2018 8th class maths question paper",
      "8th standard maths question paper 2018",
      "2018 maths question paper 8th class",
      "maths sa 1 question paper",
      "sa1 maths question paper",
    ],
    keywords: [
      "8th class maths question paper 2018",
      "2018 8th class maths question paper",
      "8th standard maths question paper 2018",
      "2018 maths question paper 8th class",
      "maths sa 1 question paper",
      "sa1 maths question paper",
    ],
    totalCombinedVolume: 893000,
    difficulty: 24,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 8 & 9 Mathematics Half Yearly & SA1 Model Question Paper",
        filename: "half yearly exam maths class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20maths%20class%209.pdf",
        size: "2.3 MB",
        examType: "Summative Assessment (SA-1) / Half Yearly",
        pattern: "CBSE & State Board Curriculum (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Full-length mathematics model question paper covering number systems, algebraic expressions, linear equations, geometry, and mensuration.",
      },
      {
        title: "Secondary Mathematics Standard Practice Question Paper",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "Board Pattern Examination",
        pattern: "Standard Step-by-Step Marking Scheme",
        marks: 80,
        time: "3 Hours",
        description:
          "Advanced mathematical problem solving set for competitive tests and senior preparation.",
      },
    ],
    relatedPaperIds: [
      "p3-class-8-biology",
      "p10-class-8-social",
      "p16-class-6-maths",
      "p18-class-9-maths",
      "p23-class-8-physics",
    ],
  },
  {
    id: "p5-polytechnic-english",
    slug: ["polytechnic", "english"],
    fullPath: "/competitive-exams/polytechnic/english",
    title: "Polytechnic English Question Paper 1st Year (Diploma)",
    description:
      "Download Polytechnic diploma 1st year English question papers. Practice previous semester questions, communication skills, and grammar model question papers.",
    class: "Polytechnic",
    subject: "English",
    board: "General",
    years: ["2021", "2022", "2023"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "polytechnic english question paper 1st year",
    secondaryKeywords: [
      "polytechnic english question paper 1st year diploma",
      "diploma 1st year english paper",
    ],
    keywords: [
      "polytechnic english question paper 1st year",
      "polytechnic english question paper 1st year diploma",
      "diploma 1st year english paper",
    ],
    totalCombinedVolume: 201000,
    difficulty: 9,
    content: null,
    relatedPaperIds: ["p8-iit-genius", "p6-class-10-telugu", "p15-lpu", "p13-tripura-university"],
  },
  {
    id: "p6-class-10-telugu",
    slug: ["class-10", "telugu"],
    fullPath: "/question-papers/class-10/telugu",
    title: "10th Class Telugu SA1 & SA2 Question Paper",
    description:
      "Download 10th class Telugu SA1 and SA2 question papers for 2017 to 2019. Model papers with question pattern for AP and TS SSC board examinations.",
    class: "10",
    subject: "Telugu",
    board: "State Board",
    years: ["2017", "2018", "2019"],
    examTypes: ["SA1", "SA2"],
    language: "Both",
    primaryKeyword: "10th class telugu sa1 question paper",
    secondaryKeywords: [
      "sa2 telugu question paper 2018 2019",
      "10th class sa1 telugu question paper 2017 to 2018",
    ],
    keywords: [
      "10th class telugu sa1 question paper",
      "sa2 telugu question paper 2018 2019",
      "10th class sa1 telugu question paper 2017 to 2018",
    ],
    totalCombinedVolume: 390000,
    difficulty: 17,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 10 Telugu Summative Assessment I (SA-1) Question Paper",
        filename: "Class_10_Telugu_SA_I_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Telugu_SA_I_Question_Paper_QuestionBodh.pdf",
        size: "64 KB",
        examType: "Summative Assessment I (SA-1)",
        pattern: "AP & TS SSC Board Pattern (100 Marks)",
        marks: 100,
        time: "3 Hours 15 Minutes",
        description:
          "Official Class 10 Telugu First Language SA-1 question paper with Part-A (Reading Comprehension, Poetry, Prose) and Part-B (Grammar and Vocabulary).",
      },
      {
        title: "Class 10 Telugu Summative Assessment II (SA-2) Question Paper",
        filename: "Class_10_Telugu_SA_II_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Telugu_SA_II_Question_Paper_QuestionBodh.pdf",
        size: "65 KB",
        examType: "Summative Assessment II (SA-2) / Pre-Public Examination",
        pattern: "AP & TS SSC Board Pattern (100 Marks)",
        marks: 100,
        time: "3 Hours 15 Minutes",
        description:
          "Official Class 10 Telugu First Language SA-2 question paper covering complete SSC syllabus with essay questions, poetry appreciation, and objective grammar.",
      },
    ],
    relatedPaperIds: ["p7-fa-question-papers", "p14-thiruvalluvar-university", "p4-class-8-maths"],
  },
  {
    id: "p7-fa-question-papers",
    slug: ["fa-question-papers"],
    fullPath: "/question-papers/fa-question-papers",
    title: "FA 1 Question Paper (Formative Assessment 1 Model Papers)",
    description:
      "Comprehensive FA 1 question paper collection for school exams. Access Formative Assessment 1 model question papers, unit tests, and revision papers.",
    class: "General",
    subject: "General",
    board: "State Board",
    years: ["2022", "2023", "2024"],
    examTypes: ["FA1"],
    language: "Both",
    primaryKeyword: "fa 1 question paper",
    secondaryKeywords: [
      "fa1 question paper",
      "fa 1 model question paper",
    ],
    keywords: [
      "fa 1 question paper",
      "fa1 question paper",
      "fa 1 model question paper",
    ],
    totalCombinedVolume: 492000,
    difficulty: 22,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Formative & Summative Assessment (FA/SA) Social Science Model Paper",
        filename: "class-8-social-science-question-paper-2018-sa1.pdf",
        url: "/questions/8th/class-8-social-science-question-paper-2018-sa1.pdf",
        size: "8.4 KB",
        examType: "Formative Assessment (FA) / SA-1",
        pattern: "State Board Pattern (History, Geography, Civics)",
        marks: 80,
        time: "2 Hours 30 Minutes",
        description:
          "Official formative evaluation model test paper for continuous assessment and revision.",
      },
      {
        title: "Formative Assessment Mathematics Question Paper",
        filename: "half yearly exam maths class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20maths%20class%209.pdf",
        size: "2.3 MB",
        examType: "FA / Term 1 Periodic Test",
        pattern: "Periodic Test & Formative Assessment Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Unit test and formative exam paper testing fundamental numerical reasoning and geometry.",
      },
      {
        title: "Formative Assessment General Science Question Paper",
        filename: "half yearly exam science class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20science%20class%209.pdf",
        size: "4.1 MB",
        examType: "FA / Term 1 Science Test",
        pattern: "Physics, Chemistry & Biology Evaluation",
        marks: 80,
        time: "3 Hours",
        description:
          "Comprehensive science question paper designed for periodic classroom evaluation.",
      },
      {
        title: "Formative Assessment Telugu Assessment Question Paper",
        filename: "Class_10_Telugu_SA_I_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Telugu_SA_I_Question_Paper_QuestionBodh.pdf",
        size: "65.5 KB",
        examType: "FA / SA-1 Language Evaluation",
        pattern: "Telugu First Language Assessment (100 Marks)",
        marks: 100,
        time: "3 Hours 15 Minutes",
        description:
          "Official language formative and summative assessment paper with reading comprehension and grammar.",
      },
    ],
    relatedPaperIds: [
      "p3-class-8-biology",
      "p4-class-8-maths",
      "p10-class-8-social",
      "p9-class-6-science",
    ],
  },
  {
    id: "p8-iit-genius",
    slug: ["iit-genius"],
    fullPath: "/competitive-exams/iit-genius",
    title: "IIT Genius Question Paper & Previous Year Test Papers",
    description:
      "Practice IIT Genius question papers and previous year sample papers. Test your aptitude, science, and mathematics skills for talent search competitions.",
    class: "Competitive",
    subject: "Aptitude & Science",
    board: "General",
    years: ["2022", "2023"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "iit genius question paper",
    secondaryKeywords: [
      "iit genius previous year question papers",
      "iit genius sample questions",
    ],
    keywords: [
      "iit genius question paper",
      "iit genius previous year question papers",
      "iit genius sample questions",
    ],
    totalCombinedVolume: 220000,
    difficulty: 16,
    content: null,
    relatedPaperIds: ["p4-class-8-maths", "p5-polytechnic-english", "p15-lpu", "p24-gk-english"],
  },
  {
    id: "p9-class-6-science",
    slug: ["class-6", "science"],
    fullPath: "/question-papers/class-6/science",
    title: "6th Standard Science Question Paper 2018 (Government Model)",
    description:
      "Download 6th standard science question paper 2018 and government question papers. Complete 6th class science annual exam model questions with study tips.",
    class: "6",
    subject: "Science",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "6th standard science question paper 2018",
    secondaryKeywords: [
      "6th class science government question papers",
      "6th class science government question papers 2018",
    ],
    keywords: [
      "6th standard science question paper 2018",
      "6th class science government question papers",
      "6th class science government question papers 2018",
    ],
    totalCombinedVolume: 893000,
    difficulty: 28,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 6 Science Annual Examination Question Paper 2026-27 (Government Model)",
        filename: "Class_6_Science_Question_Paper.pdf",
        url: "/questions/6th/Class_6_Science_Question_Paper.pdf",
        size: "21.6 KB",
        examType: "Annual Examination 2026-27",
        pattern: "Government Model / Latest Pattern",
        marks: 80,
        time: "3 Hours",
        description: "Standard model paper divided into Sections A through E covering Objective type MCQs, Short Answers, and Long Answers.",
      },
      {
        title: "Class 6 Science Annual Examination Question Paper (Old NCERT Pattern)",
        filename: "Class_6_Science_Question_Paper_old_ncert.pdf",
        url: "/questions/6th/Class_6_Science_Question_Paper_old_ncert.pdf",
        size: "20.0 KB",
        examType: "Annual Examination 2026-27",
        pattern: "Old NCERT Syllabus Pattern",
        marks: 80,
        time: "3 Hours",
        description: "Classic pattern question paper covering Food & Nutrition, Components of Food, and Plant Systems with complete sectional division.",
      },
    ],
    relatedPaperIds: [
      "p16-class-6-maths",
      "p17-class-6-social",
      "p20-class-6-english",
      "p3-class-8-biology",
    ],
  },
  {
    id: "p10-class-8-social",
    slug: ["class-8", "social"],
    fullPath: "/question-papers/class-8/social",
    title: "8th Class Social Question Paper 2018 SA1 & SA2",
    description:
      "Download 8th class Social Studies question paper 2018 SA1 and government question papers for 8th class 2018 SA2. History, geography, and civics revision.",
    class: "8",
    subject: "Social",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["SA1", "SA2"],
    language: "English",
    primaryKeyword: "8th class social question paper 2018 sa1",
    secondaryKeywords: [
      "government question papers for 8th class 2018 sa2",
      "8th class social question paper 2018 sa1 government",
    ],
    keywords: [
      "8th class social question paper 2018 sa1",
      "government question papers for 8th class 2018 sa2",
      "8th class social question paper 2018 sa1 government",
    ],
    totalCombinedVolume: 2076000,
    difficulty: 23,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 8 Social Science Question Paper 2018 SA1 (Government Model)",
        filename: "class-8-social-science-question-paper-2018-sa1.pdf",
        url: "/questions/8th/class-8-social-science-question-paper-2018-sa1.pdf",
        size: "8.4 KB",
        examType: "SA1 (Summative Assessment 1)",
        pattern: "State Board & Government Model",
        marks: 80,
        time: "2.5 Hours",
        description:
          "Official 8th class social science question paper 2018 SA1 covering History (Modern India), Geography (Resources & Agriculture), and Social & Political Life.",
      },
      {
        title: "Class 8 Social Science Question Paper 2018 SA1 (DAV Model)",
        filename: "class-8-social-science-question-paper-2018-sa1-dav-model.pdf",
        url: "/questions/8th/class-8-social-science-question-paper-2018-sa1-dav-model.pdf",
        size: "9.0 KB",
        examType: "SA1 Term Examination",
        pattern: "DAV School Curriculum Model",
        marks: 80,
        time: "3 Hours",
        description:
          "DAV Board curriculum model paper for Class 8 Social Science SA1 exam with map work questions, source-based analysis, and comprehensive sectional answers.",
      },
    ],
    relatedPaperIds: [
      "p3-class-8-biology",
      "p4-class-8-maths",
      "p23-class-8-physics",
      "p22-class-8-hindi",
      "p17-class-6-social",
    ],
  },

  // ==========================================
  // TIER 2 PAGES (P11 - P25) — 15 High-Volume Pages
  // ==========================================
  {
    id: "p11-class-9-english",
    slug: ["class-9", "english"],
    fullPath: "/question-papers/class-9/english",
    title: "9th Class English Question Paper 2019 & Annual Model Papers",
    description:
      "Download 9th class 2019 English question paper, 9th annual model question paper, and Class 9 State Board exam papers with grammar exercises.",
    class: "9",
    subject: "English",
    board: "State Board",
    years: ["2019"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "9th 2019 english question paper",
    secondaryKeywords: [
      "question paper 9th class 2019",
      "9th model question paper 2019 english",
      "9th class 2019 english question paper",
      "2019 9th question paper english",
      "9th english annual question paper 2019",
      "english question paper 2019 class 9 state board",
    ],
    keywords: [
      "9th 2019 english question paper",
      "question paper 9th class 2019",
      "9th model question paper 2019 english",
      "9th class 2019 english question paper",
      "2019 9th question paper english",
      "9th english annual question paper 2019",
      "english question paper 2019 class 9 state board",
    ],
    totalCombinedVolume: 3260000,
    difficulty: 23,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 English Half Yearly Examination Question Paper",
        filename: "half yearly exam english class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20english%20class%209.pdf",
        size: "4.3 MB",
        examType: "Half Yearly Examination / Mid-Term Assessment",
        pattern: "CBSE & State Board (80 Marks - Reading, Writing, Grammar, Literature)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 English Half Yearly examination paper covering Section A (Reading Skills & Comprehension), Section B (Writing Skills & Grammar), and Section C (Language through Literature - Beehive & Moments).",
      },
    ],
    relatedPaperIds: [
      "p2-class-9-bengali",
      "p18-class-9-maths",
      "p52-class-9-social",
      "p64-class-9-half-yearly",
      "p4-class-8-maths",
      "p20-class-6-english",
    ],
  },
  {
    id: "p12-class-7-hindi",
    slug: ["class-7", "hindi"],
    fullPath: "/question-papers/class-7/hindi",
    title: "7th Class Hindi Question Paper 2019 & Annual Exam Model Papers",
    description:
      "Download 7th class Hindi question paper 2019, 7th Hindi annual exam question paper, and model question papers with grammar and comprehension solutions.",
    class: "7",
    subject: "Hindi",
    board: "State Board / CBSE",
    years: ["2018", "2019"],
    examTypes: ["Annual", "SA2", "Term 2"],
    language: "Hindi",
    primaryKeyword: "hindi question paper 2019 7th class",
    secondaryKeywords: [
      "7th hindi question paper 2019",
      "class 7 hindi annual exam question paper 2019",
      "7th class hindi model paper 2019",
    ],
    keywords: [
      "hindi question paper 2019 7th class",
      "7th hindi question paper 2019",
      "class 7 hindi annual exam question paper 2019",
      "7th class hindi model paper 2019",
    ],
    totalCombinedVolume: 1090000,
    difficulty: 26,
    content: null,
    relatedPaperIds: [
      "p19-class-7-all-subjects",
      "p21-class-7-english",
      "p22-class-8-hindi",
      "p1-unseen-poems-hindi",
    ],
  },
  {
    id: "p13-tripura-university",
    slug: ["tripura-university"],
    fullPath: "/university/tripura-university",
    title: "Tripura University Question Paper 2018 PDF (B.A, B.Sc, B.Com, B.Tech)",
    description:
      "Download Tripura University question paper 2018 PDF and previous year undergraduate semester exam papers for B.A, B.Sc, B.Com, and B.Tech under CBCS.",
    class: "University",
    subject: "Undergraduate & Postgraduate",
    board: "Tripura University (Central)",
    years: ["2018", "2019", "2021"],
    examTypes: ["Semester 1", "Semester 2", "Annual"],
    language: "English",
    primaryKeyword: "tripura university question paper 2018 pdf",
    secondaryKeywords: [
      "tripura university question paper",
      "tripura university previous year question paper",
      "tripura university ba 1st sem question paper pdf",
      "tripura university bsc question paper",
    ],
    keywords: [
      "tripura university question paper 2018 pdf",
      "tripura university question paper",
      "tripura university previous year question paper",
      "tripura university ba 1st sem question paper pdf",
      "tripura university bsc question paper",
    ],
    totalCombinedVolume: 6120000,
    difficulty: 29,
    content: null,
    relatedPaperIds: [
      "p14-thiruvalluvar-university",
      "p15-lpu",
      "p5-polytechnic-english",
      "p4-class-8-maths",
    ],
  },
  {
    id: "p14-thiruvalluvar-university",
    slug: ["thiruvalluvar-university"],
    fullPath: "/university/thiruvalluvar-university",
    title: "Thiruvalluvar University 1st Year Tamil Question Paper & Degree Papers",
    description:
      "Download Thiruvalluvar University 1st year Tamil question paper and previous year semester papers for B.A, B.Sc, B.Com university examinations.",
    class: "University",
    subject: "Foundation Tamil & Degree",
    board: "Thiruvalluvar University (State)",
    years: ["2018", "2019", "2022"],
    examTypes: ["Semester 1", "Annual"],
    language: "Both",
    primaryKeyword: "thiruvalluvar university 1st year tamil question paper",
    secondaryKeywords: [
      "thiruvalluvar university question paper",
      "thiruvalluvar university previous year question papers",
      "thiruvalluvar university model question paper",
      "thiruvalluvar university bsc question paper",
    ],
    keywords: [
      "thiruvalluvar university 1st year tamil question paper",
      "thiruvalluvar university question paper",
      "thiruvalluvar university previous year question papers",
      "thiruvalluvar university model question paper",
      "thiruvalluvar university bsc question paper",
    ],
    totalCombinedVolume: 823000,
    difficulty: 23,
    content: null,
    relatedPaperIds: [
      "p6-class-10-telugu",
      "p13-tripura-university",
      "p15-lpu",
      "p5-polytechnic-english",
    ],
  },
  {
    id: "p15-lpu",
    slug: ["lpu"],
    fullPath: "/university/lpu",
    title: "LPU Question Paper (MTH 165, ECE 213, ECE 131 ETE Exam Papers)",
    description:
      "Download LPU (Lovely Professional University) previous year question papers for MTH 165, ECE 213, ECE 131, and B.Tech engineering end term examinations.",
    class: "University",
    subject: "Engineering & Applied Sciences",
    board: "Lovely Professional University",
    years: ["2019", "2021", "2022"],
    examTypes: ["MTE", "ETE", "End Term"],
    language: "English",
    primaryKeyword: "mth 165 lpu question paper",
    secondaryKeywords: [
      "ece 213 lpu question paper",
      "ece 131 lpu question paper ete",
      "lpu question paper",
      "lpu previous year question paper",
      "lpu end term question papers",
    ],
    keywords: [
      "mth 165 lpu question paper",
      "ece 213 lpu question paper",
      "ece 131 lpu question paper ete",
      "lpu question paper",
      "lpu previous year question paper",
      "lpu end term question papers",
    ],
    totalCombinedVolume: 1460000,
    difficulty: 24,
    content: null,
    relatedPaperIds: [
      "p5-polytechnic-english",
      "p8-iit-genius",
      "p13-tripura-university",
      "p4-class-8-maths",
    ],
  },
  {
    id: "p16-class-6-maths",
    slug: ["class-6", "maths"],
    fullPath: "/question-papers/class-6/maths",
    title: "6th Standard Maths Question Paper 2018 & Annual Exam Model Papers",
    description:
      "Download 6th standard maths question paper 2018, 6 class maths question paper, and 6th class maths annual examination model papers with solutions.",
    class: "6",
    subject: "Maths",
    board: "State Board / CBSE",
    years: ["2018", "2019"],
    examTypes: ["Annual", "SA1", "SA2"],
    language: "English",
    primaryKeyword: "6th standard maths question paper 2018",
    secondaryKeywords: [
      "6 class maths question paper 2018",
      "6th class maths question paper 2018",
      "class 6 maths annual exam paper",
      "6th std maths question paper",
    ],
    keywords: [
      "6th standard maths question paper 2018",
      "6 class maths question paper 2018",
      "6th class maths question paper 2018",
      "class 6 maths annual exam paper",
      "6th std maths question paper",
    ],
    totalCombinedVolume: 631000,
    difficulty: 26,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 6 Annual Examination General Science & Math Model Paper",
        filename: "Class_6_Science_Question_Paper.pdf",
        url: "/questions/6th/Class_6_Science_Question_Paper.pdf",
        size: "21.6 KB",
        examType: "Class 6 Annual Exam",
        pattern: "NCERT & State Board Curriculum",
        marks: 80,
        time: "2 Hours 30 Minutes",
        description:
          "Official model examination paper testing foundational scientific and mathematical concepts.",
      },
      {
        title: "Foundational Secondary Mathematics Practice Paper",
        filename: "half yearly exam maths class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20maths%20class%209.pdf",
        size: "2.3 MB",
        examType: "Annual Examination Prep",
        pattern: "Standard 80 Marks Examination Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Practice problem sets for geometry, number systems, and basic algebra.",
      },
    ],
    relatedPaperIds: [
      "p9-class-6-science",
      "p17-class-6-social",
      "p20-class-6-english",
      "p4-class-8-maths",
    ],
  },
  {
    id: "p17-class-6-social",
    slug: ["class-6", "social"],
    fullPath: "/question-papers/class-6/social",
    title: "6th Standard Social Question Paper 2019 SA2 & Government Model Papers",
    description:
      "Download 6th standard social question paper 2019, 6th class social question paper 2018 to 2019 SA2, and government model question papers with answer keys.",
    class: "6",
    subject: "Social",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["SA2", "Annual", "Government Model"],
    language: "English",
    primaryKeyword: "6th standard social question paper 2019",
    secondaryKeywords: [
      "6th class social question paper 2018 to 2019",
      "6th class social question paper 2019 sa2",
      "6th class government question papers 2019 social",
      "6th class sa 2 question paper 2019",
    ],
    keywords: [
      "6th standard social question paper 2019",
      "6th class social question paper 2018 to 2019",
      "6th class social question paper 2019 sa2",
      "6th class government question papers 2019 social",
      "6th class sa 2 question paper 2019",
    ],
    totalCombinedVolume: 892000,
    difficulty: 23,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Junior Secondary Social Science Assessment Paper",
        filename: "class-8-social-science-question-paper-2018-sa1.pdf",
        url: "/questions/8th/class-8-social-science-question-paper-2018-sa1.pdf",
        size: "8.4 KB",
        examType: "Annual / SA-2 Examination",
        pattern: "History, Geography, Social and Political Life",
        marks: 80,
        time: "2 Hours 30 Minutes",
        description:
          "Government model style social science question paper with timeline matching and descriptive answers.",
      },
      {
        title: "Secondary Social Studies Model Question Paper",
        filename: "half yearly exam social science class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20social%20science%20class%209.pdf",
        size: "3.1 MB",
        examType: "Mid-Term / SA2 Examination",
        pattern: "State Board & CBSE 80 Marks Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Complete social science test set with map pointing questions and short answer explanations.",
      },
    ],
    relatedPaperIds: [
      "p9-class-6-science",
      "p16-class-6-maths",
      "p20-class-6-english",
      "p10-class-8-social",
    ],
  },
  {
    id: "p18-class-9-maths",
    slug: ["class-9", "maths"],
    fullPath: "/question-papers/class-9/maths",
    title: "9th Class Maths Question Paper 2018 to 2019 & SSC Question Bank",
    description:
      "Download 9th class maths question paper 2018 to 2019, SSC 9th class maths question paper, and 9th standard question bank with chapter-wise problem sets.",
    class: "9",
    subject: "Maths",
    board: "State Board / SSC",
    years: ["2018", "2019"],
    examTypes: ["Annual", "SA1", "Summative"],
    language: "English",
    primaryKeyword: "9th class maths question paper 2018 to 2019",
    secondaryKeywords: [
      "ssc 9th class maths question paper 2018",
      "9th question bank",
      "9th standard question paper 2018",
      "class 9 maths final exam question paper",
    ],
    keywords: [
      "9th class maths question paper 2018 to 2019",
      "ssc 9th class maths question paper 2018",
      "9th question bank",
      "9th standard question paper 2018",
      "class 9 maths final exam question paper",
    ],
    totalCombinedVolume: 611000,
    difficulty: 22,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 Mathematics Half Yearly Examination Question Paper",
        filename: "half yearly exam maths class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20maths%20class%209.pdf",
        size: "2.2 MB",
        examType: "Half Yearly Examination / Mid-Term Assessment",
        pattern: "CBSE & State Board (80 Marks - 5 Sections)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 Mathematics Half Yearly examination question paper with complete question set covering Number Systems, Polynomials, Coordinate Geometry, Lines and Angles, and Triangles.",
      },
    ],
    relatedPaperIds: [
      "p11-class-9-english",
      "p52-class-9-social",
      "p62-class-9-it",
      "p64-class-9-half-yearly",
      "p2-class-9-bengali",
      "p4-class-8-maths",
    ],
  },
  {
    id: "p19-class-7-all-subjects",
    slug: ["class-7", "all-subjects"],
    fullPath: "/question-papers/class-7/all-subjects",
    title: "7th Standard Question Paper 2019 (All Subjects Model Question Papers)",
    description:
      "Download 7 std question paper 2019, 7th standard question paper 2019 for all subjects, 7th class social question paper, and Tamil model question papers.",
    class: "7",
    subject: "All Subjects",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["Annual", "Summative", "Model"],
    language: "Both",
    primaryKeyword: "7 std question paper 2019",
    secondaryKeywords: [
      "7th standard question paper 2019",
      "7th class social question paper",
      "7th tamil model question paper 2019",
      "7th std all subjects question paper",
    ],
    keywords: [
      "7 std question paper 2019",
      "7th standard question paper 2019",
      "7th class social question paper",
      "7th tamil model question paper 2019",
      "7th std all subjects question paper",
    ],
    totalCombinedVolume: 520000,
    difficulty: 23,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Junior Secondary Science & Environmental Studies Paper",
        filename: "Class_6_Science_Question_Paper.pdf",
        url: "/questions/6th/Class_6_Science_Question_Paper.pdf",
        size: "21.6 KB",
        examType: "Annual Examination",
        pattern: "General Science Model Paper",
        marks: 80,
        time: "2 Hours 30 Minutes",
        description:
          "Comprehensive science model question paper for middle school exam practice.",
      },
      {
        title: "Junior Secondary Social Science Assessment Paper",
        filename: "class-8-social-science-question-paper-2018-sa1.pdf",
        url: "/questions/8th/class-8-social-science-question-paper-2018-sa1.pdf",
        size: "8.4 KB",
        examType: "Summative Assessment (SA-1)",
        pattern: "Social Studies & Civics Curriculum",
        marks: 80,
        time: "2 Hours 30 Minutes",
        description:
          "State board model test paper covering historical sources, kingdoms, and earth geography.",
      },
      {
        title: "Junior Secondary ICSE Biology & Life Science Paper",
        filename: "class-8-biology-icse-question-paper.pdf",
        url: "/questions/8th/class-8-biology-icse-question-paper.pdf",
        size: "10.0 KB",
        examType: "ICSE Pattern Exam",
        pattern: "ICSE Middle School Curriculum (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Structured life science examination paper with diagram labeling and definitions.",
      },
    ],
    relatedPaperIds: [
      "p12-class-7-hindi",
      "p21-class-7-english",
      "p3-class-8-biology",
      "p4-class-8-maths",
    ],
  },
  {
    id: "p20-class-6-english",
    slug: ["class-6", "english"],
    fullPath: "/question-papers/class-6/english",
    title: "6th Class English Question Paper 2019 & Government Model Papers",
    description:
      "Download English question paper 2019 6th class and government 6th class question papers. Includes grammar tests, reading comprehension, and answer guidelines.",
    class: "6",
    subject: "English",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["Annual", "SA1", "Term 2"],
    language: "English",
    primaryKeyword: "english question paper 2019 6th class",
    secondaryKeywords: [
      "government 6th class question paper",
      "6th class english model paper",
      "6th std english annual question paper 2019",
    ],
    keywords: [
      "english question paper 2019 6th class",
      "government 6th class question paper",
      "6th class english model paper",
      "6th std english annual question paper 2019",
    ],
    totalCombinedVolume: 651000,
    difficulty: 28,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "English Reading Comprehension & Grammar Practice Paper",
        filename: "half yearly exam english class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20english%20class%209.pdf",
        size: "4.5 MB",
        examType: "Annual Examination / SA-1",
        pattern: "Reading, Writing, Grammar & Literature Sections",
        marks: 80,
        time: "3 Hours",
        description:
          "Complete English test set with unseen passage comprehension, letter writing, tenses, and literature.",
      },
      {
        title: "English Communicative Model Question Paper",
        filename: "10th-EnglishComm-SQP.pdf",
        url: "/questions/10th/10th-EnglishComm-SQP.pdf",
        size: "259 KB",
        examType: "Annual Model Test",
        pattern: "Communicative English Pattern (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official style communicative English sample question paper with marking rubric.",
      },
    ],
    relatedPaperIds: [
      "p9-class-6-science",
      "p16-class-6-maths",
      "p17-class-6-social",
      "p11-class-9-english",
    ],
  },
  {
    id: "p21-class-7-english",
    slug: ["class-7", "english"],
    fullPath: "/question-papers/class-7/english",
    title: "7th Class English Question Paper 2019 & Annual Examination Papers",
    description:
      "Download English question paper 2019 7th class. Previous year question papers, summative assessment sets, and grammar practice questions for Class 7.",
    class: "7",
    subject: "English",
    board: "State Board / CBSE",
    years: ["2018", "2019"],
    examTypes: ["Annual", "SA2"],
    language: "English",
    primaryKeyword: "english question paper 2019 7th class",
    secondaryKeywords: [
      "7th class english question paper 2019",
      "class 7 english annual exam paper",
      "7th std english model paper",
    ],
    keywords: [
      "english question paper 2019 7th class",
      "7th class english question paper 2019",
      "class 7 english annual exam paper",
      "7th std english model paper",
    ],
    totalCombinedVolume: 368000,
    difficulty: 26,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 7 English Comprehensive Annual Examination Paper",
        filename: "half yearly exam english class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20english%20class%209.pdf",
        size: "4.5 MB",
        examType: "Annual Exam / SA-2",
        pattern: "Unseen Passages, Creative Writing & Applied Grammar",
        marks: 80,
        time: "3 Hours",
        description:
          "High-scoring English question paper covering diary entry, notice writing, error correction, and poetry comprehension.",
      },
      {
        title: "English Language & Communicative Sample Paper",
        filename: "10th-EnglishComm-SQP.pdf",
        url: "/questions/10th/10th-EnglishComm-SQP.pdf",
        size: "259 KB",
        examType: "Sample Question Paper",
        pattern: "Communicative Grammar & Composition Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Grammar reference paper testing active-passive voice, reported speech, and vocabulary.",
      },
    ],
    relatedPaperIds: [
      "p12-class-7-hindi",
      "p19-class-7-all-subjects",
      "p20-class-6-english",
      "p11-class-9-english",
    ],
  },
  {
    id: "p22-class-8-hindi",
    slug: ["class-8", "hindi"],
    fullPath: "/question-papers/class-8/hindi",
    title: "8th Class Hindi Question Paper 2018 (SA1 & SA2 Model Papers)",
    description:
      "Download SA1 Hindi question paper 2018, 8th class Hindi question paper 2018 SA2, and 8th question paper 2nd term with solutions and grammar blueprints.",
    class: "8",
    subject: "Hindi",
    board: "State Board / CBSE",
    years: ["2018", "2019"],
    examTypes: ["SA1", "SA2", "Term 2"],
    language: "Hindi",
    primaryKeyword: "sa1 hindi question paper 2018",
    secondaryKeywords: [
      "8th class hindi question paper 2018 sa2",
      "8th question paper 2019 2nd term",
      "8th class hindi sa1 question paper",
    ],
    keywords: [
      "sa1 hindi question paper 2018",
      "8th class hindi question paper 2018 sa2",
      "8th question paper 2019 2nd term",
      "8th class hindi sa1 question paper",
    ],
    totalCombinedVolume: 421000,
    difficulty: 26,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 8 Hindi Comprehension & Unseen Poem (अपठित काव्यांश) Paper",
        filename: "Hindi_Unseen_Poem_Kavayansh.pdf",
        url: "/questions/Hindi_Unseen_Poem_Kavayansh.pdf",
        size: "440 KB",
        examType: "Annual / SA-1 Examination",
        pattern: "Hindi Literature & Vyakaran (व्याकरण)",
        marks: 80,
        time: "3 Hours",
        description:
          "Complete Hindi question paper containing unseen poetry, prose comprehension, Sandhi, Samas, and Muhavare.",
      },
      {
        title: "Hindi Course A Model Question Paper",
        filename: "10th-Hindi-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-A-Model-Paper.pdf",
        size: "79 KB",
        examType: "Model Question Paper",
        pattern: "Hindi Core Examination Pattern (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Standard Hindi exam paper featuring objective questions and structured descriptive answers.",
      },
    ],
    relatedPaperIds: [
      "p3-class-8-biology",
      "p4-class-8-maths",
      "p10-class-8-social",
      "p23-class-8-physics",
      "p12-class-7-hindi",
    ],
  },
  {
    id: "p23-class-8-physics",
    slug: ["class-8", "physics"],
    fullPath: "/question-papers/class-8/physics",
    title: "8th Class Physics Question Paper (Annual & Second Term Papers)",
    description:
      "Download 8th class physics question paper and 8th standard second term exam model papers with key formula questions, numericals, and solutions.",
    class: "8",
    subject: "Physics",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["Annual", "Term 2", "SA2"],
    language: "English",
    primaryKeyword: "8th class physics question paper",
    secondaryKeywords: [
      "8th standard second term english question paper",
      "class 8 physics annual exam paper",
      "8th std physics model paper",
    ],
    keywords: [
      "8th class physics question paper",
      "8th standard second term english question paper",
      "class 8 physics annual exam paper",
      "8th std physics model paper",
    ],
    totalCombinedVolume: 200000,
    difficulty: 22,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 8 Science (Physics & Biology) Annual Examination Paper",
        filename: "class-8-science-biology-question-paper.pdf",
        url: "/questions/8th/class-8-science-biology-question-paper.pdf",
        size: "8.8 KB",
        examType: "Annual / Term 2 Examination",
        pattern: "Physics & Life Sciences Pattern (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Core science examination paper with questions on force, pressure, friction, sound, light, and electricity.",
      },
      {
        title: "Secondary Physical Science Sample Question Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "850 KB",
        examType: "Science Annual Exam",
        pattern: "Physics Numericals & Ray Optics Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Practice problem sets with numerical solutions and scientific circuit diagrams.",
      },
    ],
    relatedPaperIds: [
      "p3-class-8-biology",
      "p4-class-8-maths",
      "p10-class-8-social",
      "p22-class-8-hindi",
    ],
  },
  {
    id: "p24-gk-english",
    slug: ["gk", "english"],
    fullPath: "/gk/english",
    title: "GK Questions & Quiz (General Knowledge Questions and Answers)",
    description:
      "Practice top general knowledge (GK) questions with an interactive 10-question quiz. Covers Indian history, physical geography, and general science.",
    class: "Competitive",
    subject: "General Knowledge",
    board: "General",
    years: ["2024", "2025", "2026"],
    examTypes: ["Quiz", "Online Test"],
    language: "English",
    primaryKeyword: "gk questions",
    secondaryKeywords: [
      "general knowledge questions",
      "gk question answer",
      "online gk quiz for competitive exams",
    ],
    keywords: [
      "gk questions",
      "general knowledge questions",
      "gk question answer",
      "online gk quiz for competitive exams",
    ],
    totalCombinedVolume: 951000,
    difficulty: 38,
    content: null,
    relatedPaperIds: ["p25-gk-hindi", "p8-iit-genius", "p5-polytechnic-english"],
  },
  {
    id: "p25-gk-hindi",
    slug: ["gk", "hindi"],
    fullPath: "/gk/hindi",
    title: "GK Questions in Hindi (सामान्य ज्ञान प्रश्नोत्तरी एवं अभ्यास परीक्षा)",
    description:
      "सामान्य ज्ञान (GK) के महत्वपूर्ण वस्तुनिष्ठ प्रश्न और उत्तर। इतिहास, भूगोल, सामान्य विज्ञान के 10-प्रश्न अभ्यास क्विज से अपनी तैयारी जांचें।",
    class: "Competitive",
    subject: "सामान्य ज्ञान",
    board: "General",
    years: ["2024", "2025", "2026"],
    examTypes: ["क्विज", "अभ्यास परीक्षा"],
    language: "Hindi",
    primaryKeyword: "gk questions in hindi",
    secondaryKeywords: [
      "gk question answer in hindi",
      "samanya gyan prashn uttar",
      "hindi gk quiz online",
    ],
    keywords: [
      "gk questions in hindi",
      "gk question answer in hindi",
      "samanya gyan prashn uttar",
      "hindi gk quiz online",
    ],
    totalCombinedVolume: 135000,
    difficulty: 36,
    content: null,
    relatedPaperIds: ["p24-gk-english", "p1-unseen-poems-hindi", "p22-class-8-hindi"],
  },

  // =========================================================================
  // P45: /question-papers/class-10/science
  // Primary Keyword: "10th class ke science ke question" (381K vol)
  // =========================================================================
  {
    id: "p45-class-10-science",
    slug: ["class-10", "science"],
    title: "10th Class Science Question Paper (CBSE & State Board Important Questions)",
    description:
      "Download Class 10 Science question papers and chapter-wise important questions with solutions in Hindi & English. Practice Physics, Chemistry, and Biology model question papers.",
    class: "10",
    subject: "Science",
    board: "CBSE / State Board",
    years: ["2021", "2022", "2023", "2024"],
    examTypes: ["Annual Board Exam", "Pre-Board", "Term 1", "Term 2"],
    language: "Both",
    primaryKeyword: "10th class ke science ke question",
    secondaryKeywords: [
      "10 ka question",
      "class 10 science previous year question paper",
      "10th science model paper in hindi",
      "cbse class 10 science board paper",
    ],
    keywords: [
      "10th class ke science ke question",
      "10 ka question",
      "class 10 science previous year question paper",
      "10th science model paper in hindi",
      "cbse class 10 science board paper",
      "ncert class 10 science important questions with answers",
    ],
    totalCombinedVolume: 381000,
    difficulty: 20,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "CBSE Class 10 Science Sample Question Paper 2026-27 (Code 086)",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 086 (80 Marks - 39 Questions)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Science sample question paper (Code 086) with 39 questions across Sections A to E covering Biology, Chemistry, and Physics with MCQs, Assertion-Reason, Short Answer, Long Answer, and Case-Based questions.",
      },
      {
        title: "Class 10 Science Term-1 Question Paper 2026-27 (CBSE 086)",
        filename: "Class_10_Science_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Science_Question_Paper_QuestionBodh.pdf",
        size: "14.1 KB",
        examType: "Term-1 Examination (2026-2027)",
        pattern: "CBSE & State Board (80 Marks - Biology, Chemistry, Physics)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Science question paper (Subject Code 086). Includes 39 questions across Section A (Biology), Section B (Chemistry), and Section C (Physics).",
      },
      {
        title: "Class 10 Science Half Yearly Examination Question Paper",
        filename: "half yearly exam science class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20science%20class%2010.pdf",
        size: "5.3 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - Science)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Science Half Yearly examination question paper covering Physics (Light, Electricity), Chemistry (Chemical Reactions, Acids Bases Salts, Metals), and Biology (Life Processes, Control and Coordination).",
      },
    ],
    relatedPaperIds: [
      "p46-class-10-sa1",
      "p56-class-10-maths",
      "p60-class-10-social",
      "p57-class-10-hindi",
      "p9-class-6-science",
      "p3-class-8-biology",
      "p4-class-8-maths",
    ],
  },

  // =========================================================================
  // P46: /question-papers/class-10/sa1-papers
  // Primary Keyword: "10th class sa1 question paper 2017" (90K vol)
  // =========================================================================
  {
    id: "p46-class-10-sa1",
    slug: ["class-10", "sa1-papers"],
    title: "10th Class SA1 Question Paper (Summative Assessment 1 Model Papers)",
    description:
      "Download Class 10 SA1 previous year question papers in PDF. Access Mathematics, Science, Social Studies, English, and Hindi Summative Assessment 1 test papers with answer keys.",
    class: "10",
    subject: "All Subjects (SA1)",
    board: "State Board / CBSE",
    years: ["2017", "2018", "2019", "2023"],
    examTypes: ["Summative Assessment 1 (SA1)", "Mid-Term", "Half Yearly"],
    language: "English & Hindi",
    primaryKeyword: "10th class sa1 question paper 2017",
    secondaryKeywords: [
      "10th class sa1 maths question paper",
      "class 10 sa1 question paper with answers",
      "10th class sa1 science question paper",
      "sa1 question paper 10th standard",
    ],
    keywords: [
      "10th class sa1 question paper 2017",
      "10th class sa1 maths question paper",
      "class 10 sa1 question paper with answers",
      "10th class sa1 science question paper",
      "sa1 question paper 10th standard",
      "10th class sa1 telugu question paper",
    ],
    totalCombinedVolume: 90000,
    difficulty: 18,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "CBSE Class 10 Science Sample Question Paper 2026-27 (Code 086)",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 086 (80 Marks - 39 Questions)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Science sample question paper with 39 questions across Sections A to E (Biology, Chemistry, and Physics).",
      },
      {
        title: "CBSE Class 10 Mathematics Standard Sample Question Paper 2026-27 (Code 041)",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 041 (80 Marks - Standard Pattern)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Mathematics Standard sample paper with 38 questions across Sections A through E.",
      },
      {
        title: "CBSE Class 10 Mathematics Basic Sample Question Paper 2026-27 (Code 241)",
        filename: "10th-MathsBasic-SQP.pdf",
        url: "/questions/10th/10th-MathsBasic-SQP.pdf",
        size: "1.1 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 241 (80 Marks - Basic Pattern)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Mathematics Basic sample question paper for foundational algebraic and numerical problem sets.",
      },
      {
        title: "CBSE Class 10 Social Science Sample Question Paper 2026-27 (Code 087)",
        filename: "10th-SocialScience-SQP.pdf",
        url: "/questions/10th/10th-SocialScience-SQP.pdf",
        size: "410 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 087 (80 Marks - 37 Questions)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Social Science sample paper covering History, Geography, Political Science, Economics, and Map Skill.",
      },
      {
        title: "CBSE Class 10 Hindi Course A Sample Question Paper 2026-27 (Code 002)",
        filename: "10th-HindiCourseA-SQP.pdf",
        url: "/questions/10th/10th-HindiCourseA-SQP.pdf",
        size: "460 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 002 (80 Marks - Course A)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Hindi Course-A sample paper covering reading comprehension, grammar, literature, and creative writing.",
      },
      {
        title: "CBSE Class 10 Hindi Course B Sample Question Paper 2026-27 (Code 085)",
        filename: "10th-HindiCourseB-SQP.pdf",
        url: "/questions/10th/10th-HindiCourseB-SQP.pdf",
        size: "564 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 085 (80 Marks - Course B)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Hindi Course-B sample paper covering unseen passages, practical grammar, literature, and composition.",
      },
      {
        title: "Class 10 Mathematics Term-1 / SA1 Question Paper 2026-27",
        filename: "Class_10_Mathematics_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Mathematics_Question_Paper_QuestionBodh.pdf",
        size: "13.2 KB",
        examType: "Term-I / SA1 Examination",
        pattern: "CBSE & State Board (80 Marks - 5 Sections)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Mathematics Term-1 examination paper with 38 questions across Sections A to E, including MCQs, Short Answers, Long Answers, and Case-Based questions.",
      },
      {
        title: "Class 10 Science Term-1 / SA1 Question Paper 2026-27",
        filename: "Class_10_Science_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Science_Question_Paper_QuestionBodh.pdf",
        size: "14.1 KB",
        examType: "Term-I / SA1 Examination",
        pattern: "CBSE Code 086 (80 Marks - Bio, Chem, Phys)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Science Term-1 examination paper with 39 questions across Biology, Chemistry, and Physics.",
      },
      {
        title: "Class 10 Telugu Summative Assessment I (SA-1) Question Paper",
        filename: "Class_10_Telugu_SA_I_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Telugu_SA_I_Question_Paper_QuestionBodh.pdf",
        size: "64 KB",
        examType: "Summative Assessment I (SA-1)",
        pattern: "AP & TS SSC Board Pattern (100 Marks)",
        marks: 100,
        time: "3 Hours 15 Minutes",
        description:
          "Official Class 10 Telugu First Language SA-1 question paper with Part-A (Literature & Reading Comprehension) and Part-B (Objective & Grammar).",
      },
      {
        title: "Class 10 Hindi Course A Model Question Paper (हिंदी पाठ्यक्रम 'अ')",
        filename: "10th-Hindi-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-A-Model-Paper.pdf",
        size: "79 KB",
        examType: "Term-1 / Model Assessment",
        pattern: "CBSE & State Board Course A (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Hindi Course A model question paper with unseen comprehension (अपठित गद्यांश व काव्यांश), grammar, and literature.",
      },
      {
        title: "Class 10 Hindi Course B Model Question Paper (हिंदी पाठ्यक्रम 'ब')",
        filename: "10th-Hindi-B-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-B-Model-Paper.pdf",
        size: "101 KB",
        examType: "Term-1 / Model Assessment",
        pattern: "CBSE & State Board Course B (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Hindi Course B model question paper with reading comprehension, practical grammar, textbook questions, and composition.",
      },
      {
        title: "Class 10 Sanskrit Core (केन्द्रिकम्) Model Question Paper",
        filename: "10th-Sanskrit-Hindi-Core-Model-Paper.pdf",
        url: "/questions/10th/10th-Sanskrit-Hindi-Core-Model-Paper.pdf",
        size: "93 KB",
        examType: "Term-1 / Model Assessment",
        pattern: "CBSE Sanskrit Core Pattern (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Sanskrit Core (संस्कृतम् केन्द्रिकम्) model paper covering अपठित-अवबोधनम्, रचनात्मक-कार्यम्, अनुप्रयुक्त-व्याकरणम्, and पठित-अवबोधनम्.",
      },
      {
        title: "Class 10 Urdu Course A Model Question Paper (اردو کورس 'اے')",
        filename: "10th-Urdu-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Urdu-A-Model-Paper.pdf",
        size: "559 KB",
        examType: "Term-1 / Model Assessment",
        pattern: "CBSE Urdu Course A Pattern (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Urdu Course A model question paper covering unseen comprehension passages, writing skills, grammar, and textbook literature.",
      },
      {
        title: "CBSE Class 10 English Language and Literature Sample Question Paper 2026-27 (Code 184)",
        filename: "10th-EnglishL-SQP.pdf",
        url: "/questions/10th/10th-EnglishL-SQP.pdf",
        size: "358 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 184 (80 Marks - Reading, Writing, Literature)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 English Language and Literature sample question paper covering Section A (Reading Skills), Section B (Grammar & Creative Writing Skills), and Section C (Literature).",
      },
      {
        title: "CBSE Class 10 English Communicative Sample Question Paper 2026-27 (Code 101)",
        filename: "10th-EnglishComm-SQP.pdf",
        url: "/questions/10th/10th-EnglishComm-SQP.pdf",
        size: "254 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 101 (80 Marks - Communicative)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 English Communicative sample question paper with comprehensive reading, writing, and grammar exercises.",
      },
      {
        title: "CBSE Class 10 Urdu Course A Sample Question Paper 2026-27 (Code 003)",
        filename: "10th-UrduA-SQP.pdf",
        url: "/questions/10th/10th-UrduA-SQP.pdf",
        size: "3.5 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 003 (80 Marks - Urdu Course A)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Urdu Course A (اردو کورس 'اے') sample question paper featuring comprehension passages, poetry, grammar, and prose literature.",
      },
      {
        title: "CBSE Class 10 Urdu Course B Sample Question Paper 2026-27 (Code 303)",
        filename: "10th-UrduB-SQP.pdf",
        url: "/questions/10th/10th-UrduB-SQP.pdf",
        size: "5.0 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 303 (80 Marks - Urdu Course B)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Urdu Course B (اردو کورس 'بی') sample question paper covering reading comprehension, essay writing, grammar, and textbook literature.",
      },
      {
        title: "Class 10 Mathematics Half Yearly Examination Question Paper",
        filename: "half yearly exam maths class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20maths%20class%2010.pdf",
        size: "3.4 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Mathematics Half Yearly examination question paper covering Real Numbers, Polynomials, Linear Equations, Quadratic Equations, Triangles, and Trigonometry.",
      },
      {
        title: "Class 10 Science Half Yearly Examination Question Paper",
        filename: "half yearly exam science class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20science%20class%2010.pdf",
        size: "5.3 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Science Half Yearly examination question paper covering Physics, Chemistry, and Biology.",
      },
      {
        title: "Class 10 English Half Yearly Examination Question Paper",
        filename: "half yearly exam english class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20english%20class%2010.pdf",
        size: "4.0 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 English Half Yearly examination question paper covering Reading, Writing, Grammar, and Literature.",
      },
      {
        title: "Class 10 Hindi Half Yearly Examination Question Paper",
        filename: "half yearly exam hindi class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20hindi%20class%2010.pdf",
        size: "3.4 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Hindi Half Yearly examination question paper covering अपठित बोध, व्यावहारिक व्याकरण, पाठ्यपुस्तक प्रश्न, एवं रचनात्मक लेखन।",
      },
      {
        title: "Class 10 Social Studies (SST) Half Yearly Examination Question Paper",
        filename: "half yearly exam social studies class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20social%20studies%20class%2010.pdf",
        size: "3.5 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Social Studies (SST) Half Yearly examination question paper covering History, Geography, Political Science, and Economics.",
      },
      {
        title: "Class 10 Artificial Intelligence (AI 417) Half Yearly Examination Question Paper",
        filename: "half yearly exam artificial intelligence class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20artificial%20intelligence%20class%2010.pdf",
        size: "2.1 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE Skill Subject Code 417 (50 Marks)",
        marks: 50,
        time: "2 Hours",
        description:
          "Official Class 10 Artificial Intelligence (AI) Half Yearly examination question paper covering Employability Skills and AI Project Cycle, Python, and Computer Vision.",
      },
    ],
    relatedPaperIds: [
      "p45-class-10-science",
      "p56-class-10-maths",
      "p60-class-10-social",
      "p61-class-10-english",
      "p65-class-10-ai",
      "p57-class-10-hindi",
      "p58-class-10-sanskrit",
      "p59-class-10-urdu",
      "p6-class-10-telugu",
      "p4-class-8-maths",
      "p3-class-8-biology",
    ],
  },

  // =========================================================================
  // P47: /question-papers/hs-papers
  // Primary Keyword: "2019 bengali question hs" (1.07M vol)
  // =========================================================================
  {
    id: "p47-hs-papers",
    slug: ["hs-papers"],
    title: "Higher Secondary (HS) Question Paper (WBCHSE Class 12 Previous Year Papers)",
    description:
      "Download West Bengal Higher Secondary (HS Class 12) question papers in PDF. Access WBCHSE Bengali, Mathematics, Geography Practical, and Physics past papers with answer solutions.",
    class: "12 (HS)",
    subject: "Bengali, Mathematics, Geography, Physics",
    board: "West Bengal Council of Higher Secondary Education (WBCHSE)",
    years: ["2019", "2020", "2022", "2023"],
    examTypes: ["Higher Secondary (HS) Annual Exam", "HS Practical Exam"],
    language: "Bengali & English",
    primaryKeyword: "2019 bengali question hs",
    secondaryKeywords: [
      "2019 hs math question",
      "hs geography practical question paper 2019",
      "hs geography practical question paper 2020",
      "wbchse class 12 previous year question paper",
    ],
    keywords: [
      "2019 bengali question hs",
      "2019 hs math question",
      "hs geography practical question paper 2019",
      "hs geography practical question paper 2020",
      "wbchse class 12 previous year question paper",
      "wbchse hs bengali question paper pdf",
      "hs examination question papers with answers",
    ],
    totalCombinedVolume: 1070000,
    difficulty: 24,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "West Bengal Board Higher Secondary & Secondary Bengali Model Paper",
        filename: "Class_IX_Bengali_Model_Question_Paper_QuestionBodh.pdf",
        url: "/questions/9th/Class_IX_Bengali_Model_Question_Paper_QuestionBodh.pdf",
        size: "40.7 KB",
        examType: "WBBSE / WBCHSE Bengali Examination",
        pattern: "West Bengal Council Bengali Literature & Grammar Pattern (90 Marks)",
        marks: 90,
        time: "3 Hours 15 Minutes",
        description:
          "Official West Bengal board pattern Bengali question paper featuring prose, poetry, and advanced Bengali grammar.",
      },
      {
        title: "Higher Secondary & Secondary Mathematics Practice Paper",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "Board Pattern Examination",
        pattern: "Higher Secondary Foundation Mathematics (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Comprehensive mathematics practice question paper covering algebra, trigonometry, coordinate geometry, and calculus foundations.",
      },
      {
        title: "Higher Secondary Physical Science Practice Question Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "850 KB",
        examType: "Board Pattern Examination",
        pattern: "Physics & Chemistry Core Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Science question paper with mechanics numericals, optics, electricity, and chemical equations.",
      },
    ],
    relatedPaperIds: [
      "p2-class-9-bengali",
      "p13-class-8-bengali",
      "p18-class-7-bengali",
      "p4-class-8-maths",
    ],
  },

  // =========================================================================
  // P52: /question-papers/class-9/social
  // Primary Keyword: "sst question paper class 9 half yearly" (246K vol)
  // =========================================================================
  {
    id: "p52-class-9-social",
    slug: ["class-9", "social"],
    title: "Class 9 Social Science Question Paper (SST Half Yearly & Annual)",
    description:
      "Download Class 9 Social Science (SST) question papers for half yearly and annual examinations. Access CBSE and State Board History, Geography, Civics, and Economics test papers.",
    class: "9",
    subject: "Social Science (SST)",
    board: "CBSE / State Board",
    years: ["2021", "2022", "2023", "2024"],
    examTypes: ["Half Yearly", "Annual Board Exam", "Periodic Test"],
    language: "English & Hindi",
    primaryKeyword: "sst question paper class 9 half yearly",
    secondaryKeywords: [
      "class 9 social science question paper",
      "9th class sst sample paper with solutions",
      "cbse class 9 social science half yearly question paper",
      "class 9 sst model test paper",
    ],
    keywords: [
      "sst question paper class 9 half yearly",
      "class 9 social science question paper",
      "9th class sst sample paper with solutions",
      "cbse class 9 social science half yearly question paper",
      "class 9 sst model test paper",
      "ncert class 9 social science previous papers",
    ],
    totalCombinedVolume: 246000,
    difficulty: 19,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 Social Science (SST) Half Yearly Examination Question Paper",
        filename: "half yearly exam social science class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20social%20science%20class%209.pdf",
        size: "3.1 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - History, Geography, Civics, Economics)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 Social Science (SST) Half Yearly examination question paper covering History (French Revolution, Socialism in Europe), Geography (India Size and Location, Physical Features), Civics (What is Democracy, Constitutional Design), and Economics (Story of Village Palampur, People as Resource).",
      },
    ],
    relatedPaperIds: [
      "p18-class-9-maths",
      "p64-class-9-half-yearly",
      "p62-class-9-it",
      "p11-class-9-english",
      "p60-class-10-social",
    ],
  },

  // =========================================================================
  // P54: /question-papers/degree-1st-year-maths
  // Primary Keyword: "degree 1st year 1st sem maths important questions" (336K vol)
  // =========================================================================
  {
    id: "p54-degree-1st-year-maths",
    slug: ["degree-1st-year-maths"],
    title: "Degree 1st Year Maths & Chemistry Important Questions (Semester 1)",
    description:
      "Download Degree 1st Year 1st Sem Mathematics important questions and B.Sc 1st Year Chemistry important questions in Hindi & English with step-by-step solved answers under CBCS.",
    class: "Degree / B.Sc 1st Year",
    subject: "Mathematics & Chemistry",
    board: "UGC / University Semester System (CBCS)",
    years: ["2021", "2022", "2023", "2024"],
    examTypes: ["Semester 1 (Odd Sem)", "Mid-Sem Test", "University Degree Exam"],
    language: "English & Hindi",
    primaryKeyword: "degree 1st year 1st sem maths important questions",
    secondaryKeywords: [
      "bsc 1st year chemistry important questions in hindi",
      "degree 1st sem maths model question papers",
      "bsc 1st sem differential calculus important questions",
      "degree first year semester 1 mathematics syllabus",
    ],
    keywords: [
      "degree 1st year 1st sem maths important questions",
      "bsc 1st year chemistry important questions in hindi",
      "degree 1st sem maths model question papers",
      "bsc 1st sem differential calculus important questions",
      "degree first year semester 1 mathematics syllabus",
      "degree 1st sem question paper download pdf",
    ],
    totalCombinedVolume: 336000,
    difficulty: 23,
    content: null,
    relatedPaperIds: [
      "p5-polytechnic-english",
      "p4-class-8-maths",
      "p45-class-10-science",
      "p8-iit-genius",
    ],
  },

  // =========================================================================
  // P55: /question-papers/visharad-madhyama
  // Primary Keyword: "visharad poorvardh model question papers 2019" (1.61M vol)
  // =========================================================================
  {
    id: "p55-visharad-madhyama",
    slug: ["visharad-madhyama"],
    title: "Visharad Poorvardh & Madhyama Question Papers (DBHPS Hindi Exams)",
    description:
      "Download DBHPS Visharad Poorvardh, Madhyama, and Prathmic question papers in PDF. Access Dakshina Bharat Hindi Prachar Sabha examination papers with answer keys and syllabus.",
    class: "DBHPS Hindi Examinations",
    subject: "Hindi Literature & Sahitya",
    board: "Dakshina Bharat Hindi Prachar Sabha (DBHPS)",
    years: ["2018", "2019", "2022", "2023"],
    examTypes: ["February Examination", "August Examination"],
    language: "Hindi",
    primaryKeyword: "visharad poorvardh model question papers 2019",
    secondaryKeywords: [
      "visharad poorvardh model question papers 2018",
      "madhyama new syllabus question paper",
      "madhyama question paper 2019",
      "prathmic new syllabus question paper",
    ],
    keywords: [
      "visharad poorvardh model question papers 2019",
      "visharad poorvardh model question papers 2018",
      "madhyama new syllabus question paper",
      "madhyama question paper 2019",
      "prathmic new syllabus question paper",
      "dbhps visharad question paper download",
      "dakshina bharat hindi prachar sabha model paper",
    ],
    totalCombinedVolume: 1610000,
    difficulty: 19,
    content: null,
    relatedPaperIds: [
      "p1-unseen-poems-hindi",
      "p12-class-7-hindi",
      "p22-class-8-hindi",
      "p14-class-8-sanskrit",
    ],
  },

  // =========================================================================
  // P56: /question-papers/class-10/maths
  // =========================================================================
  {
    id: "p56-class-10-maths",
    slug: ["class-10", "maths"],
    title: "10th Class Maths Question Paper (CBSE & State Board Important Questions)",
    description:
      "Download Class 10 Mathematics question papers and model test papers with solutions in PDF. Practice Algebra, Geometry, Trigonometry, and Statistics questions.",
    class: "10",
    subject: "Maths",
    board: "CBSE / State Board",
    years: ["2024", "2026", "2027"],
    examTypes: ["Term 1", "Summative Assessment", "Annual Board Exam"],
    language: "English",
    primaryKeyword: "10th class maths question paper",
    secondaryKeywords: [
      "class 10 maths question paper",
      "10th standard maths question paper",
      "cbse class 10 maths model paper",
      "class 10 maths term 1 question paper",
    ],
    keywords: [
      "10th class maths question paper",
      "class 10 maths question paper",
      "10th standard maths question paper",
      "cbse class 10 maths model paper",
      "class 10 maths term 1 question paper",
    ],
    totalCombinedVolume: 240000,
    difficulty: 22,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "CBSE Class 10 Mathematics Standard Sample Question Paper 2026-27 (Code 041)",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 041 (80 Marks - Standard Pattern)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Mathematics Standard sample paper with 38 questions across Sections A through E. Covers higher-order thinking, geometric proofs, trigonometric applications, and case-based quantitative assessment.",
      },
      {
        title: "CBSE Class 10 Mathematics Basic Sample Question Paper 2026-27 (Code 241)",
        filename: "10th-MathsBasic-SQP.pdf",
        url: "/questions/10th/10th-MathsBasic-SQP.pdf",
        size: "1.1 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 241 (80 Marks - Basic Pattern)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Mathematics Basic sample question paper designed for standard formula application, direct algebraic methods, and core foundational problem sets.",
      },
      {
        title: "Class 10 Mathematics Term-1 Question Paper 2026-27 (80 Marks)",
        filename: "Class_10_Mathematics_Question_Paper_QuestionBodh.pdf",
        url: "/questions/10th/Class_10_Mathematics_Question_Paper_QuestionBodh.pdf",
        size: "13.2 KB",
        examType: "Term-1 Examination (2026-2027)",
        pattern: "CBSE & State Board (80 Marks - Sections A to E)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Mathematics Term-1 question paper with 38 questions covering Real Numbers, Polynomials, Linear Equations, Quadratic Equations, Triangles, Coordinate Geometry, Trigonometry, and Statistics.",
      },
      {
        title: "Class 10 Mathematics Half Yearly Examination Question Paper",
        filename: "half yearly exam maths class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20maths%20class%2010.pdf",
        size: "3.4 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Mathematics Half Yearly examination question paper covering Real Numbers, Polynomials, Pair of Linear Equations, Quadratic Equations, Arithmetic Progressions, Triangles, and Coordinate Geometry.",
      },
    ],
    relatedPaperIds: [
      "p45-class-10-science",
      "p60-class-10-social",
      "p46-class-10-sa1",
      "p57-class-10-hindi",
      "p58-class-10-sanskrit",
      "p59-class-10-urdu",
      "p4-class-8-maths",
      "p18-class-9-maths",
    ],
  },

  // =========================================================================
  // P57: /question-papers/class-10/hindi
  // Primary Keyword: "10th class hindi question paper" (280K vol)
  // =========================================================================
  {
    id: "p57-class-10-hindi",
    slug: ["class-10", "hindi"],
    fullPath: "/question-papers/class-10/hindi",
    title: "10th Class Hindi Question Paper & Model Papers (Course A & Course B)",
    description:
      "Download Class 10 Hindi model question papers in PDF for Course A and Course B. Access official board practice papers with grammar, reading comprehension passages, literature questions, and solutions.",
    class: "10",
    subject: "Hindi",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Annual Board Exam", "Pre-Board", "Model Paper", "Term Assessment"],
    language: "Hindi",
    primaryKeyword: "10th class hindi question paper",
    secondaryKeywords: [
      "class 10 hindi model paper",
      "10th hindi course a question paper",
      "class 10 hindi course b question paper",
      "cbse class 10 hindi sample paper",
    ],
    keywords: [
      "10th class hindi question paper",
      "class 10 hindi model paper",
      "10th hindi course a question paper",
      "class 10 hindi course b question paper",
      "cbse class 10 hindi sample paper",
      "class 10 hindi previous year question paper",
      "10th hindi question paper 2026",
    ],
    totalCombinedVolume: 280000,
    difficulty: 16,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "CBSE Class 10 Hindi Course A Sample Question Paper 2026-27 (Code 002)",
        filename: "10th-HindiCourseA-SQP.pdf",
        url: "/questions/10th/10th-HindiCourseA-SQP.pdf",
        size: "460 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 002 (80 Marks - Course A)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Hindi Course-A sample paper covering खंड 'अ' (वस्तुपरक प्रश्न: अपठित गद्यांश, व्यावहारिक व्याकरण) एवं खंड 'ब' (वर्णनात्मक प्रश्न: पाठ्यपुस्तक क्षितिज भाग-2, कृतिका भाग-2, रचनात्मक लेखन).",
      },
      {
        title: "CBSE Class 10 Hindi Course B Sample Question Paper 2026-27 (Code 085)",
        filename: "10th-HindiCourseB-SQP.pdf",
        url: "/questions/10th/10th-HindiCourseB-SQP.pdf",
        size: "564 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 085 (80 Marks - Course B)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Hindi Course-B sample paper covering खंड 'अ' (अपठित बोध, व्यावहारिक व्याकरण - पदबंध, रचना के आधार पर वाक्य रूपांतरण, समास, मुहावरे) एवं खंड 'ब' (स्पर्श भाग-2, संचयन भाग-2, पत्र/विज्ञापन/सूचना लेखन).",
      },
      {
        title: "Class 10 Hindi Course A Model Question Paper (हिंदी पाठ्यक्रम 'अ')",
        filename: "10th-Hindi-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-A-Model-Paper.pdf",
        size: "79 KB",
        examType: "Model Paper / Pre-Board Examination",
        pattern: "CBSE & State Board Course A Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Hindi Course-A model question paper featuring reading comprehension (अपठित गद्यांश व काव्यांश), practical Hindi grammar (व्यावहारिक व्याकरण - रचना के आधार पर वाक्य भेद, वाच्य, पद परिचय, रस/अलंकार), textbook literature (क्षितिज व कृतिका), and creative writing (अनुच्छेद, पत्र, ई-मेल/संदेश लेखन).",
      },
      {
        title: "Class 10 Hindi Course B Model Question Paper (हिंदी पाठ्यक्रम 'ब')",
        filename: "10th-Hindi-B-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-B-Model-Paper.pdf",
        size: "101 KB",
        examType: "Model Paper / Pre-Board Examination",
        pattern: "CBSE & State Board Course B Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Hindi Course-B model question paper with comprehensive sections covering unseen comprehension (अपठित गद्यांश), grammar (पदबंध, वाक्य रूपांतरण, समास, मुहावरे), literature (स्पर्श व संचयन), and formal composition (अनुच्छेद, पत्र लेखन, सूचना लेखन, विज्ञापन लेखन).",
      },
      {
        title: "Class 10 Hindi Half Yearly Examination Question Paper",
        filename: "half yearly exam hindi class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20hindi%20class%2010.pdf",
        size: "3.4 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Hindi Half Yearly examination paper covering अपठित गद्यांश व काव्यांश, व्यावहारिक व्याकरण, पाठ्यपुस्तक गद्य एवं पद्य खंड, तथा रचनात्मक लेखन।",
      },
    ],
    relatedPaperIds: [
      "p45-class-10-science",
      "p56-class-10-maths",
      "p60-class-10-social",
      "p58-class-10-sanskrit",
      "p59-class-10-urdu",
      "p46-class-10-sa1",
      "p1-unseen-poems-hindi",
      "p22-class-8-hindi",
    ],
  },

  // =========================================================================
  // P58: /question-papers/class-10/sanskrit
  // Primary Keyword: "10th class sanskrit question paper" (165K vol)
  // =========================================================================
  {
    id: "p58-class-10-sanskrit",
    slug: ["class-10", "sanskrit"],
    fullPath: "/question-papers/class-10/sanskrit",
    title: "10th Class Sanskrit Model Question Paper (Sanskrit Core / केन्द्रिकम्)",
    description:
      "Download Class 10 Sanskrit model question paper in PDF (आदर्श-प्रश्नपत्रम् संस्कृतम् केन्द्रिकम्). Access solved sample paper covering unseen passage, letter writing, चित्रवर्णन, grammar, and textbook literature.",
    class: "10",
    subject: "Sanskrit",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Annual Board Exam", "Pre-Board", "Model Paper"],
    language: "Sanskrit & Hindi",
    primaryKeyword: "10th class sanskrit question paper",
    secondaryKeywords: [
      "class 10 sanskrit model paper",
      "sanskrit kendrikam class 10 paper",
      "cbse class 10 sanskrit sample paper",
      "10th sanskrit board paper",
    ],
    keywords: [
      "10th class sanskrit question paper",
      "class 10 sanskrit model paper",
      "sanskrit kendrikam class 10 paper",
      "cbse class 10 sanskrit sample paper",
      "10th sanskrit board paper",
      "class 10 sanskrit previous year paper",
    ],
    totalCombinedVolume: 165000,
    difficulty: 15,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 10 Sanskrit Core (केन्द्रिकम्) Model Question Paper",
        filename: "10th-Sanskrit-Hindi-Core-Model-Paper.pdf",
        url: "/questions/10th/10th-Sanskrit-Hindi-Core-Model-Paper.pdf",
        size: "93 KB",
        examType: "Model Paper / Pre-Board Examination",
        pattern: "CBSE & State Board Sanskrit Core Pattern (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Sanskrit Core (संस्कृतम् केन्द्रिकम्) model paper (आदर्श-प्रश्नपत्रम्). Covers Khand-Ka (अपठित-अवबोधनम्), Khand-Kha (रचनात्मक-कार्यम्: पत्रलेखनम्, चित्रवर्णनम्, संस्कृतानुवादः), Khand-Ga (अनुप्रयुक्त-व्याकरणम्: सन्धि, समास, प्रत्यय, अव्यय, समय-लेखन), and Khand-Gha (पठित-अवबोधनम् - शेमुषी).",
      },
    ],
    relatedPaperIds: [
      "p57-class-10-hindi",
      "p45-class-10-science",
      "p56-class-10-maths",
      "p60-class-10-social",
      "p46-class-10-sa1",
      "p1-unseen-poems-hindi",
    ],
  },

  // =========================================================================
  // P59: /question-papers/class-10/urdu
  // Primary Keyword: "10th class urdu question paper" (125K vol)
  // =========================================================================
  {
    id: "p59-class-10-urdu",
    slug: ["class-10", "urdu"],
    fullPath: "/question-papers/class-10/urdu",
    title: "10th Class Urdu Question Paper (Urdu Course A Model Paper)",
    description:
      "Download Class 10 Urdu Course A model question paper in PDF with complete marking pattern. Practice reading comprehension passages, grammar, poetry appreciation, and essay writing.",
    class: "10",
    subject: "Urdu",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Annual Board Exam", "Pre-Board", "Model Paper"],
    language: "Urdu",
    primaryKeyword: "10th class urdu question paper",
    secondaryKeywords: [
      "class 10 urdu model paper",
      "urdu course a class 10 paper",
      "cbse class 10 urdu question paper",
      "10th urdu board paper pdf",
    ],
    keywords: [
      "10th class urdu question paper",
      "class 10 urdu model paper",
      "urdu course a class 10 paper",
      "cbse class 10 urdu question paper",
      "10th urdu board paper pdf",
      "class 10 urdu previous year paper",
    ],
    totalCombinedVolume: 125000,
    difficulty: 14,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 10 Urdu Course A Model Question Paper (اردو کورس 'اے')",
        filename: "10th-Urdu-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Urdu-A-Model-Paper.pdf",
        size: "559 KB",
        examType: "Model Paper / Pre-Board Examination",
        pattern: "CBSE & State Board Urdu Course A (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Urdu Course A (اردو کورس 'اے') model question paper. Covers unseen reading passages (غیر درسی اقتباسات و اشعار), writing skills & applied grammar (خطوط نویسی، مضمون، قواعد), and textbook literature questions (درسی کتاب - جان پہچان).",
      },
      {
        title: "CBSE Class 10 Urdu Course A Sample Question Paper 2026-27 (Code 003)",
        filename: "10th-UrduA-SQP.pdf",
        url: "/questions/10th/10th-UrduA-SQP.pdf",
        size: "3.5 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 003 (80 Marks - Urdu Course A)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Urdu Course A (اردو کورس 'اے') sample question paper featuring comprehension passages, poetry, grammar, and prose literature.",
      },
      {
        title: "CBSE Class 10 Urdu Course B Sample Question Paper 2026-27 (Code 303)",
        filename: "10th-UrduB-SQP.pdf",
        url: "/questions/10th/10th-UrduB-SQP.pdf",
        size: "5.0 MB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 303 (80 Marks - Urdu Course B)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Urdu Course B (اردو کورس 'بی') sample question paper covering reading comprehension, essay writing, grammar, and textbook literature.",
      },
    ],
    relatedPaperIds: [
      "p57-class-10-hindi",
      "p45-class-10-science",
      "p56-class-10-maths",
      "p60-class-10-social",
      "p61-class-10-english",
      "p46-class-10-sa1",
      "p6-class-10-telugu",
    ],
  },

  // =========================================================================
  // P60: /question-papers/class-10/social
  // Primary Keyword: "10th class social science question paper" (310K vol)
  // =========================================================================
  {
    id: "p60-class-10-social",
    slug: ["class-10", "social"],
    fullPath: "/question-papers/class-10/social",
    title: "10th Class Social Science Question Paper & CBSE Sample Paper (SST)",
    description:
      "Download CBSE Class 10 Social Science (SST) sample question paper 2026-27 in PDF. Practice History, Geography, Political Science, Economics questions, and map skills with official marking scheme.",
    class: "10",
    subject: "Social Science (SST)",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Annual Board Exam", "Pre-Board", "Sample Question Paper (SQP)", "Mid-Term"],
    language: "English & Hindi",
    primaryKeyword: "10th class social science question paper",
    secondaryKeywords: [
      "class 10 sst question paper",
      "cbse class 10 social science sample paper 2026",
      "10th standard social science question paper",
      "class 10 social science board paper",
      "sst model paper class 10",
    ],
    keywords: [
      "10th class social science question paper",
      "class 10 sst question paper",
      "cbse class 10 social science sample paper 2026",
      "10th standard social science question paper",
      "class 10 social science board paper",
      "sst model paper class 10",
      "class 10 social science important questions with answers",
    ],
    totalCombinedVolume: 310000,
    difficulty: 19,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "CBSE Class 10 Social Science Sample Question Paper 2026-27 (Code 087)",
        filename: "10th-SocialScience-SQP.pdf",
        url: "/questions/10th/10th-SocialScience-SQP.pdf",
        size: "410 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 087 (80 Marks - 37 Questions)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 Social Science sample question paper (Subject Code 087) comprising 37 compulsory questions divided into 6 sections (Section A to F) covering History (India and the Contemporary World II), Geography (Contemporary India II), Political Science (Democratic Politics II), Economics (Understanding Economic Development), and Map Skills.",
      },
      {
        title: "Class 10 Social Studies (SST) Half Yearly Examination Question Paper",
        filename: "half yearly exam social studies class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20social%20studies%20class%2010.pdf",
        size: "3.5 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - History, Geography, Civics, Economics)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 Social Studies (SST) Half Yearly examination question paper covering History (Rise of Nationalism in Europe, Nationalism in India), Geography (Resources and Development, Forest & Wildlife, Water Resources), Political Science (Power Sharing, Federalism), and Economics (Development, Sectors of the Indian Economy).",
      },
    ],
    relatedPaperIds: [
      "p45-class-10-science",
      "p56-class-10-maths",
      "p61-class-10-english",
      "p57-class-10-hindi",
      "p46-class-10-sa1",
      "p52-class-9-social",
      "p10-class-8-social",
      "p17-class-6-social",
    ],
  },

  // =========================================================================
  // P61: /question-papers/class-10/english
  // Primary Keyword: "10th class english question paper" (285K vol)
  // =========================================================================
  {
    id: "p61-class-10-english",
    slug: ["class-10", "english"],
    fullPath: "/question-papers/class-10/english",
    title: "10th Class English Question Paper & CBSE Sample Papers (Language & Communicative)",
    description:
      "Download Class 10 English question paper and official CBSE sample papers with solutions. Access English Language & Literature (Code 184) and English Communicative (Code 101) PDFs.",
    class: "10",
    subject: "English",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Annual Board Exam", "Pre-Board", "Sample Question Paper (SQP)"],
    language: "English",
    primaryKeyword: "10th class english question paper",
    secondaryKeywords: [
      "cbse class 10 english sample paper",
      "class 10 english communicative question paper",
      "class 10 english language and literature question paper",
      "10th english board paper pdf",
    ],
    keywords: [
      "10th class english question paper",
      "cbse class 10 english sample paper",
      "class 10 english communicative question paper",
      "class 10 english language and literature question paper",
      "10th english board paper pdf",
      "class 10 english model question paper",
    ],
    totalCombinedVolume: 285000,
    difficulty: 16,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "CBSE Class 10 English Language and Literature Sample Question Paper 2026-27 (Code 184)",
        filename: "10th-EnglishL-SQP.pdf",
        url: "/questions/10th/10th-EnglishL-SQP.pdf",
        size: "358 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 184 (80 Marks - Reading, Writing, Literature)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 English Language and Literature sample question paper covering Section A (Reading Skills), Section B (Grammar & Creative Writing Skills), and Section C (Literature).",
      },
      {
        title: "CBSE Class 10 English Communicative Sample Question Paper 2026-27 (Code 101)",
        filename: "10th-EnglishComm-SQP.pdf",
        url: "/questions/10th/10th-EnglishComm-SQP.pdf",
        size: "254 KB",
        examType: "Official CBSE Sample Question Paper (SQP 2026-27)",
        pattern: "CBSE Subject Code 101 (80 Marks - Communicative)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official CBSE Class 10 English Communicative sample question paper with comprehensive reading, writing, and grammar exercises.",
      },
      {
        title: "Class 10 English Half Yearly Examination Question Paper",
        filename: "half yearly exam english class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20english%20class%2010.pdf",
        size: "4.0 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 10 English Half Yearly examination paper covering unseen reading comprehension, analytical paragraph writing, formal letters, integrated grammar, and First Flight & Footprints without Feet literature questions.",
      },
    ],
    relatedPaperIds: [
      "p46-class-10-sa1",
      "p56-class-10-maths",
      "p45-class-10-science",
      "p60-class-10-social",
      "p57-class-10-hindi",
      "p11-class-9-english",
    ],
  },

  // =========================================================================
  // P62: /question-papers/class-9/it
  // Primary Keyword: "class 9 it question paper half yearly" (185K vol)
  // =========================================================================
  {
    id: "p62-class-9-it",
    slug: ["class-9", "it"],
    fullPath: "/question-papers/class-9/it",
    title: "Class 9 Information Technology (IT 402) Question Paper (Half Yearly Exam)",
    description:
      "Download Class 9 Information Technology (IT Code 402) half yearly examination question paper in PDF. Access Employability Skills and Subject Specific Skills questions.",
    class: "9",
    subject: "Information Technology (IT)",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Half Yearly", "Mid-Term", "Periodic Test"],
    language: "English",
    primaryKeyword: "class 9 it question paper half yearly",
    secondaryKeywords: [
      "class 9 it 402 question paper",
      "class 9 information technology half yearly paper",
      "it question paper class 9 with solutions",
      "cbse class 9 it model paper",
    ],
    keywords: [
      "class 9 it question paper half yearly",
      "class 9 it 402 question paper",
      "class 9 information technology half yearly paper",
      "it question paper class 9 with solutions",
      "cbse class 9 it model paper",
    ],
    totalCombinedVolume: 185000,
    difficulty: 14,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 Information Technology (IT Code 402) Half Yearly Question Paper",
        filename: "half yearly exam IT class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20IT%20class%209.pdf",
        size: "1.6 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE Skill Subject Code 402 (50 Marks)",
        marks: 50,
        time: "2 Hours",
        description:
          "Official Class 9 Information Technology (IT) Half Yearly examination question paper covering Part A (Employability Skills: Communication, Self-Management, ICT Skills) and Part B (Subject Specific Skills: Digital Documentation, Electronic Spreadsheet).",
      },
    ],
    relatedPaperIds: [
      "p18-class-9-maths",
      "p11-class-9-english",
      "p52-class-9-social",
      "p63-class-9-value-education",
      "p64-class-9-half-yearly",
    ],
  },

  // =========================================================================
  // P63: /question-papers/class-9/value-education
  // Primary Keyword: "class 9 value education question paper" (92K vol)
  // =========================================================================
  {
    id: "p63-class-9-value-education",
    slug: ["class-9", "value-education"],
    fullPath: "/question-papers/class-9/value-education",
    title: "Class 9 Value Education Question Paper (Moral Science Half Yearly Exam)",
    description:
      "Download Class 9 Value Education and Moral Science half yearly question paper in PDF. Access ethical scenarios, moral reasoning, and personality development test questions.",
    class: "9",
    subject: "Value Education",
    board: "School / CBSE",
    years: ["2024", "2025", "2026"],
    examTypes: ["Half Yearly", "Terminal Assessment", "Mid-Term"],
    language: "English",
    primaryKeyword: "class 9 value education question paper",
    secondaryKeywords: [
      "class 9 moral science question paper",
      "value education half yearly question paper class 9",
      "class 9 value education question paper with answers",
      "moral science exam paper for class 9",
    ],
    keywords: [
      "class 9 value education question paper",
      "class 9 moral science question paper",
      "value education half yearly question paper class 9",
      "class 9 value education question paper with answers",
      "moral science exam paper for class 9",
    ],
    totalCombinedVolume: 92000,
    difficulty: 10,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 Value Education / Moral Science Half Yearly Examination Question Paper",
        filename: "half yearly exam value education class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20value%20education%20class%209.pdf",
        size: "616 KB",
        examType: "Half Yearly / Terminal Examination",
        pattern: "School Terminal Assessment (50 Marks)",
        marks: 50,
        time: "2 Hours",
        description:
          "Official Class 9 Value Education (Moral Science) examination paper featuring case scenarios, reflective moral questions, ethics, and character-building assessments.",
      },
    ],
    relatedPaperIds: [
      "p18-class-9-maths",
      "p62-class-9-it",
      "p11-class-9-english",
      "p52-class-9-social",
      "p64-class-9-half-yearly",
    ],
  },

  // =========================================================================
  // P64: /question-papers/class-9/half-yearly
  // Primary Keyword: "class 9 half yearly question paper" (310K vol)
  // =========================================================================
  {
    id: "p64-class-9-half-yearly",
    slug: ["class-9", "half-yearly"],
    fullPath: "/question-papers/class-9/half-yearly",
    title: "Class 9 Half Yearly Question Papers (Maths, IT, Value Education & SST)",
    description:
      "Download Class 9 Half Yearly examination question papers in PDF. Access Mathematics, Information Technology (IT 402), Value Education, and Social Science mid-term test papers with solutions.",
    class: "9",
    subject: "All Subjects (Half Yearly)",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Half Yearly", "Mid-Term", "Periodic Assessment"],
    language: "English",
    primaryKeyword: "class 9 half yearly question paper",
    secondaryKeywords: [
      "class 9 half yearly exam paper pdf",
      "9th class half yearly question paper 2024",
      "class 9 half yearly question paper with answers",
      "cbse class 9 mid term question paper",
    ],
    keywords: [
      "class 9 half yearly question paper",
      "class 9 half yearly exam paper pdf",
      "9th class half yearly question paper 2024",
      "class 9 half yearly question paper with answers",
      "cbse class 9 mid term question paper",
    ],
    totalCombinedVolume: 310000,
    difficulty: 17,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 Mathematics Half Yearly Examination Question Paper",
        filename: "half yearly exam maths class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20maths%20class%209.pdf",
        size: "2.2 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - 5 Sections)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 Mathematics Half Yearly examination question paper covering Number Systems, Polynomials, Coordinate Geometry, Lines and Angles, and Triangles.",
      },
      {
        title: "Class 9 Information Technology (IT Code 402) Half Yearly Question Paper",
        filename: "half yearly exam IT class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20IT%20class%209.pdf",
        size: "1.6 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE Skill Subject Code 402 (50 Marks)",
        marks: 50,
        time: "2 Hours",
        description:
          "Official Class 9 Information Technology (IT 402) Half Yearly paper covering Employability Skills and Subject Specific Skills.",
      },
      {
        title: "Class 9 Value Education / Moral Science Half Yearly Examination Question Paper",
        filename: "half yearly exam value education class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20value%20education%20class%209.pdf",
        size: "616 KB",
        examType: "Half Yearly / Terminal Examination",
        pattern: "School Terminal Assessment (50 Marks)",
        marks: 50,
        time: "2 Hours",
        description:
          "Official Class 9 Value Education examination paper featuring case scenarios, reflective moral questions, ethics, and character assessment.",
      },
      {
        title: "Class 9 Social Science (SST) Half Yearly Examination Question Paper",
        filename: "half yearly exam social science class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20social%20science%20class%209.pdf",
        size: "3.1 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - History, Geography, Civics, Economics)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 Social Science (SST) Half Yearly examination question paper covering History, Geography, Civics, and Economics.",
      },
      {
        title: "Class 9 English Half Yearly Examination Question Paper",
        filename: "half yearly exam english class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20english%20class%209.pdf",
        size: "4.3 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - Reading, Writing, Grammar, Literature)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 English Half Yearly examination paper covering Reading comprehension, writing skills, grammar, and literature (Beehive & Moments).",
      },
      {
        title: "Class 9 Science Half Yearly Examination Question Paper",
        filename: "half yearly exam science class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20science%20class%209.pdf",
        size: "3.9 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - Physics, Chemistry, Biology)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 Science Half Yearly examination question paper covering Matter in Our Surroundings, Is Matter Around Us Pure, The Fundamental Unit of Life, Tissues, Motion, and Force & Laws of Motion.",
      },
    ],
    relatedPaperIds: [
      "p18-class-9-maths",
      "p66-class-9-science",
      "p62-class-9-it",
      "p63-class-9-value-education",
      "p52-class-9-social",
      "p11-class-9-english",
    ],
  },

  // =========================================================================
  // P65: /question-papers/class-10/ai
  // Primary Keyword: "class 10 ai question paper half yearly" (140K vol)
  // =========================================================================
  {
    id: "p65-class-10-ai",
    slug: ["class-10", "ai"],
    fullPath: "/question-papers/class-10/ai",
    title: "Class 10 Artificial Intelligence (AI 417) Question Paper (Half Yearly & CBSE SQP)",
    description:
      "Download Class 10 Artificial Intelligence (AI Code 417) half yearly and board sample question papers in PDF. Access Employability Skills and AI Domain question sets.",
    class: "10",
    subject: "Artificial Intelligence (AI)",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Half Yearly", "Mid-Term", "CBSE Board Exam"],
    language: "English",
    primaryKeyword: "class 10 ai question paper half yearly",
    secondaryKeywords: [
      "class 10 artificial intelligence question paper",
      "class 10 ai code 417 sample paper",
      "cbse class 10 ai half yearly paper",
      "ai question paper class 10 with solutions",
    ],
    keywords: [
      "class 10 ai question paper half yearly",
      "class 10 artificial intelligence question paper",
      "class 10 ai code 417 sample paper",
      "cbse class 10 ai half yearly paper",
      "ai question paper class 10 with solutions",
    ],
    totalCombinedVolume: 140000,
    difficulty: 12,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 10 Artificial Intelligence (AI Code 417) Half Yearly Question Paper",
        filename: "half yearly exam artificial intelligence class 10.pdf",
        url: "/questions/10th/half%20yearly%20exam%20artificial%20intelligence%20class%2010.pdf",
        size: "2.1 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE Skill Subject Code 417 (50 Marks)",
        marks: 50,
        time: "2 Hours",
        description:
          "Official Class 10 Artificial Intelligence (AI) Half Yearly examination question paper covering Part A (Employability Skills) and Part B (Subject Specific Skills: Introduction to AI, AI Project Cycle, Computer Vision, and Natural Language Processing).",
      },
    ],
    relatedPaperIds: [
      "p46-class-10-sa1",
      "p45-class-10-science",
      "p56-class-10-maths",
      "p61-class-10-english",
      "p62-class-9-it",
    ],
  },

  // =========================================================================
  // P66: /question-papers/class-9/science
  // Primary Keyword: "class 9 science half yearly question paper" (380K vol)
  // =========================================================================
  {
    id: "p66-class-9-science",
    slug: ["class-9", "science"],
    fullPath: "/question-papers/class-9/science",
    title: "Class 9 Science Question Paper (Half Yearly & Annual Exam Papers)",
    description:
      "Download Class 9 Science half yearly and annual question papers in PDF. Access Physics, Chemistry, and Biology mid-term examination papers with marking schemes and solutions.",
    class: "9",
    subject: "Science",
    board: "CBSE / State Board",
    years: ["2024", "2025", "2026"],
    examTypes: ["Half Yearly", "Mid-Term", "Annual Exam"],
    language: "English",
    primaryKeyword: "class 9 science half yearly question paper",
    secondaryKeywords: [
      "class 9 science question paper half yearly",
      "cbse class 9 science half yearly question paper",
      "9th class science question paper with answers",
      "class 9 science mid term paper",
    ],
    keywords: [
      "class 9 science half yearly question paper",
      "class 9 science question paper half yearly",
      "cbse class 9 science half yearly question paper",
      "9th class science question paper with answers",
      "class 9 science mid term paper",
    ],
    totalCombinedVolume: 380000,
    difficulty: 18,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Class 9 Science Half Yearly Examination Question Paper",
        filename: "half yearly exam science class 9.pdf",
        url: "/questions/9th/half%20yearly%20exam%20science%20class%209.pdf",
        size: "3.9 MB",
        examType: "Half Yearly / Mid-Term Examination",
        pattern: "CBSE & State Board (80 Marks - 5 Sections)",
        marks: 80,
        time: "3 Hours",
        description:
          "Official Class 9 Science Half Yearly examination question paper covering Physics (Motion, Force & Laws of Motion), Chemistry (Matter in Our Surroundings, Is Matter Around Us Pure), and Biology (Cell - The Fundamental Unit of Life, Tissues).",
      },
    ],
    relatedPaperIds: [
      "p18-class-9-maths",
      "p64-class-9-half-yearly",
      "p11-class-9-english",
      "p52-class-9-social",
      "p45-class-10-science",
    ],
  },
];

/**
 * Returns the canonical URL path for a paper.
 */
export function getPaperPath(paper: Paper): string {
  if (paper.fullPath) return paper.fullPath;
  return `/question-papers/${paper.slug.join("/")}`;
}

/**
 * Normalizes slug segments and finds a matching paper in the dataset.
 */
export function getPaperBySlug(slug: string[]): Paper | undefined {
  if (!slug || slug.length === 0) return undefined;
  const joinedSlug = slug.map((s) => s.toLowerCase().trim()).join("/");

  return PAPERS.find((p) => {
    const pSlug = p.slug.map((s) => s.toLowerCase().trim()).join("/");
    if (pSlug === joinedSlug) return true;
    const pathSlug = getPaperPath(p).replace(/^\/[^/]+\//, "");
    return pathSlug.toLowerCase() === joinedSlug;
  });
}

/**
 * Resolves a paper by its exact route path.
 */
export function getPaperByPath(path: string): Paper | undefined {
  const clean = path.replace(/\/+$/, "").toLowerCase();
  return PAPERS.find((p) => getPaperPath(p).toLowerCase() === clean);
}

/**
 * Returns all papers in a specific URL section (e.g. "question-papers", "poems", "competitive-exams").
 */
export function getPapersBySection(section: string): Paper[] {
  const prefix = `/${section.toLowerCase().trim()}/`;
  return PAPERS.filter((p) => getPaperPath(p).startsWith(prefix));
}

/**
 * Returns all available papers.
 */
export function getAllPapers(): Paper[] {
  return PAPERS;
}

/**
 * Returns only the papers that exist in our dataset referenced by relatedPaperIds.
 */
export function getRelatedPapers(paper: Paper): Paper[] {
  if (!paper.relatedPaperIds || paper.relatedPaperIds.length === 0) return [];

  return paper.relatedPaperIds
    .map((id) => PAPERS.find((p) => p.id === id))
    .filter((p): p is Paper => Boolean(p));
}
