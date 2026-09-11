export interface UniversityFAQ {
  question: string;
  answer: string;
}

export interface UniversityLocation {
  city: string;
  state: string;
  country: string;
  address: string;
}

export interface University {
  id: string;
  slug: string; // "tripura-university", "thiruvalluvar-university", "lpu", "amu"
  name: string;
  shortName: string;
  title: string;
  description: string;
  location: UniversityLocation;
  universityType: string; // "Central University", "State University", "Private Autonomous"
  established: string;
  accreditation: string;
  courses: string[];
  departments: string[];
  examPattern: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keywords: string[];
  totalCombinedVolume: number;
  difficulty: number;
  content: null;
  faqs: UniversityFAQ[];
  relatedPaperIds: string[];
}

export const UNIVERSITIES: University[] = [
  {
    id: "univ-tripura-university",
    slug: "tripura-university",
    name: "Tripura University",
    shortName: "TU",
    title: "Tripura University Question Paper (Previous Year PDF & Model Papers)",
    description:
      "Download Tripura University previous year question papers in PDF format. Find undergraduate and postgraduate semester model papers for B.A, B.Sc, B.Com, and B.Tech under CBCS.",
    location: {
      city: "Agartala",
      state: "Tripura",
      country: "India",
      address: "Suryamaninagar, Agartala, Tripura 799022",
    },
    universityType: "Central University",
    established: "1987",
    accreditation: "UGC Recognized • NAAC Accredited B+",
    courses: [
      "B.A (Bachelor of Arts)",
      "B.Sc (Bachelor of Science)",
      "B.Com (Bachelor of Commerce)",
      "B.Tech (Engineering)",
      "M.A / M.Sc",
      "MBA / MCA",
      "B.Ed / LLB",
    ],
    departments: [
      "Faculty of Science & Technology",
      "Faculty of Arts & Commerce",
      "Department of Electrical Engineering",
      "Department of Computer Science & IT",
      "Department of Life Sciences",
    ],
    examPattern:
      "Choice Based Credit System (CBCS): Internal Assessment (20% to 30%) + End-Term Semester University Theory Examination (70% to 80%)",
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
      "tripura university exam routine and papers",
    ],
    totalCombinedVolume: 6120000,
    difficulty: 29,
    content: null,
    faqs: [
      {
        question: "How can I download Tripura University previous year question papers in PDF?",
        answer:
          "Tripura University semester exam question papers for B.A, B.Sc, B.Com, and professional courses can be downloaded directly from this page once verified. Links for CBCS odd and even semester papers are updated systematically.",
      },
      {
        question: "What is the examination pattern for Tripura University UG degree courses?",
        answer:
          "Tripura University follows the UGC Choice Based Credit System (CBCS) consisting of 6 semesters for 3-year undergraduate programs. Each course includes continuous internal evaluations, mid-term tests, and a comprehensive end-semester examination.",
      },
      {
        question: "Are solutions provided with Tripura University model question papers?",
        answer:
          "Model solutions, question weightages, and marking schemes curated by experienced university faculties are added alongside the question sets for core foundation papers.",
      },
    ],
    relatedPaperIds: ["p5-polytechnic-english", "p4-class-8-maths", "p2-class-9-bengali"],
  },
  {
    id: "univ-thiruvalluvar-university",
    slug: "thiruvalluvar-university",
    name: "Thiruvalluvar University",
    shortName: "TVU",
    title: "Thiruvalluvar University Question Paper (Tamil & Degree Papers)",
    description:
      "Download Thiruvalluvar University 1st year Tamil question papers and previous year semester papers. Covers 1st, 2nd, and 3rd year B.A, B.Sc, B.Com university exams with answer keys.",
    location: {
      city: "Vellore",
      state: "Tamil Nadu",
      country: "India",
      address: "Serkkadu, Vellore, Tamil Nadu 632115",
    },
    universityType: "State University",
    established: "2002",
    accreditation: "UGC Recognized • Approved by Govt. of Tamil Nadu",
    courses: [
      "B.A Tamil Literature (1st & 2nd Year)",
      "B.A English Literature",
      "B.Sc Mathematics",
      "B.Sc Computer Science",
      "B.Com (General & CA)",
      "M.A Tamil",
      "M.Sc & M.Com",
    ],
    departments: [
      "Department of Tamil",
      "Department of English",
      "Department of Mathematics",
      "Department of Chemistry & Physics",
      "Department of Commerce",
    ],
    examPattern:
      "Semester Scheme: Part I (Foundation Language Tamil/Hindi), Part II (English), Part III (Core & Allied Majors), Part IV (Skill-Based Electives). 75 Marks External + 25 Marks Internal.",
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
      "thiruvalluvar university vellore exam papers",
    ],
    totalCombinedVolume: 823000,
    difficulty: 23,
    content: null,
    faqs: [
      {
        question: "Where can I find Thiruvalluvar University 1st year Tamil question papers?",
        answer:
          "Right here on QuestionBodh. We curate semester question papers for Part I Foundation Tamil covering poetry (கவிதை), prose (உரைநடை), drama (நாடகம்), and history of Tamil literature (தமிழ் இலக்கிய வரலாறு).",
      },
      {
        question: "What is the passing mark for Thiruvalluvar University semester exams?",
        answer:
          "For undergraduate programs, students must score a minimum of 40% (30 out of 75 marks in the university external written exam) and an aggregate of 40% including internal assessments to pass.",
      },
      {
        question: "Does Thiruvalluvar University follow CBCS curriculum?",
        answer:
          "Yes, all affiliated colleges under Thiruvalluvar University adhere to the semester-based Choice Based Credit System prescribed by the Tamil Nadu State Council for Higher Education (TANSCHE).",
      },
    ],
    relatedPaperIds: ["p6-class-10-telugu", "p5-polytechnic-english", "p3-class-8-biology"],
  },
  {
    id: "univ-lpu",
    slug: "lpu",
    name: "Lovely Professional University (LPU)",
    shortName: "LPU",
    title: "LPU Question Papers (MTH 165, ECE 213, ECE 131 ETE Papers)",
    description:
      "Download LPU (Lovely Professional University) end-term exam question papers for MTH 165, ECE 213, ECE 131, and B.Tech engineering semester tests with detailed solutions.",
    location: {
      city: "Phagwara",
      state: "Punjab",
      country: "India",
      address: "Jalandhar - Delhi G.T. Road, Phagwara, Punjab 144411",
    },
    universityType: "Private Autonomous University",
    established: "2005",
    accreditation: "UGC Recognized • NAAC A++ Accredited • NIRF Top Ranked",
    courses: [
      "B.Tech (Computer Science & Engineering)",
      "B.Tech (Electronics & Communication - ECE)",
      "B.Tech (Mechanical & Civil Engineering)",
      "BCA / MCA / B.Sc IT",
      "B.Com / BBA / MBA",
      "B.Pharmacy & M.Tech",
    ],
    departments: [
      "School of Computer Science & Engineering",
      "School of Electronics & Electrical Engineering (ECE)",
      "Department of Mathematics & Applied Sciences",
      "Mittal School of Business",
      "School of Pharmaceutical Sciences",
    ],
    examPattern:
      "Mid-Term Exam (MTE / CA - 30% to 40%) + End-Term Examination (ETE - 50% to 60%) Objective MCQs and Subjective Analytical Problems",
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
      "lpu exam portal papers",
    ],
    totalCombinedVolume: 1460000,
    difficulty: 24,
    content: null,
    faqs: [
      {
        question: "What is MTH 165 at LPU and how can I prepare for it?",
        answer:
          "MTH 165 (Engineering Mathematics) is a foundational calculus, differential equations, and linear algebra course taken by first-year engineering students. Practicing past End Term Exam (ETE) papers is the proven way to master recurring step-by-step numerical questions.",
      },
      {
        question: "What are ECE 213 and ECE 131 courses at LPU?",
        answer:
          "ECE 131 covers Basic Electrical and Electronics Engineering concepts, while ECE 213 focuses on Analog Circuits and Semiconductor devices. Both require strong circuit diagram analysis and formula derivations.",
      },
      {
        question: "How are marks weighted in LPU End Term Examinations (ETE)?",
        answer:
          "The final course grade combines Continuous Assessment (quizzes, assignments, attendance), Mid-Term Exam (MTE), and the comprehensive End-Term Examination (ETE). ETE usually carries 50 to 60 marks with both objective and descriptive sections.",
      },
    ],
    relatedPaperIds: ["p5-polytechnic-english", "p8-iit-genius", "p4-class-8-maths"],
  },
  {
    id: "univ-amu",
    slug: "amu",
    name: "Aligarh Muslim University (AMU)",
    shortName: "AMU",
    title: "AMU Question Paper (Previous Year University & Class 11 Papers)",
    description:
      "Download Aligarh Muslim University (AMU) question papers for university degree examinations, Class 11 science and arts entrance, and annual board tests in PDF format.",
    location: {
      city: "Aligarh",
      state: "Uttar Pradesh",
      country: "India",
      address: "Aligarh, Uttar Pradesh 202002",
    },
    universityType: "Central University of National Importance",
    established: "1920",
    accreditation: "UGC Recognized • NAAC A+ Accredited • Institute of National Importance",
    courses: [
      "Class 11 Science & Arts (Senior Secondary)",
      "B.Tech (Zakir Husain College of Engg - ZHCET)",
      "B.Sc (Hons) & B.A (Hons)",
      "B.Com (Hons)",
      "M.Sc / M.A / MCA",
      "MBBS & BDS (JNMCH)",
    ],
    departments: [
      "Faculty of Science",
      "Zakir Husain College of Engineering & Technology",
      "Faculty of Arts & Social Sciences",
      "Faculty of Commerce",
      "Directorate of Secondary Schools",
    ],
    examPattern:
      "Annual School Board Examinations (Senior Secondary) + University Semester Examinations (Internal Sessional 30% + External End-Semester 70%)",
    primaryKeyword: "amu question paper",
    secondaryKeywords: [
      "amu question paper 2019",
      "previous year question paper of amu class 11",
      "amu last year question paper of class 11 science",
      "amu entrance question paper",
    ],
    keywords: [
      "amu question paper",
      "amu question paper 2019",
      "previous year question paper of amu class 11",
      "amu last year question paper of class 11 science",
      "amu entrance question paper",
      "amu btech previous year papers",
    ],
    totalCombinedVolume: 832000,
    difficulty: 26,
    content: null,
    faqs: [
      {
        question: "How can I get previous year AMU question papers?",
        answer:
          "You can access verified AMU previous year question papers for Class 11 Senior Secondary and undergraduate semester examinations right on QuestionBodh with section-by-section breakdowns.",
      },
      {
        question: "What is the pattern of AMU Class 11 Science question paper?",
        answer:
          "The AMU Class 11 Science exam consists of 100 objective questions testing Science (Physics, Chemistry, Life Sciences), Mathematics, General Knowledge, and Indo-Islamic Culture.",
      },
      {
        question: "Does AMU offer question papers with answer keys?",
        answer:
          "Yes, verified answer keys and step-by-step solutions are added alongside the question sets to help students evaluate their practice test scores.",
      },
    ],
    relatedPaperIds: ["p8-iit-genius", "p4-class-8-maths", "p9-class-6-science"],
  },

  // =========================================================================
  // P50: /university/nagpur-university
  // Primary Keyword: "nagpur university question papers bsc" (135K vol)
  // =========================================================================
  {
    id: "p50-nagpur-university",
    slug: "nagpur-university",
    name: "Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)",
    shortName: "RTMNU",
    title: "Nagpur University Question Papers (RTMNU B.Sc, B.Com & Engineering)",
    description:
      "Download Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU) previous year question papers in PDF. Access B.Sc, B.A, B.Com, and B.E summer and winter semester question papers with model answers.",
    location: {
      city: "Nagpur",
      state: "Maharashtra",
      country: "India",
      address: "Chhatrapati Shivaji Maharaj Administrative Premises, Ravindranath Tagore Marg, Nagpur 440001",
    },
    universityType: "State Public University",
    established: "1923",
    accreditation: "UGC Recognized • NAAC Accredited A Grade",
    courses: [
      "B.Sc (Physics, Chemistry, Mathematics, Botany, Zoology, Computer Science)",
      "B.Com & M.Com",
      "B.A (Humanities & Social Sciences)",
      "B.E / B.Tech (Engineering & Technology)",
      "M.Sc (Pure & Applied Sciences)",
      "B.Pharm & MBA",
    ],
    departments: [
      "Faculty of Science & Technology",
      "Faculty of Commerce & Management",
      "Faculty of Humanities",
      "Faculty of Interdisciplinary Studies",
    ],
    examPattern:
      "Semester Pattern under CBCS: Continuous Internal Evaluation (20 Marks) + End Semester University Theory Examination (80 Marks). Conducted biannually in Summer and Winter sessions.",
    primaryKeyword: "nagpur university question papers bsc",
    secondaryKeywords: [
      "rtmnu question papers bsc 1st sem",
      "nagpur university previous year question papers",
      "rtmnu summer exam question paper pdf",
      "nagpur university bsc chemistry question paper",
    ],
    keywords: [
      "nagpur university question papers bsc",
      "rtmnu question papers bsc 1st sem",
      "nagpur university previous year question papers",
      "rtmnu summer exam question paper pdf",
      "nagpur university bsc chemistry question paper",
      "rtmnu old question papers download",
      "nagpur university question papers bcom",
    ],
    totalCombinedVolume: 135000,
    difficulty: 22,
    content: null,
    faqs: [
      {
        question: "How can I download RTMNU Nagpur University B.Sc question papers in PDF?",
        answer:
          "QuestionBodh compiles official previous year question papers for RTMNU B.Sc Semesters 1 through 6 across Physics, Chemistry, Mathematics, and Life Sciences with clear PDF downloads.",
      },
      {
        question: "What is the examination scheme for B.Sc at Nagpur University?",
        answer:
          "Under the CBCS semester system, each theory course carries 100 marks (80 marks external university written exam + 20 marks internal college assessment). Practicals carry 50 marks per subject.",
      },
      {
        question: "When does RTMNU conduct Summer and Winter examinations?",
        answer:
          "Winter examinations are held in October/November (Odd Semesters 1, 3, 5), while Summer examinations take place in March/April/May (Even Semesters 2, 4, 6).",
      },
      {
        question: "Are previous year question papers useful for RTMNU exams?",
        answer:
          "Yes, approximately 50-60% of question types and standard theorems in Mathematics, physics derivations, and chemistry mechanisms recur from the past 5 examination cycles.",
      },
    ],
    relatedPaperIds: ["univ-tripura-university", "univ-amu", "p5-polytechnic-english"],
  },
];

/**
 * Resolves a university by its slug.
 */
export function getUniversityBySlug(slug: string): University | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim();
  return UNIVERSITIES.find((u) => u.slug.toLowerCase() === clean);
}

/**
 * Returns all universities.
 */
export function getAllUniversities(): University[] {
  return UNIVERSITIES;
}
