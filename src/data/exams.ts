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

  // =========================================================================
  // P31: /competitive-exams/upsc
  // Primary Keyword: "upsc question paper 2019" (400K vol)
  // =========================================================================
  {
    id: "p31-upsc",
    slug: ["upsc"],
    fullPath: "/competitive-exams/upsc",
    title: "UPSC Question Paper (Civil Services IAS Prelims & Mains)",
    description:
      "Download UPSC Civil Services preliminary and mains previous year question papers in English and Hindi. Access GS Paper 1 and CSAT Paper 2 question papers with official answer keys.",
    examName: "UPSC Civil Services Examination (CSE / IAS / IPS)",
    conductingBody: "Union Public Service Commission (UPSC)",
    eligibility:
      "Graduate degree holder in any discipline from a recognized University or equivalent (Age 21-32 years with category relaxations)",
    examPattern:
      "Stage 1: Prelims (GS Paper 1: 100 MCQs, 200 Marks + CSAT Paper 2: 80 MCQs, 200 Marks qualifying at 33%). Stage 2: Mains (9 Descriptive Papers, 1750 Marks) + Personality Test (275 Marks)",
    duration: "2.0 Hours per paper (Prelims)",
    totalMarks: "400 Marks (Prelims) / 2025 Marks (Final Merit)",
    subject: "General Studies & CSAT Aptitude",
    category: "Civil Services / UPSC",
    language: "English & Hindi",
    years: ["2018", "2019", "2022", "2023"],
    examTypes: ["Preliminary Examination", "Mains Examination"],
    primaryKeyword: "upsc question paper 2019",
    secondaryKeywords: [
      "upsc pre question paper 2019 in hindi",
      "upsc prelims question paper 2019 in hindi",
      "ias question in hindi 2018",
      "upsc previous year question paper",
      "upsc gs paper 1 prelims 2019",
    ],
    keywords: [
      "upsc question paper 2019",
      "upsc pre question paper 2019 in hindi",
      "upsc prelims question paper 2019 in hindi",
      "ias question in hindi 2018",
      "upsc previous year question paper",
      "upsc gs paper 1 prelims 2019",
      "upsc csat question paper with answer key",
      "ias prelims previous year paper hindi pdf",
    ],
    totalCombinedVolume: 400000,
    difficulty: 35,
    content: null,
    faqs: [
      {
        question: "How can I download UPSC 2019 and previous year question papers in Hindi?",
        answer:
          "All official UPSC Civil Services Preliminary (General Studies Paper 1 and CSAT Paper 2) question papers along with bilingual Hindi question booklets can be downloaded directly from this page.",
      },
      {
        question: "What is the negative marking policy in UPSC Prelims examination?",
        answer:
          "In the UPSC Prelims, each incorrect response attracts a penalty of 1/3rd of the marks assigned to that question (0.66 marks deducted per wrong answer in GS-1 and 0.83 marks in CSAT).",
      },
      {
        question: "Is CSAT (Paper 2) qualifying in UPSC Prelims?",
        answer:
          "Yes, CSAT (General Studies Paper 2) is strictly qualifying in nature. Candidates must score a minimum of 33% (66 marks out of 200) for their GS Paper 1 evaluation.",
      },
      {
        question: "Why should aspirants practice UPSC previous 10 years' papers?",
        answer:
          "Solving past UPSC papers reveals recurring thematic priorities (such as Buddhist/Jain philosophy, constitutional articles, ecological treaties) and helps refine MCQ elimination techniques.",
      },
    ],
    relatedPaperIds: ["p8-iit-genius", "p5-polytechnic-english", "p26-bihar-board"],
  },

  // =========================================================================
  // P32: /competitive-exams/ktet
  // Primary Keyword: "ktet previous question papers category 3" (715K vol)
  // =========================================================================
  {
    id: "p32-ktet",
    slug: ["ktet"],
    fullPath: "/competitive-exams/ktet",
    title: "KTET Previous Question Papers Category 3 (High School Teacher)",
    description:
      "Download KTET Category 3 previous question papers with official answer keys in PDF. Access Kerala Teacher Eligibility Test Physical Science, Mathematics, English, and Social Science papers.",
    examName: "Kerala Teacher Eligibility Test (K-TET Category III)",
    conductingBody: "Pareeksha Bhavan, Government of Kerala",
    eligibility:
      "B.A / B.Sc / B.Com with minimum 45% marks and B.Ed degree in the relevant subject, or recognized equivalent teacher training qualification",
    examPattern:
      "150 Multiple Choice Questions (Part 1: Adolescent Psychology & Pedagogy - 40 Marks, Part 2: Language Malayalam/English/Tamil/Kannada - 30 Marks, Part 3: Subject Specific Content - 80 Marks)",
    duration: "2.5 Hours (150 Minutes)",
    totalMarks: "150 Marks (Qualifying: 60% / 90 Marks for General, 55% for Reserved)",
    subject: "Pedagogy & Subject Specialization (Physical Science, Math, Social Science)",
    category: "Teacher Eligibility / KTET",
    language: "Malayalam & English",
    years: ["2018", "2019", "2022", "2023"],
    examTypes: ["State Level Eligibility Test", "Category 3 High School"],
    primaryKeyword: "ktet previous question papers category 3",
    secondaryKeywords: [
      "ktet category 3 physical science question paper",
      "ktet category 3 question paper 2019",
      "ktet previous year question papers category 3 with answer key",
      "kerala tet category 3 natural science paper",
    ],
    keywords: [
      "ktet previous question papers category 3",
      "ktet category 3 physical science question paper",
      "ktet category 3 question paper 2019",
      "ktet previous year question papers category 3 with answer key",
      "kerala tet category 3 natural science paper",
      "pareeksha bhavan ktet category 3 model paper",
      "ktet category 3 maths question paper pdf",
    ],
    totalCombinedVolume: 715000,
    difficulty: 19,
    content: null,
    faqs: [
      {
        question: "What is K-TET Category 3 and who is it intended for?",
        answer:
          "K-TET Category 3 is the Kerala Teacher Eligibility Test designated for candidates aspiring to teach High School classes (Class 8 to Class 10) in Kerala government and aided schools.",
      },
      {
        question: "Is there any negative marking in the KTET exam?",
        answer:
          "No, there is no negative marking in the K-TET examination. Every correct answer earns 1 mark, making it advantageous to attempt all 150 questions.",
      },
      {
        question: "What is the qualifying cut-off mark for KTET Category 3?",
        answer:
          "General category candidates must secure at least 60% (90 marks out of 150). Candidates belonging to SC/ST/OBC/differently-abled categories require 55% (82 marks out of 150).",
      },
      {
        question: "Where can I find KTET Category 3 previous question papers with answer keys?",
        answer:
          "QuestionBodh curates Pareeksha Bhavan verified KTET Category 3 past question papers alongside final answer keys for Physical Science, Mathematics, Social Science, and Natural Science.",
      },
    ],
    relatedPaperIds: ["p33-ctet", "p5-polytechnic-english", "p8-iit-genius"],
  },

  // =========================================================================
  // P33: /competitive-exams/ctet
  // Primary Keyword: "ctet 2018 question paper 2" (110K vol)
  // =========================================================================
  {
    id: "p33-ctet",
    slug: ["ctet"],
    fullPath: "/competitive-exams/ctet",
    title: "CTET 2018 Question Paper 2 & Previous Year Solved Papers",
    description:
      "Download CTET 2018 Question Paper 2 with official answer key in PDF. Access Central Teacher Eligibility Test Paper 2 (Mathematics & Science / Social Studies) question papers and syllabus.",
    examName: "Central Teacher Eligibility Test (CTET Paper 2)",
    conductingBody: "Central Board of Secondary Education (CBSE)",
    eligibility:
      "Graduation and passed or appearing in final year of 2-year Diploma in Elementary Education or B.Ed (Upper Primary Classes 6-8)",
    examPattern:
      "150 MCQs: Child Development & Pedagogy (30 Marks), Language I (30 Marks), Language II (30 Marks), Mathematics & Science OR Social Studies/Social Sciences (60 Marks)",
    duration: "2.5 Hours (150 Minutes)",
    totalMarks: "150 Marks (Passing: 60% / 90 Marks for General, 55% / 82 Marks for Reserved)",
    subject: "Child Development, Mathematics, Science, Social Studies",
    category: "Teacher Eligibility / CTET",
    language: "Hindi & English",
    years: ["2018", "2019", "2021", "2023"],
    examTypes: ["National Eligibility Test", "Paper 2 (Elementary Stage)"],
    primaryKeyword: "ctet 2018 question paper 2",
    secondaryKeywords: [
      "ctet question paper 2018 paper 2 with answer key",
      "ctet paper 2 previous year question paper",
      "ctet dec 2018 question paper 2 hindi",
      "ctet paper 2 math science question paper",
    ],
    keywords: [
      "ctet 2018 question paper 2",
      "ctet question paper 2018 paper 2 with answer key",
      "ctet paper 2 previous year question paper",
      "ctet dec 2018 question paper 2 hindi",
      "ctet paper 2 math science question paper",
      "cbse ctet 2018 question paper 2 pdf download",
      "ctet paper 2 social studies solved paper",
    ],
    totalCombinedVolume: 110000,
    difficulty: 20,
    content: null,
    faqs: [
      {
        question: "What was the structure of CTET 2018 Paper 2 examination?",
        answer:
          "CTET 2018 Paper 2 comprised 150 objective questions: Child Development & Pedagogy (30 questions), Language I (30 questions), Language II (30 questions), and 60 questions from either Mathematics & Science (for Science teachers) or Social Studies (for Social Science teachers).",
      },
      {
        question: "Is CTET certificate valid for lifetime?",
        answer:
          "Yes, the National Council for Teacher Education (NCTE) made the validity period of the CTET qualifying certificate valid for lifetime from the date of declaration of result.",
      },
      {
        question: "Is there negative marking in CTET Paper 2?",
        answer:
          "No, there is zero negative marking in the CTET examination. Each correct answer carries 1 mark.",
      },
      {
        question: "How does solving CTET 2018 question paper 2 help aspirants?",
        answer:
          "The 2018 paper established CBSE's modern conceptual pedagogy benchmark. Solving it gives candidates an accurate understanding of application-oriented pedagogy scenarios.",
      },
    ],
    relatedPaperIds: ["p32-ktet", "p31-upsc", "p8-iit-genius"],
  },

  // =========================================================================
  // P34: /competitive-exams/waec
  // Primary Keyword: "2018 waec english question" (1.48M vol)
  // =========================================================================
  {
    id: "p34-waec",
    slug: ["waec"],
    fullPath: "/competitive-exams/waec",
    title: "WAEC English Questions & WASSCE Past Questions (2018-2023)",
    description:
      "Download WAEC English Language past questions, 2018 WASSCE Elective Maths questions, and theory solutions in PDF. Access West African Examinations Council past papers and answers.",
    examName: "West African Senior School Certificate Examination (WASSCE / WAEC)",
    conductingBody: "West African Examinations Council (WAEC)",
    eligibility:
      "Senior Secondary School 3 (SS3) students and private external candidates across West African member countries (Nigeria, Ghana, Sierra Leone, Liberia, The Gambia)",
    examPattern:
      "Paper 1: Objective Test (MCQs - Lexis, Structure & Oral English), Paper 2: Essay Writing, Comprehension & Summary, Paper 3: Oral English Test (where applicable)",
    duration: "3.0 Hours (Paper 1 & Paper 2 combined)",
    totalMarks: "100 Marks (Standardized WAEC Grading A1 to F9)",
    subject: "English Language, Mathematics, Science",
    category: "Senior Secondary / International",
    language: "English",
    years: ["2017", "2018", "2019", "2022"],
    examTypes: ["WASSCE School Candidates (May/June)", "WASSCE Private Candidates (GCE)"],
    primaryKeyword: "2018 waec english question",
    secondaryKeywords: [
      "waec past questions 2018",
      "waec english question and answer 2019",
      "wassce past questions 2017",
      "2018 elective maths wassce questions",
      "waec 2018 mathematics theory questions",
    ],
    keywords: [
      "2018 waec english question",
      "waec past questions 2018",
      "waec english question and answer 2019",
      "wassce past questions 2017",
      "2018 elective maths wassce questions",
      "waec 2018 mathematics theory questions",
      "waec english past questions and answers pdf",
      "wassce english language past questions download",
    ],
    totalCombinedVolume: 1480000,
    difficulty: 28,
    content: null,
    faqs: [
      {
        question: "What is the layout of the WAEC / WASSCE English Language examination?",
        answer:
          "WAEC English comprises two core papers: Paper 1 consists of 80 or 100 objective questions covering vocabulary, lexis, structure, idioms, and figurative expressions. Paper 2 comprises Section A (Essay Writing - choice of letter, article, debate, speech, or story), Section B (Reading Comprehension), and Section C (Summary Writing).",
      },
      {
        question: "How can candidates score an A1 in WASSCE English?",
        answer:
          "Master summary writing rules (avoid lifting verbatim sentences, write concise complete grammatical sentences), strictly adhere to format conventions in Section A essays, and practice past questions from 2017 and 2018.",
      },
      {
        question: "What is the difference between WASSCE May/June and GCE?",
        answer:
          "May/June WASSCE is administered for school candidates currently enrolled in recognized senior high schools, while the August/September or November/December series is conducted for private candidates (General Certificate of Education).",
      },
      {
        question: "Where can I download WAEC English and Elective Maths past questions with answers?",
        answer:
          "Download verified WAEC past question booklets and marking guides for English and Elective Mathematics right here on QuestionBodh.",
      },
    ],
    relatedPaperIds: ["p5-polytechnic-english", "p11-class-9-english", "p8-iit-genius"],
  },

  // =========================================================================
  // P35: /competitive-exams/dakshana
  // Primary Keyword: "dakshana question paper" (291K vol)
  // =========================================================================
  {
    id: "p35-dakshana",
    slug: ["dakshana"],
    fullPath: "/competitive-exams/dakshana",
    title: "Dakshana Question Paper (JDST & NDST Selection Test Papers)",
    description:
      "Download Dakshana question papers and model test papers with answer keys in PDF. Access Jawahar Navodaya Dakshana Selection Test (JDST) and NDST previous papers for IIT JEE & NEET coaching.",
    examName: "Dakshana Selection Test (JDST / NDST)",
    conductingBody: "The Dakshana Foundation",
    eligibility:
      "Outstanding students from Jawahar Navodaya Vidyalayas (JNVs) and Government schools in Class 10 (for 2-Year Program) and Class 12 (for 1-Year Program)",
    examPattern:
      "Objective Multiple Choice: Part 1: Mathematics or Biology, Part 2: Physics & Chemistry, Part 3: Logical & Analytical Reasoning (Multiple marking schemes +3/-1)",
    duration: "3.0 Hours (180 Minutes)",
    totalMarks: "100 to 120 Questions (Total 300-360 Marks)",
    subject: "Science, Mathematics & Logical Reasoning",
    category: "Scholarship / Foundation",
    language: "English",
    years: ["2018", "2019", "2022", "2023"],
    examTypes: ["Joint Dakshana Selection Test (JDST)", "Navodaya Dakshana Selection Test (NDST)"],
    primaryKeyword: "dakshana question paper",
    secondaryKeywords: [
      "dakshana question paper 2018",
      "dakshana selection test previous papers",
      "jdst previous year question papers",
      "dakshana foundation model question paper",
    ],
    keywords: [
      "dakshana question paper",
      "dakshana question paper 2018",
      "dakshana selection test previous papers",
      "jdst previous year question papers",
      "dakshana foundation model question paper",
      "dakshana scholarship exam paper pdf",
      "ndst question paper with solutions",
    ],
    totalCombinedVolume: 291000,
    difficulty: 21,
    content: null,
    faqs: [
      {
        question: "What is the Dakshana Selection Test (JDST / NDST)?",
        answer:
          "The Dakshana Selection Test is a nationwide competitive scholarship examination conducted by The Dakshana Foundation to award 100% free residential coaching, schooling, and mentoring for IIT-JEE and NEET to meritorious students from rural and underprivileged backgrounds.",
      },
      {
        question: "What is the syllabus and difficulty level of Dakshana question paper?",
        answer:
          "The exam is rigorous and benchmarks students on conceptual depth rather than rote memory. For JDST (after Class 10), it tests Class 9 and 10 NCERT Mathematics and Science alongside advanced mental ability.",
      },
      {
        question: "Is there negative marking in the Dakshana test?",
        answer:
          "Yes, Dakshana exams incorporate negative marking (typically -1 mark for each incorrect response) to assess precision and exam temperament.",
      },
      {
        question: "Where can I download Dakshana question papers in PDF?",
        answer:
          "Access official previous year Dakshana test papers, sample booklets, and solution keys on this QuestionBodh portal.",
      },
    ],
    relatedPaperIds: ["p8-iit-genius", "p5-polytechnic-english", "p3-class-8-biology"],
  },

  // =========================================================================
  // P36: /competitive-exams/bstc
  // Primary Keyword: "bstc question paper" (300K vol)
  // =========================================================================
  {
    id: "p36-bstc",
    slug: ["bstc"],
    fullPath: "/competitive-exams/bstc",
    title: "BSTC Question Paper (Rajasthan Pre D.El.Ed Previous Year Papers)",
    description:
      "Download Rajasthan BSTC (Pre D.El.Ed) previous year question papers with answer keys in PDF. Access BSTC Mental Ability, Rajasthan GK, Teaching Aptitude, and Language question papers.",
    examName: "Rajasthan Pre D.El.Ed (BSTC) Examination",
    conductingBody: "Department of Elementary Education, Bikaner (Rajasthan)",
    eligibility:
      "Candidates who have passed Senior Secondary (12th Class) examination with minimum 50% marks (45% for reserved categories) from recognized board",
    examPattern:
      "200 Multiple Choice Questions (Section A: Mental Ability - 50 Questions, Section B: General Awareness of Rajasthan - 50 Questions, Section C: Teaching Aptitude - 50 Questions, Section D: Language English 20 Questions + Hindi/Sanskrit 30 Questions)",
    duration: "3.0 Hours (180 Minutes)",
    totalMarks: "600 Marks (3 Marks per correct answer, No Negative Marking)",
    subject: "Rajasthan GK, Mental Ability, Teaching Aptitude, Hindi & English",
    category: "Teacher Training / Pre D.El.Ed",
    language: "Hindi & English",
    years: ["2015", "2018", "2019", "2022", "2023"],
    examTypes: ["State Entrance Test", "Pre D.El.Ed Admission"],
    primaryKeyword: "bstc question paper",
    secondaryKeywords: [
      "bstc question paper 2015 download",
      "rajasthan bstc previous year paper",
      "bstc paper with answer key",
      "pre deled question paper rajasthan",
    ],
    keywords: [
      "bstc question paper",
      "bstc question paper 2015 download",
      "rajasthan bstc previous year paper",
      "bstc paper with answer key",
      "pre deled question paper rajasthan",
      "bstc old paper pdf download in hindi",
      "rajasthan bstc model paper with solutions",
    ],
    totalCombinedVolume: 300000,
    difficulty: 17,
    content: null,
    faqs: [
      {
        question: "What is the examination pattern of Rajasthan BSTC (Pre D.El.Ed)?",
        answer:
          "The BSTC exam consists of 200 multiple-choice questions divided into four parts: Mental Ability (50 Qs, 150 marks), Rajasthan General Knowledge (50 Qs, 150 marks), Teaching Aptitude (50 Qs, 150 marks), and Languages (English 20 Qs, 60 marks + Hindi or Sanskrit 30 Qs, 90 marks). Total paper is 600 marks.",
      },
      {
        question: "Is there negative marking in Rajasthan BSTC exam?",
        answer:
          "No, there is no negative marking in the Rajasthan Pre D.El.Ed (BSTC) exam. Candidates are encouraged to attempt all 200 questions.",
      },
      {
        question: "How important is Rajasthan GK in BSTC exam?",
        answer:
          "Rajasthan GK accounts for 50 questions (150 marks), making it the single highest differentiator. Candidates should focus on Rajasthan history, folk arts, geography, fairs & festivals, and contemporary state schemes.",
      },
      {
        question: "Where can I download Rajasthan BSTC previous year question papers in PDF?",
        answer:
          "QuestionBodh provides free PDF downloads of Rajasthan BSTC old question papers from 2015, 2018, and subsequent years along with answer keys.",
      },
    ],
    relatedPaperIds: ["p32-ktet", "p33-ctet", "p31-upsc"],
  },

  // =========================================================================
  // P48: /competitive-exams/mppsc
  // Primary Keyword: "mppsc question paper 2016" (550K vol)
  // =========================================================================
  {
    id: "p48-mppsc",
    slug: ["mppsc"],
    fullPath: "/competitive-exams/mppsc",
    title: "MPPSC Question Paper (Madhya Pradesh State Service Prelims & Mains)",
    description:
      "Download MPPSC State Service Exam previous year question papers in Hindi and English. Access MPPSC 2016, 2018, 2021 General Studies Paper 1 and CSAT Paper 2 with official answer keys.",
    examName: "Madhya Pradesh Public Service Commission State Services Examination (MPPSC SSE)",
    conductingBody: "Madhya Pradesh Public Service Commission (MPPSC), Indore",
    eligibility:
      "Graduation degree holder in any discipline from a recognized University or equivalent (Age 21-40 years for MP domicile)",
    examPattern:
      "Prelims: Paper 1 General Studies (100 Questions, 200 Marks) + Paper 2 General Aptitude Test (100 Questions, 200 Marks). Mains: 6 Descriptive Papers (1400 Marks) + Interview (175 Marks).",
    duration: "2.0 Hours per paper",
    totalMarks: "400 Marks (Prelims) / 1575 Marks (Final Selection)",
    subject: "MP General Knowledge, History, Geography, Polity, CSAT Aptitude",
    category: "State Civil Services / MPPSC",
    language: "Hindi & English",
    years: ["2016", "2018", "2019", "2022", "2023"],
    examTypes: ["State Service Preliminary", "State Service Mains"],
    primaryKeyword: "mppsc question paper 2016",
    secondaryKeywords: [
      "mppsc prelims question paper 2016 in hindi",
      "mppsc previous year question paper",
      "mppsc gs paper 1 solved paper pdf",
      "mppsc old question paper download",
    ],
    keywords: [
      "mppsc question paper 2016",
      "mppsc prelims question paper 2016 in hindi",
      "mppsc previous year question paper",
      "mppsc gs paper 1 solved paper pdf",
      "mppsc old question paper download",
      "mppsc pre paper with answer key",
      "mp general knowledge mppsc questions",
    ],
    totalCombinedVolume: 550000,
    difficulty: 26,
    content: null,
    faqs: [
      {
        question: "Is there negative marking in MPPSC State Service Prelims exam?",
        answer:
          "No, there is currently no negative marking in the MPPSC State Services Preliminary Examination. Candidates are advised to answer all 100 questions in both papers.",
      },
      {
        question: "How significant is Madhya Pradesh GK in MPPSC Prelims Paper 1?",
        answer:
          "Madhya Pradesh specific General Knowledge (history, tribal heritage, geography, economy, state acts, schemes) accounts for approximately 35 to 45 questions out of 100 in Paper 1.",
      },
      {
        question: "Where can I download MPPSC 2016 and past year question papers in PDF?",
        answer:
          "QuestionBodh provides complete official MPPSC Prelims Paper 1 and Paper 2 question papers with verified final answer keys for free download.",
      },
      {
        question: "Is MPPSC Paper 2 (CSAT) qualifying for all candidates?",
        answer:
          "For general administrative posts, Paper 2 is qualifying (requiring 40% for General and 30% for SC/ST/OBC). However, for candidates applying for State Forest Services, marks of both Paper 1 and Paper 2 are combined for preliminary merit.",
      },
    ],
    relatedPaperIds: ["p31-upsc", "p36-bstc", "p8-iit-genius"],
  },

  // =========================================================================
  // P49: /competitive-exams/hindustan-olympiad
  // Primary Keyword: "hindustan olympiad 2018 question paper class 6" (436K vol)
  // =========================================================================
  {
    id: "p49-hindustan-olympiad",
    slug: ["hindustan-olympiad"],
    fullPath: "/competitive-exams/hindustan-olympiad",
    title: "Hindustan Olympiad Question Paper (Classes 6 & 9 Sample Papers)",
    description:
      "Download Hindustan Olympiad question papers for Class 6 and Class 9. Access Hindustan Olympiad 2018 previous year papers, sample test questions, and syllabus with answer keys.",
    examName: "Hindustan Olympiad School Talent Search Exam",
    conductingBody: "Hindustan Media Ventures Limited (HT Media)",
    eligibility:
      "School students enrolled in Classes 1 through 12 across recognized CBSE, ICSE, and State Board schools",
    examPattern:
      "50 Multiple Choice Questions (Science: 15 Qs, Mathematics: 15 Qs, English: 10 Qs, General Knowledge & Logical Reasoning: 10 Qs)",
    duration: "1.0 Hour (60 Minutes)",
    totalMarks: "50 Marks (1 Mark per correct answer, No Negative Marking)",
    subject: "Science, Mathematics, English & Logical Reasoning",
    category: "School Olympiad / Talent Search",
    language: "English & Hindi",
    years: ["2018", "2019", "2022", "2023"],
    examTypes: ["School Level Olympiad", "District / State Finals"],
    primaryKeyword: "hindustan olympiad 2018 question paper class 6",
    secondaryKeywords: [
      "hindustan olympiad 2018 question paper class 9",
      "hindustan olympiad previous year paper",
      "hindustan olympiad sample paper class 6",
      "hindustan olympiad question paper pdf",
    ],
    keywords: [
      "hindustan olympiad 2018 question paper class 6",
      "hindustan olympiad 2018 question paper class 9",
      "hindustan olympiad previous year paper",
      "hindustan olympiad sample paper class 6",
      "hindustan olympiad question paper pdf",
      "hindustan olympiad syllabus and pattern",
      "olympiad exam questions class 6 science maths",
    ],
    totalCombinedVolume: 436000,
    difficulty: 16,
    content: null,
    faqs: [
      {
        question: "What is the Hindustan Olympiad examination?",
        answer:
          "The Hindustan Olympiad is one of India's largest school-level talent search competitions organized by HT Media, assessing students from Classes 1 to 12 across Science, Mathematics, English, General Knowledge, and Mental Ability.",
      },
      {
        question: "What is the syllabus for Class 6 and Class 9 Hindustan Olympiad?",
        answer:
          "The syllabus strictly follows NCERT foundational concepts appropriate to each class standard, testing conceptual understanding, application in real-world situations, and rapid analytical deduction.",
      },
      {
        question: "How can students prepare for Hindustan Olympiad 2018 type papers?",
        answer:
          "Solve NCERT exemplar exercises, practice mental math shortcuts, read school level current affairs, and work through timed 50-question mock tests to build rapid problem-solving rhythm.",
      },
      {
        question: "Where can I download Hindustan Olympiad model question papers?",
        answer:
          "Verified previous years' Hindustan Olympiad question papers with answer keys are accessible right here on QuestionBodh.",
      },
    ],
    relatedPaperIds: ["p8-iit-genius", "p51-jnv-class-9", "p35-dakshana"],
  },

  // =========================================================================
  // P51: /competitive-exams/jnv-class-9
  // Primary Keyword: "jnv class 9 question paper 2020" (550K vol)
  // =========================================================================
  {
    id: "p51-jnv-class-9",
    slug: ["jnv-class-9"],
    fullPath: "/competitive-exams/jnv-class-9",
    title: "JNV Class 9 Question Paper (Navodaya Lateral Entry Test Papers)",
    description:
      "Download Jawahar Navodaya Vidyalaya (JNV) Class 9 Lateral Entry Selection Test (LEST) previous year question papers in PDF. Access 2020, 2021, and 2023 solved question papers with answer keys.",
    examName: "Jawahar Navodaya Vidyalaya Selection Test for Class IX (JNVST / LEST)",
    conductingBody: "Navodaya Vidyalaya Samiti (NVS), Ministry of Education, Govt. of India",
    eligibility:
      "Students studying in Class 8 in a recognized school of the respective district during the academic year (Age 13-16 years)",
    examPattern:
      "100 Multiple Choice Questions (OMR based): English (15 Marks), Hindi (15 Marks), Mathematics (35 Marks), Science (35 Marks)",
    duration: "2.5 Hours (150 Minutes)",
    totalMarks: "100 Marks (1 Mark each, No Negative Marking)",
    subject: "Mathematics, Science, English, Hindi",
    category: "School Entrance / Navodaya",
    language: "English & Hindi (Bilingual)",
    years: ["2020", "2021", "2022", "2023"],
    examTypes: ["Lateral Entry Selection Test (LEST)", "Class 9 Admission Test"],
    primaryKeyword: "jnv class 9 question paper 2020",
    secondaryKeywords: [
      "navodaya class 9 question paper 2020 pdf",
      "jnvst class 9 previous year question paper",
      "jnv class 9 entrance exam paper with answer key",
      "navodaya vidyalaya class 9 model paper",
    ],
    keywords: [
      "jnv class 9 question paper 2020",
      "navodaya class 9 question paper 2020 pdf",
      "jnvst class 9 previous year question paper",
      "jnv class 9 entrance exam paper with answer key",
      "navodaya vidyalaya class 9 model paper",
      "jnvst class 9 solved paper in hindi",
      "navodaya lateral entry question paper",
    ],
    totalCombinedVolume: 550000,
    difficulty: 19,
    content: null,
    faqs: [
      {
        question: "What is the exam pattern for Navodaya Class 9 Lateral Entry test?",
        answer:
          "The JNV Class 9 test carries 100 objective questions (Mathematics: 35 marks, General Science: 35 marks, English: 15 marks, Hindi: 15 marks) conducted on an OMR sheet for a total duration of 2.5 hours.",
      },
      {
        question: "Is there negative marking in JNV Class 9 selection test?",
        answer:
          "No, there is no negative marking in the JNVST Class 9 exam. Every correct response receives 1 mark.",
      },
      {
        question: "What standard of syllabus is tested in JNVST Class 9 entrance exam?",
        answer:
          "The syllabus is strictly based on Class 8 NCERT curriculum across Mathematics, Science, English grammar, and Hindi vyakaran.",
      },
      {
        question: "How can candidates download JNV Class 9 previous papers in PDF?",
        answer:
          "Official previous year question papers from 2020 onwards along with answer keys are available for direct download on QuestionBodh.",
      },
    ],
    relatedPaperIds: ["p35-dakshana", "p49-hindustan-olympiad", "p8-iit-genius"],
  },

  // =========================================================================
  // P53: /competitive-exams/police-bharti
  // Primary Keyword: "mumbai police bharti question paper 2016 pdf" (275K vol)
  // =========================================================================
  {
    id: "p53-police-bharti",
    slug: ["police-bharti"],
    fullPath: "/competitive-exams/police-bharti",
    title: "Police Bharti Question Paper (Mumbai & Pune Police Constable Papers)",
    description:
      "Download Maharashtra Police Bharti Constable previous year question papers in PDF. Access Mumbai Police Bharti 2016, Pune Police Bharti 2018, and SRPF written test papers with Marathi answer keys.",
    examName: "Maharashtra Police Constable Recruitment Examination (Maharashtra Police Bharti)",
    conductingBody: "Maharashtra State Police Recruitment Board",
    eligibility:
      "Higher Secondary School Certificate (12th Class Pass) from recognized Maharashtra State Board or equivalent (Age 18-28 years with category relaxations)",
    examPattern:
      "100 Multiple Choice Questions (OMR based): Mathematics (25 Marks), General Knowledge & Current Affairs (25 Marks), Intellectual & Reasoning Ability (25 Marks), Marathi Grammar (25 Marks)",
    duration: "1.5 Hours (90 Minutes)",
    totalMarks: "100 Marks (Qualifying: Minimum 40% in Written Examination)",
    subject: "Marathi Vyakaran, GK & Current Affairs, Mathematics, Reasoning",
    category: "Police Recruitment / State Defense",
    language: "Marathi",
    years: ["2016", "2018", "2019", "2021", "2023"],
    examTypes: ["Written Test (Constable)", "SRPF Recruitment", "Driver Constable Test"],
    primaryKeyword: "mumbai police bharti question paper 2016 pdf",
    secondaryKeywords: [
      "pune police bharti question paper 2018",
      "maharashtra police bharti previous year question paper",
      "police bharti question paper marathi pdf",
      "police constable exam paper with answer key",
    ],
    keywords: [
      "mumbai police bharti question paper 2016 pdf",
      "pune police bharti question paper 2018",
      "maharashtra police bharti previous year question paper",
      "police bharti question paper marathi pdf",
      "police constable exam paper with answer key",
      "police bharti marathi vyakaran questions",
      "srpf police bharti question paper",
    ],
    totalCombinedVolume: 275000,
    difficulty: 20,
    content: null,
    faqs: [
      {
        question: "What is the pattern of Maharashtra Police Bharti written exam?",
        answer:
          "The written exam comprises 100 objective questions for 100 marks: Mathematics (25 Qs), Intellectual Test / Reasoning (25 Qs), Marathi Grammar (25 Qs), and General Knowledge & Current Affairs (25 Qs), conducted in Marathi for 90 minutes.",
      },
      {
        question: "Is there negative marking in Maharashtra Police Bharti exam?",
        answer:
          "No, there is no negative marking in the Maharashtra Police Constable written test.",
      },
      {
        question: "How important is Marathi Grammar in scoring 90+ in Police Bharti?",
        answer:
          "Marathi Grammar carries 25 guaranteed scoring marks. Focus on Sandhi, Samas, Prayog, Alankar, Samanarthi & Viruddharthi words, and traditional proverbs (Mhani).",
      },
      {
        question: "Where can I download Mumbai and Pune Police Bharti past papers in PDF?",
        answer:
          "Download official question sets from Mumbai Police 2016, Pune Police 2018, and recent constable recruitment tests on QuestionBodh.",
      },
    ],
    relatedPaperIds: ["p36-bstc", "p48-mppsc", "p31-upsc"],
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
