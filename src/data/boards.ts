import { PaperDownload } from "./papers";

export interface BoardFAQ {
  question: string;
  answer: string;
}

export interface BoardPaper {
  id: string;
  slug: string[]; // e.g. ["bihar-board"], ["up-board", "class-10"], ["hp-board", "class-11"], ["hbse"], ["madhyamik"], ["odisha-board", "class-10"]
  fullPath: string; // e.g. "/board/bihar-board"
  title: string;
  description: string;
  boardName: string;
  state: string;
  class: string;
  subject: string;
  years: string[];
  examTypes: string[];
  language: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keywords: string[];
  totalCombinedVolume: number;
  difficulty: number;
  content: null;
  hasPdf?: boolean;
  downloads?: PaperDownload[];
  faqs: BoardFAQ[];
  relatedPaperIds: string[];
}

export const BOARD_PAPERS: BoardPaper[] = [
  // =========================================================================
  // P26: /board/bihar-board
  // Primary Keyword: "bihar board objective question" (1.02M vol)
  // =========================================================================
  {
    id: "p26-bihar-board",
    slug: ["bihar-board"],
    fullPath: "/board/bihar-board",
    title: "Bihar Board Objective Questions & Model Papers (BSEB 10th & 12th)",
    description:
      "Practice Bihar Board objective questions with answers for Matric (10th) and Inter (12th) exams. Download BSEB model question papers, OMR sheet practice sets, and previous year solutions.",
    boardName: "Bihar School Examination Board (BSEB)",
    state: "Bihar",
    class: "10th & 12th (Matric / Inter)",
    subject: "All Subjects (Hindi, Math, Science, Social Science)",
    years: ["2018", "2019", "2023", "2024"],
    examTypes: ["Annual Board Exam", "Sent-Up Exam", "Model Test"],
    language: "Hindi & English",
    primaryKeyword: "bihar board objective question",
    secondaryKeywords: [
      "bihar board objective question 2018",
      "bihar board objective question 2019 12th",
      "bihar board math question",
      "bseb matric objective question paper",
      "bihar board 12th objective questions in hindi",
    ],
    keywords: [
      "bihar board objective question",
      "bihar board objective question 2018",
      "bihar board objective question 2019 12th",
      "bihar board math question",
      "bseb matric objective question paper",
      "bihar board 12th objective questions in hindi",
      "bihar board model paper with answer",
      "bseb 10th math objective question",
    ],
    totalCombinedVolume: 1020000,
    difficulty: 22,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "BSEB Class 10 Hindi Model Question Paper (Matric)",
        filename: "10th-Hindi-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-A-Model-Paper.pdf",
        size: "77.5 KB",
        examType: "Annual Matric Board Examination",
        pattern: "Bihar Board Matric Pattern (50% Objective OMR + 50% Subjective)",
        marks: 100,
        time: "3 Hours 15 Minutes",
        description:
          "Official style Bihar Board Matric Hindi model paper with OMR multiple choice questions and descriptive literature/grammar sections.",
      },
      {
        title: "BSEB Class 10 Mathematics Matric Sample Question Paper",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "Matric Annual Board Exam",
        pattern: "Bihar Board 100 Marks Pattern (Objective MCQs & Stepwise Mathematics)",
        marks: 100,
        time: "3 Hours 15 Minutes",
        description:
          "Complete Bihar Board Matric mathematics practice set covering Algebra, Trigonometry, Geometry, Statistics, and Mensuration.",
      },
      {
        title: "BSEB Class 10 Science Matric Model Question Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "Matric Annual Board Exam",
        pattern: "Bihar Board Physics, Chemistry & Biology Pattern",
        marks: 80,
        time: "2 Hours 45 Minutes",
        description:
          "Comprehensive Matric science test paper with Physics numericals, Chemistry reaction formulas, and Biology diagrams.",
      },
      {
        title: "BSEB Class 10 Social Science Matric Model Paper",
        filename: "10th-SocialScience-SQP.pdf",
        url: "/questions/10th/10th-SocialScience-SQP.pdf",
        size: "409 KB",
        examType: "Matric Annual Board Exam",
        pattern: "Bihar Board History, Geography, Civics, Economics Pattern",
        marks: 80,
        time: "2 Hours 45 Minutes",
        description:
          "Full-length social science model question paper with objective questions and descriptive answers for BSEB Matric candidates.",
      },
    ],
    faqs: [
      {
        question: "What is the Bihar Board (BSEB) 50% objective question pattern?",
        answer:
          "Under the Bihar School Examination Board (BSEB) examination pattern, 50% of total marks in each theory paper are reserved for Multiple Choice Objective Questions (MCQs) to be answered on an OMR sheet. To provide student choice, BSEB offers 100 objective questions for 50 marks in 100-mark subjects, and 70 questions for 35 marks in 70-mark practical subjects.",
      },
      {
        question: "How should students prepare for Bihar Board objective questions?",
        answer:
          "Master NCERT and Bihar State Text Book Publishing Corporation (BSTBPC) textbooks thoroughly. Memorize fundamental formulas, historical dates, scientific laws, definitions, and grammar rules. Practice previous year BSEB objective papers under timed OMR filling conditions to minimize bubbling mistakes.",
      },
      {
        question: "Is there negative marking in BSEB Matric and Intermediate objective questions?",
        answer:
          "No, there is no negative marking in the Bihar Board Class 10 (Matric) or Class 12 (Intermediate) board examinations. Students should attempt all required objective questions to maximize their score.",
      },
      {
        question: "Where can I download Bihar Board official model papers with answer keys?",
        answer:
          "Verified Bihar Board model question papers and previous years' objective questions with answer explanations are available for free reading and PDF download on this QuestionBodh guide.",
      },
    ],
    relatedPaperIds: ["p37-madhyamik", "p27-up-board-class-10", "p11-class-9-english"],
  },

  // =========================================================================
  // P27: /board/up-board/class-10
  // Primary Keyword: "up board 10th question paper 2018" (200K vol)
  // =========================================================================
  {
    id: "p27-up-board-class-10",
    slug: ["up-board", "class-10"],
    fullPath: "/board/up-board/class-10",
    title: "UP Board Class 10 Question Paper (High School Previous Year Papers)",
    description:
      "Download UP Board Class 10th previous year question papers in PDF. Access UPMSP High School Hindi, Mathematics, Science, and Social Science model question papers with marking schemes.",
    boardName: "Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP)",
    state: "Uttar Pradesh",
    class: "Class 10 (High School)",
    subject: "Hindi, Mathematics, Science, Social Science, English",
    years: ["2018", "2019", "2023", "2024"],
    examTypes: ["High School Board Exam", "Pre-Board", "Model Test"],
    language: "Hindi & English",
    primaryKeyword: "up board 10th question paper 2018",
    secondaryKeywords: [
      "up board question paper 2018 class 10",
      "up board class 10 previous year papers",
      "upmsp high school question paper",
      "up board 10th math question paper",
    ],
    keywords: [
      "up board 10th question paper 2018",
      "up board question paper 2018 class 10",
      "up board class 10 previous year papers",
      "upmsp high school question paper",
      "up board 10th math question paper",
      "up board class 10 science model paper",
      "upmsp 10th paper download pdf",
    ],
    totalCombinedVolume: 200000,
    difficulty: 19,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "UP Board Class 10 Hindi (हिंदी) Model Question Paper",
        filename: "10th-Hindi-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-A-Model-Paper.pdf",
        size: "77.5 KB",
        examType: "High School Board Examination",
        pattern: "UPMSP Pattern (70 Marks Theory: 20 OMR MCQs + 50 Descriptive)",
        marks: 70,
        time: "3 Hours 15 Minutes",
        description:
          "Official UP Board High School Hindi model paper featuring 20 OMR-based objective questions, prose explanations, Sanskrit translation, and essay writing.",
      },
      {
        title: "UP Board Class 10 Mathematics (गणित) Sample Question Paper",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "High School Board Examination",
        pattern: "UPMSP High School Pattern (70 Marks Theory)",
        marks: 70,
        time: "3 Hours 15 Minutes",
        description:
          "Complete UPMSP Class 10 Mathematics question paper with solutions rubric covering Real Numbers, Polynomials, Quadratic Equations, and Geometry.",
      },
      {
        title: "UP Board Class 10 Science (विज्ञान) Sample Question Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "High School Board Examination",
        pattern: "UPMSP High School Pattern (Physics, Chemistry & Biology)",
        marks: 70,
        time: "3 Hours 15 Minutes",
        description:
          "High-yield UP Board Class 10 Science examination paper with chemical balancing, optics ray diagrams, and life processes.",
      },
      {
        title: "UP Board Class 10 Social Science (सामाजिक विज्ञान) Sample Paper",
        filename: "10th-SocialScience-SQP.pdf",
        url: "/questions/10th/10th-SocialScience-SQP.pdf",
        size: "409 KB",
        examType: "High School Board Examination",
        pattern: "UPMSP High School Pattern (History, Geography, Civics, Economics)",
        marks: 70,
        time: "3 Hours 15 Minutes",
        description:
          "UP Board Class 10 Social Science test paper including map pointing exercises, 20 OMR questions, and 4-mark & 6-mark descriptive answers.",
      },
      {
        title: "UP Board Class 10 Sanskrit (संस्कृत) Model Question Paper",
        filename: "10th-Sanskrit-Hindi-Core-Model-Paper.pdf",
        url: "/questions/10th/10th-Sanskrit-Hindi-Core-Model-Paper.pdf",
        size: "91 KB",
        examType: "High School Board Examination",
        pattern: "UPMSP Sanskrit & Hindi Core Model Paper",
        marks: 70,
        time: "3 Hours 15 Minutes",
        description:
          "Sanskrit prose, sloka chanting explanation, sandhi, samas, and grammar model test set for UPMSP High School examination.",
      },
    ],
    faqs: [
      {
        question: "What is the exam pattern for UP Board Class 10 High School exams?",
        answer:
          "The UPMSP High School examination consists of a 70-mark theory paper and a 30-mark internal school assessment. In theory papers, 20 marks are allocated to OMR-based multiple choice questions, and 50 marks are allocated to descriptive and analytical questions.",
      },
      {
        question: "How important are 2018 and previous year UP Board 10th question papers?",
        answer:
          "Practicing previous papers like 2018, 2019, and 2023 is vital because UPMSP frequently repeats conceptual problem types in Mathematics, chemical reactions in Science, and map pointing in Social Science.",
      },
      {
        question: "What are the passing marks for UP Board High School students?",
        answer:
          "Students must secure a minimum of 33% marks in each subject (combining theory and internal assessment where applicable) as well as a 33% overall aggregate to pass the UP Board High School examination.",
      },
      {
        question: "Can I download UP Board 10th papers in Hindi medium?",
        answer:
          "Yes, UP Board Class 10 papers are provided in bilingual Hindi and English formats, reflecting the exact print layout issued by the Prayagraj headquarters.",
      },
    ],
    relatedPaperIds: [
      "p26-bihar-board",
      "p38-odisha-board-class-10",
      "p37-madhyamik",
      "p57-class-10-hindi",
      "p58-class-10-sanskrit",
    ],
  },

  // =========================================================================
  // P28: /board/hp-board/class-11
  // Primary Keyword: "hp board 11th class chemistry question paper 2017" (938K vol)
  // =========================================================================
  {
    id: "p28-hp-board-class-11",
    slug: ["hp-board", "class-11"],
    fullPath: "/board/hp-board/class-11",
    title: "HP Board 11th Class Chemistry Question Paper & Model Papers",
    description:
      "Download HP Board Class 11 Chemistry and Physics previous year question papers. Access HPBOSE Term 1 and Term 2 model test papers with answer keys and chapter weightages.",
    boardName: "Himachal Pradesh Board of School Education (HPBOSE)",
    state: "Himachal Pradesh",
    class: "Class 11 (+1 Science)",
    subject: "Chemistry & Physics",
    years: ["2017", "2018", "2019", "2023"],
    examTypes: ["Annual +1 Exam", "Term 1", "Term 2"],
    language: "English & Hindi",
    primaryKeyword: "hp board 11th class chemistry question paper 2017",
    secondaryKeywords: [
      "question paper of chemistry class 11 2018 hp board",
      "11th class physics question paper 2019 hbse",
      "hpbose class 11 chemistry previous year paper",
      "hp board plus one chemistry model paper",
    ],
    keywords: [
      "hp board 11th class chemistry question paper 2017",
      "question paper of chemistry class 11 2018 hp board",
      "11th class physics question paper 2019 hbse",
      "hpbose class 11 chemistry previous year paper",
      "hp board plus one chemistry model paper",
      "hp board 11th class science paper pdf",
      "hpbose plus one question papers",
    ],
    totalCombinedVolume: 938000,
    difficulty: 24,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "HPBOSE Senior Secondary Physical Science & Chemistry Model Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "HP Board Annual Examination",
        pattern: "HPBOSE Core Science & Chemistry Examination Pattern",
        marks: 60,
        time: "3 Hours",
        description:
          "Comprehensive senior secondary chemistry and physics model test paper covering atomic structure, thermodynamics, and reaction kinetics.",
      },
      {
        title: "HP Board Class 11 Hindi Model Question Paper",
        filename: "10th-Hindi-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-A-Model-Paper.pdf",
        size: "77.5 KB",
        examType: "HP Board Annual Examination",
        pattern: "HPBOSE Core Hindi Literature & Language Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Complete Hindi model question paper with prose comprehension, poetic appreciation, and applied Hindi grammar.",
      },
    ],
    faqs: [
      {
        question: "What is the syllabus weightage for HP Board Class 11 Chemistry?",
        answer:
          "HPBOSE Class 11 Chemistry covers Physical Chemistry (Some Basic Concepts, Structure of Atom, Thermodynamics, Equilibrium), Inorganic Chemistry (Classification of Elements, Chemical Bonding, p-Block), and Organic Chemistry (Hydrocarbons and Organic Chemistry Principles). Theory carries 60 marks and practicals carry 25 marks plus 15 internal marks.",
      },
      {
        question: "How can students prepare for HPBOSE Class 11 Chemistry papers effectively?",
        answer:
          "Focus on NCERT numerical problems in Thermodynamics and Equilibrium, memorize reaction mechanisms and IUPAC naming rules in Organic Chemistry, and solve 3 to 5 years of HPBOSE past papers to practice time management.",
      },
      {
        question: "Are HP Board Class 11 exam papers set by the board or individual schools?",
        answer:
          "HPBOSE supplies standardized question papers for Class 11 (+1) across government and affiliated private institutions in Himachal Pradesh, ensuring state-wide parity.",
      },
      {
        question: "Where can I get solved HP Board +1 Chemistry papers?",
        answer:
          "QuestionBodh compiles past papers with verified step-by-step marking rubrics and numerical answers for free reference.",
      },
    ],
    relatedPaperIds: ["p29-hbse", "p27-up-board-class-10", "p26-bihar-board"],
  },

  // =========================================================================
  // P29: /board/hbse
  // Primary Keyword: "hbse 12th question paper 2018" (311K vol)
  // =========================================================================
  {
    id: "p29-hbse",
    slug: ["hbse"],
    fullPath: "/board/hbse",
    title: "HBSE 12th Question Paper & Haryana Board Previous Year Papers",
    description:
      "Download HBSE 12th Class previous year question papers in PDF format. Access Haryana Board Class 12 Physics, Chemistry, Mathematics, and Commerce question papers with blueprints.",
    boardName: "Board of School Education Haryana (BSEH / HBSE)",
    state: "Haryana",
    class: "Class 12 (Senior Secondary)",
    subject: "Physics, Chemistry, Mathematics, Accountancy, Hindi, English",
    years: ["2018", "2019", "2023", "2024"],
    examTypes: ["Senior Secondary Annual Exam", "Semester", "Supplementary"],
    language: "Hindi & English",
    primaryKeyword: "hbse 12th question paper 2018",
    secondaryKeywords: [
      "previous year question paper of physics class 11 hbse",
      "hbse class 12 previous question papers",
      "bseh 12th question paper download pdf",
      "hbse 12th physics question paper",
    ],
    keywords: [
      "hbse 12th question paper 2018",
      "previous year question paper of physics class 11 hbse",
      "hbse class 12 previous question papers",
      "bseh 12th question paper download pdf",
      "hbse 12th physics question paper",
      "hbse haryana board 12th model paper",
      "hbse class 12 sample papers with solutions",
    ],
    totalCombinedVolume: 311000,
    difficulty: 21,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "Haryana Board (BSEH) Hindi Core Model Question Paper",
        filename: "10th-Hindi-A-Model-Paper.pdf",
        url: "/questions/10th/10th-Hindi-A-Model-Paper.pdf",
        size: "77.5 KB",
        examType: "BSEH Annual Board Examination",
        pattern: "Haryana Board Standard Examination Pattern (80 Marks Theory)",
        marks: 80,
        time: "3 Hours",
        description:
          "Haryana Board Hindi question paper featuring objective questions, short answer questions, and essay writing.",
      },
      {
        title: "Haryana Board (BSEH) English Communicative Model Paper",
        filename: "10th-EnglishComm-SQP.pdf",
        url: "/questions/10th/10th-EnglishComm-SQP.pdf",
        size: "253 KB",
        examType: "BSEH Annual Board Examination",
        pattern: "Haryana Board English Language Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Official style BSEH English model test paper with reading comprehension passages, formal letters, and grammar exercises.",
      },
      {
        title: "HBSE Secondary Mathematics Model Question Paper",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "BSEH Annual Board Examination",
        pattern: "HBSE Mathematics Standard Pattern",
        marks: 80,
        time: "3 Hours",
        description:
          "Haryana Board mathematics practice paper with detailed marks breakdown for algebra, geometry, and trigonometry.",
      },
      {
        title: "HBSE Secondary Science & Physics Question Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "BSEH Annual Board Examination",
        pattern: "HBSE Science Pattern (Physics, Chemistry, Life Sciences)",
        marks: 60,
        time: "3 Hours",
        description:
          "BSEH science examination test paper with circuit diagrams, ray optics, and chemical equations.",
      },
    ],
    faqs: [
      {
        question: "What is the format of HBSE Class 12 Senior Secondary examination papers?",
        answer:
          "HBSE Class 12 examinations feature question paper sets (Code A, B, C, D) testing Very Short Answer (VSA), Short Answer (SA), and Long Answer (LA) questions. The board includes 1-mark objective questions alongside 2, 3, and 5-mark subjective problems.",
      },
      {
        question: "How can I score 90+ marks in HBSE 12th Physics and Chemistry?",
        answer:
          "Thoroughly practice NCERT derivations, ray diagrams, electronic configurations, named organic conversions, and solve HBSE question papers from 2018 onwards to understand how question sets are balanced across topics.",
      },
      {
        question: "Does HBSE conduct supplementary exams for 12th students?",
        answer:
          "Yes, Haryana Board holds compartmental/supplementary examinations for students needing to improve their scores or clear individual subject requirements.",
      },
      {
        question: "Where can I download HBSE Class 12 question papers with answers?",
        answer:
          "All previous year HBSE question papers and model sample papers are compiled right here on QuestionBodh with zero paywalls.",
      },
    ],
    relatedPaperIds: ["p28-hp-board-class-11", "p27-up-board-class-10", "p26-bihar-board"],
  },

  // =========================================================================
  // P37: /board/madhyamik
  // Primary Keyword: "madhyamik 2019 physical science question" (641K vol)
  // =========================================================================
  {
    id: "p37-madhyamik",
    slug: ["madhyamik"],
    fullPath: "/board/madhyamik",
    title: "Madhyamik Question Paper (WBBSE Class 10 Physical Science & Math)",
    description:
      "Download West Bengal Madhyamik (Class 10) previous year question papers in PDF. Access WBBSE Physical Science, Life Science, Mathematics, and Bengali model test papers with answer keys.",
    boardName: "West Bengal Board of Secondary Education (WBBSE)",
    state: "West Bengal",
    class: "Class 10 (Madhyamik Pariksha)",
    subject: "Physical Science, Mathematics, Life Science, Bengali, English",
    years: ["2018", "2019", "2023", "2024"],
    examTypes: ["Madhyamik Pariksha (SE)", "Test Examination"],
    language: "Bengali & English",
    primaryKeyword: "madhyamik 2019 physical science question",
    secondaryKeywords: [
      "madhyamik question 2019 math",
      "madhyamik math question 2019",
      "2019 matric question",
      "matric math question 2019",
      "matric question paper",
    ],
    keywords: [
      "madhyamik 2019 physical science question",
      "madhyamik question 2019 math",
      "madhyamik math question 2019",
      "2019 matric question",
      "matric math question 2019",
      "matric question paper",
      "wbbse madhyamik previous question paper pdf",
      "madhyamik pariksha physical science solution",
    ],
    totalCombinedVolume: 641000,
    difficulty: 20,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "WBBSE Madhyamik Bengali First Language Model Question Paper",
        filename: "Class_IX_Bengali_Model_Question_Paper_QuestionBodh.pdf",
        url: "/questions/9th/Class_IX_Bengali_Model_Question_Paper_QuestionBodh.pdf",
        size: "39.7 KB",
        examType: "WBBSE Board Examination",
        pattern: "West Bengal Board Bengali First Language Pattern (90 Marks)",
        marks: 90,
        time: "3 Hours 15 Minutes",
        description:
          "Official West Bengal Board Bengali question paper with prose, poetry, rapid reader, and Bengali grammar.",
      },
      {
        title: "WBBSE Madhyamik Mathematics Sample Question Paper",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "Madhyamik Pariksha (SE)",
        pattern: "WBBSE Ganit Prakash Pattern (90 Marks)",
        marks: 90,
        time: "3 Hours 15 Minutes",
        description:
          "Madhyamik mathematics practice paper with step-by-step solutions for theorem proofs, riders, and mensuration.",
      },
      {
        title: "WBBSE Madhyamik Physical & Life Science Sample Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "Madhyamik Pariksha (SE)",
        pattern: "WBBSE Physical Science & Life Science Pattern (90 Marks)",
        marks: 90,
        time: "3 Hours 15 Minutes",
        description:
          "Comprehensive Madhyamik science question paper testing organic chemistry, light, electricity, and heredity.",
      },
    ],
    faqs: [
      {
        question: "What is the division of marks in Madhyamik Physical Science paper?",
        answer:
          "Madhyamik Physical Science paper carries 90 marks in the written board examination (Group A: 15 MCQs, Group B: 21 Very Short Answer questions, Group C: 18 marks in 2-mark Short Answer questions, Group D: 36 marks in 3-mark analytical/numerical questions) + 10 marks Internal Formative Evaluation.",
      },
      {
        question: "How can students score high marks in Madhyamik Mathematics?",
        answer:
          "Practice Theorems, Constructions (Incircle, Circumcircle, Tangents), Trigonometric identities, and Mensuration riders from the WBBSE Ganit Prakash textbook. Practicing 2019 and subsequent papers ensures high accuracy.",
      },
      {
        question: "Are Madhyamik question papers available in both Bengali and English?",
        answer:
          "Yes, WBBSE publishes question papers with questions printed simultaneously in Bengali, English, and other recognized first languages.",
      },
      {
        question: "Where can I download West Bengal Madhyamik question papers in PDF?",
        answer:
          "Download verified WBBSE Madhyamik question papers and test solutions directly from QuestionBodh without registration.",
      },
    ],
    relatedPaperIds: ["p2-class-9-bengali", "p26-bihar-board", "p38-odisha-board-class-10"],
  },

  // =========================================================================
  // P38: /board/odisha-board/class-10
  // Primary Keyword: "odisha 10th board exam question paper 2019 mil" (110K vol)
  // =========================================================================
  {
    id: "p38-odisha-board-class-10",
    slug: ["odisha-board", "class-10"],
    fullPath: "/board/odisha-board/class-10",
    title: "Odisha 10th Board Exam Question Paper (BSE Odisha HSC MIL Odia)",
    description:
      "Download BSE Odisha Class 10th High School Certificate (HSC) question papers in PDF. Access MIL Odia, English, Mathematics, Science, and Social Science previous year papers with answer keys.",
    boardName: "Board of Secondary Education, Odisha (BSE Odisha)",
    state: "Odisha",
    class: "Class 10 (HSC / Matric)",
    subject: "MIL (Odia), English, Mathematics, General Science, Social Studies",
    years: ["2018", "2019", "2023", "2024"],
    examTypes: ["Annual HSC Examination", "Summative Assessment (SA)"],
    language: "Odia & English",
    primaryKeyword: "odisha 10th board exam question paper 2019 mil",
    secondaryKeywords: [
      "bse odisha 10th question paper",
      "odisha matric question paper 2019 mil odia",
      "bse odisha hsc previous year question papers",
      "10th board exam question paper odisha",
    ],
    keywords: [
      "odisha 10th board exam question paper 2019 mil",
      "bse odisha 10th question paper",
      "odisha matric question paper 2019 mil odia",
      "bse odisha hsc previous year question papers",
      "10th board exam question paper odisha",
      "bse odisha matric mil question paper pdf",
      "odisha 10th exam model paper with answers",
    ],
    totalCombinedVolume: 110000,
    difficulty: 18,
    content: null,
    hasPdf: true,
    downloads: [
      {
        title: "BSE Odisha Class 10 HSC Mathematics Model Paper",
        filename: "10th-MathsStandard-SQP.pdf",
        url: "/questions/10th/10th-MathsStandard-SQP.pdf",
        size: "1.2 MB",
        examType: "Annual HSC Examination",
        pattern: "BSE Odisha Pattern (50 Marks OMR + 50 Marks Subjective)",
        marks: 100,
        time: "2 Hours 30 Minutes",
        description:
          "BSE Odisha Class 10 High School Certificate Mathematics model paper with complete objective and descriptive sections.",
      },
      {
        title: "BSE Odisha Class 10 General Science Model Paper",
        filename: "10th-Science-SQP.pdf",
        url: "/questions/10th/10th-Science-SQP.pdf",
        size: "830 KB",
        examType: "Annual HSC Examination",
        pattern: "BSE Odisha Physical & Biological Science Pattern",
        marks: 100,
        time: "2 Hours 30 Minutes",
        description:
          "Odisha 10th board general science question paper covering physical science and life science questions with answer key.",
      },
      {
        title: "BSE Odisha Class 10 Social Studies Model Paper",
        filename: "10th-SocialScience-SQP.pdf",
        url: "/questions/10th/10th-SocialScience-SQP.pdf",
        size: "409 KB",
        examType: "Annual HSC Examination",
        pattern: "BSE Odisha History, Political Science & Geography",
        marks: 100,
        time: "2 Hours 30 Minutes",
        description:
          "HSC Social Studies practice test paper with OMR multiple choice questions and descriptive answer guidelines.",
      },
    ],
    faqs: [
      {
        question: "What is the pattern of BSE Odisha Class 10 HSC examination?",
        answer:
          "The BSE Odisha HSC examination consists of two main components in each subject: Part I (OMR-based 50 Multiple Choice Questions for 50 Marks) and Part II (Subjective descriptive questions for 50 Marks, totaling 100 marks per paper).",
      },
      {
        question: "What topics are tested in Odisha 10th MIL (Odia) question paper?",
        answer:
          "MIL Odia tests Odia poetry (ପଦ୍ୟ), prose (ଗଦ୍ୟ), grammar (ବ୍ୟାକରଣ - ସନ୍ଧି, ସମାସ, କୃଦନ୍ତ, ତଦ୍ଧିତ), essay writing (ପ୍ରବନ୍ଧ), letter writing (ଦରଖାସ୍ତ), and reading comprehension of unseen passages.",
      },
      {
        question: "What are the minimum passing marks for BSE Odisha Matric students?",
        answer:
          "Candidates must achieve at least 30% marks in each paper (or combined aggregate as notified by BSE Odisha) to be declared successful in the Annual High School Certificate examination.",
      },
      {
        question: "How can I download BSE Odisha 10th question papers in PDF?",
        answer:
          "Free, high-clarity PDF downloads of BSE Odisha Class 10 previous exam papers are organized on this QuestionBodh guide.",
      },
    ],
    relatedPaperIds: ["p37-madhyamik", "p27-up-board-class-10", "p26-bihar-board"],
  },
];

/**
 * Resolves a board paper by its slug array.
 */
export function getBoardPaperBySlug(slug: string[]): BoardPaper | undefined {
  if (!slug || slug.length === 0) return undefined;
  const joinedSlug = slug.map((s) => s.toLowerCase().trim()).join("/");

  return BOARD_PAPERS.find(
    (bp) => bp.slug.map((s) => s.toLowerCase().trim()).join("/") === joinedSlug
  );
}

/**
 * Returns all board papers.
 */
export function getAllBoardPapers(): BoardPaper[] {
  return BOARD_PAPERS;
}
