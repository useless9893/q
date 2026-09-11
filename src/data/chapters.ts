export interface ChapterFAQ {
  question: string;
  answer: string;
}

export interface Chapter {
  id: string;
  slug: string; // e.g. "suvira-story", "vibhu-kaka", "vinay-ke-pad", "binda-hindi", "baat-athani-ki", "springtime-a-la-carte"
  title: string;
  chapterName: string;
  author: string;
  subject: string;
  class: string;
  board: string;
  language: string;
  genre: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keywords: string[];
  totalCombinedVolume: number;
  difficulty: number;
  content: null;
  faqs: ChapterFAQ[];
  relatedChapterSlugs: string[];
}

export const CHAPTERS: Chapter[] = [
  {
    id: "p39-suvira-story",
    slug: "suvira-story",
    title: "Suvira Story",
    chapterName: "Suvira Story",
    author: "Manorama Jafa",
    subject: "English Literature",
    class: "Classes 7–9",
    board: "CBSE / State Board / ICSE",
    language: "English",
    genre: "Sports Fiction / Motivational Story",
    description:
      "Comprehensive question and answer guide for Suvira Story. Includes solved comprehension questions, character analysis of Suvira, plot summary, and important exam questions.",
    primaryKeyword: "suvira story questions and answers",
    secondaryKeywords: [
      "suvira story summary",
      "suvira story question answers class 8",
      "suvira character sketch",
      "suvira english lesson solutions",
    ],
    keywords: [
      "suvira story questions and answers",
      "suvira story summary",
      "suvira story question answers class 8",
      "suvira character sketch",
      "suvira english lesson solutions",
      "suvira story workbook answers",
    ],
    totalCombinedVolume: 246000,
    difficulty: 15,
    content: null,
    faqs: [
      {
        question: "What is the central theme of the Suvira story?",
        answer:
          "The central theme of Suvira Story revolves around perseverance, true sportsmanship, self-confidence, and rising above petty rivalry. It highlights that genuine success comes from dedication, disciplined effort, and inner resilience rather than arrogance or fear of competition.",
      },
      {
        question: "What character traits make Suvira an inspiring protagonist?",
        answer:
          "Suvira embodies quiet determination, humility, and extraordinary grit. Even when faced with self-doubt and formidable opponents, she remains focused on giving her personal best rather than being distracted by intimidation, demonstrating exemplary sporting spirit.",
      },
      {
        question: "What is the moral lesson conveyed in Suvira story?",
        answer:
          "The story teaches students that challenges and competitive rivalries should serve as stepping stones for personal growth. Victory achieved with humility and graceful acceptance of challenges defines true character.",
      },
      {
        question: "Where can I find solved extract-based questions for Suvira story?",
        answer:
          "QuestionBodh is preparing stanza-wise and extract-based reference questions with model answers, value points, and short-answer rubrics to be published directly on this page.",
      },
    ],
    relatedChapterSlugs: [
      "springtime-a-la-carte",
      "vibhu-kaka",
      "baat-athani-ki",
      "binda-hindi",
      "vinay-ke-pad",
    ],
  },
  {
    id: "p40-vibhu-kaka",
    slug: "vibhu-kaka",
    title: "Vibhu Kaka (विभू काका)",
    chapterName: "Vibhu Kaka",
    author: "Rameshwar Dayal Shrimali",
    subject: "Hindi Literature (हिंदी साहित्य)",
    class: "Classes 8–9",
    board: "CBSE / State Board / ICSE",
    language: "Hindi",
    genre: "Inspirational Story / प्रेरक कहानी",
    description:
      "विभू काका (Vibhu Kaka) पाठ के संपूर्ण प्रश्न और उत्तर। महत्वपूर्ण अभ्यास प्रश्न, संदर्भ सहित व्याख्या, विभू काका का चरित्र चित्रण एवं परीक्षा उपयोगी प्रश्न-उत्तर।",
    primaryKeyword: "vibhu kaka questions and answers",
    secondaryKeywords: [
      "vibhu kaka question answers in hindi",
      "vibhu kaka path ke prashn uttar",
      "vibhu kaka character sketch",
      "vibhu kaka summary in hindi",
    ],
    keywords: [
      "vibhu kaka questions and answers",
      "vibhu kaka question answers in hindi",
      "vibhu kaka path ke prashn uttar",
      "vibhu kaka character sketch",
      "vibhu kaka summary in hindi",
      "vibhu kaka class 8 hindi question answer",
    ],
    totalCombinedVolume: 246000,
    difficulty: 18,
    content: null,
    faqs: [
      {
        question: "विभू काका की जीवन शैली और सोच किस प्रकार अनुकरणीय है?",
        answer:
          "विभू काका उच्च शिक्षित कृषि वैज्ञानिक होने के बावजूद सादगी, श्रम की गरिमा और देशप्रेम के प्रतीक हैं। उन्होंने विदेशी सुख-सुविधाओं और धन-लिप्सा को त्यागकर अपने गांव के किसानों की भलाई और कृषि सुधार के लिए अपना जीवन समर्पित किया।",
      },
      {
        question: "विभू काका ने अमेरिका छोड़कर अपने गांव लौटना क्यों उचित समझा?",
        answer:
          "विभू काका का मानना था कि उनके ज्ञान और तकनीकी शिक्षा की सबसे अधिक आवश्यकता उनके अपने देश और गांव के गरीब किसानों को है। वे विदेशी धरती पर नौकरी करने के बजाय अपनी मातृभूमि की सेवा और मिट्टी से जुड़ाव को सर्वोपरि मानते थे।",
      },
      {
        question: "विभू काका पाठ का मुख्य संदेश क्या है?",
        answer:
          "यह पाठ छात्रों में सादगी, निःस्वार्थ सेवाभाव, पर्यावरण-सम्मत आधुनिक खेती और देशहित में कार्य करने की प्रेरणा जगाता है। यह सिखाता है कि सच्ची महानता पद या वैभव में नहीं, बल्कि जनसेवा में निहित है।",
      },
      {
        question: "विभू काका के चरित्र की प्रमुख विशेषताएं क्या हैं?",
        answer:
          "विभू काका अत्यंत विनम्र, दूरदर्शी, परिश्रमी और कर्तव्यनिष्ठ हैं। वे खादी पहनते हैं, स्वयं हल और कुदाल चलाते हैं और गांव के प्रत्येक व्यक्ति को आत्मनिर्भर बनाने के लिए तत्पर रहते हैं।",
      },
    ],
    relatedChapterSlugs: [
      "binda-hindi",
      "baat-athani-ki",
      "vinay-ke-pad",
      "suvira-story",
      "springtime-a-la-carte",
    ],
  },
  {
    id: "p41-vinay-ke-pad",
    slug: "vinay-ke-pad",
    title: "Vinay Ke Pad (विनय के पद)",
    chapterName: "Vinay Ke Pad",
    author: "Goswami Tulsidas (गोस्वामी तुलसीदास)",
    subject: "Hindi Poetry (हिंदी काव्य)",
    class: "Classes 9 & 10",
    board: "ICSE (Sahitya Sagar) / CBSE",
    language: "Hindi",
    genre: "Devotional Poetry / भक्ति काव्य",
    description:
      "विनय के पद (Vinay Ke Pad by Tulsidas) प्रश्न उत्तर एवं भावार्थ। ICSE साहित्य सागर एवं CBSE हिंदी के लिए पद्यांश आधारित प्रश्न, केंद्रीय भाव और महत्वपूर्ण प्रश्नोत्तरी।",
    primaryKeyword: "vinay ke pad question answers",
    secondaryKeywords: [
      "vinay ke pad question answer icse class 10",
      "tulsidas vinay ke pad bhavarth",
      "vinay ke pad workbook solutions",
      "vinay ke pad sahitya sagar answers",
    ],
    keywords: [
      "vinay ke pad question answers",
      "vinay ke pad question answer icse class 10",
      "tulsidas vinay ke pad bhavarth",
      "vinay ke pad workbook solutions",
      "vinay ke pad sahitya sagar answers",
      "vinay ke pad class 10 hindi padya",
    ],
    totalCombinedVolume: 165000,
    difficulty: 16,
    content: null,
    faqs: [
      {
        question: "विनय के पद में तुलसीदास जी ने प्रभु राम की किन विशेषताओं का वर्णन किया है?",
        answer:
          "तुलसीदास जी ने प्रभु श्री राम को पतित-पावन, दीनवत्सल, दयानिधि और अकारण करुणा करने वाला बताया है। वे बताते हैं कि प्रभु राम केवल निष्कपट प्रेम और अनन्य भक्ति के वशीभूत होते हैं, उन्हें किसी बाह्य आडंबर की आवश्यकता नहीं होती।",
      },
      {
        question: "'जाके प्रिय न राम बैदेही' पद का क्या आशय है?",
        answer:
          "इस पद का आशय यह है कि जिसे श्री राम और सीता जी प्रिय नहीं हैं, उसे करोड़ों शत्रुओं के समान त्याग देना चाहिए। उदाहरण स्वरूप तुलसीदास जी प्रह्लाद द्वारा पिता हिरण्यकशिपु, विभीषण द्वारा भाई रावण और भरत द्वारा माता कैकेयी के त्याग का उल्लेख करते हैं।",
      },
      {
        question: "तुलसीदास जी ने स्वयं को किस रूप में प्रभु के चरणों में समर्पित किया है?",
        answer:
          "तुलसीदास जी ने स्वयं को अत्यंत दीन-हीन और पापी मानकर प्रभु राम के चरणों में सर्वस्व समर्पण किया है। वे कहते हैं कि जिस प्रकार चातक पक्षी केवल स्वाति नक्षत्र की बूंद के लिए प्यासा रहता है, उसी प्रकार उनका मन भी केवल राम-कृपा का आकांक्षी है।",
      },
      {
        question: "ICSE साहित्य सागर में विनय के पद से किस प्रकार के प्रश्न पूछे जाते हैं?",
        answer:
          "बोर्ड परीक्षा में प्रायः पद्यांश आधारित संदर्भ सहित व्याख्या, कठिन शब्दों के अर्थ, तुलसीदास जी की अनन्य भक्ति भावना और विभिन्न दृष्टांतों (जैसे जटायु, शबरी, मारीच) के माध्यम से पूछे जाने वाले विश्लेषणात्मक प्रश्न आते हैं।",
      },
    ],
    relatedChapterSlugs: [
      "baat-athani-ki",
      "binda-hindi",
      "vibhu-kaka",
      "suvira-story",
      "springtime-a-la-carte",
    ],
  },
  {
    id: "p42-binda-hindi",
    slug: "binda-hindi",
    title: "Binda (बिंदा)",
    chapterName: "Binda",
    author: "Mahadevi Varma (महादेवी वर्मा)",
    subject: "Hindi Literature (हिंदी साहित्य)",
    class: "Classes 8 & 9",
    board: "CBSE / State Board / ICSE",
    language: "Hindi",
    genre: "Memoir / संस्मरण एवं रेखाचित्र",
    description:
      "महादेवी वर्मा रचित 'बिंदा' (Binda) पाठ के सभी महत्वपूर्ण प्रश्न और उत्तर। बिंदा का चरित्र चित्रण, विमुख बालपन का मार्मिक चित्रण, पाठ का सारांश एवं अभ्यास प्रश्न।",
    primaryKeyword: "binda hindi lesson questions and answers",
    secondaryKeywords: [
      "binda hindi chapter question answer",
      "mahadevi varma binda story question answers",
      "binda ka charitra chitran",
      "binda story summary in hindi",
    ],
    keywords: [
      "binda hindi lesson questions and answers",
      "binda hindi chapter question answer",
      "mahadevi varma binda story question answers",
      "binda ka charitra chitran",
      "binda story summary in hindi",
      "binda class 9 hindi chapter",
    ],
    totalCombinedVolume: 201000,
    difficulty: 17,
    content: null,
    faqs: [
      {
        question: "महादेवी वर्मा के संस्मरण 'बिंदा' का मुख्य कथ्य क्या है?",
        answer:
          "महादेवी वर्मा ने 'बिंदा' रेखाचित्र के माध्यम से तत्कालीन समाज में अनाथ बालिकाओं और सौतेली मां द्वारा किए जाने वाले अमानवीय व्यवहार व उपेक्षा की मार्मिक गाथा प्रस्तुत की है। यह बाल श्रम, बाल विवाह और असमय काल-कवलित होती मासूमियत का हृदयविदारक चित्रण है।",
      },
      {
        question: "बिंदा की सौतेली माँ का व्यवहार उसके प्रति कैसा था?",
        answer:
          "बिंदा की सौतेली माँ अत्यंत क्रूर और कठोर हृदय की थी। वह नन्हीं बिंदा से घर का सारा भारी काम करवाती थी, थोड़ा-सा भी काम बिगड़ने पर उसे बेरहमी से पीटती थी और भरपेट भोजन भी नहीं देती थी।",
      },
      {
        question: "बिंदा के चरित्र की कौन-सी बातें मन को छू जाती हैं?",
        answer:
          "इतनी प्रताड़ना सहने के बाद भी बिंदा में असीम सहनशीलता, भोलापन और दूसरों के प्रति अपनत्व था। वह लेखिका (महादेवी जी) के साथ खेलते समय भी अपनी पीड़ा को छुपाने का प्रयास करती थी।",
      },
      {
        question: "बिंदा पाठ के आधार पर तत्कालीन समाज में बालिकाओं की स्थिति पर प्रकाश डालिए।",
        answer:
          "पाठ से स्पष्ट होता है कि समाज में बालिकाओं, विशेषकर सौतेली या अनाथ कन्याओं को शिक्षा और स्नेह के अधिकार से वंचित रखा जाता था और उनकी भावनाओं की तनिक भी परवाह नहीं की जाती थी।",
      },
    ],
    relatedChapterSlugs: [
      "vibhu-kaka",
      "baat-athani-ki",
      "vinay-ke-pad",
      "suvira-story",
      "springtime-a-la-carte",
    ],
  },
  {
    id: "p43-baat-athani-ki",
    slug: "baat-athani-ki",
    title: "Baat Athani Ki (बात अठन्नी की)",
    chapterName: "Baat Athani Ki",
    author: "Sudarshan (सुदर्शन)",
    subject: "Hindi Literature (हिंदी साहित्य)",
    class: "Classes 9 & 10",
    board: "ICSE (Sahitya Sagar) / State Board",
    language: "Hindi",
    genre: "Realistic Fiction / सामाजिक व्यंग्य",
    description:
      "सुदर्शन रचित 'बात अठन्नी की' (Baat Athani Ki) पाठ के विस्तृत प्रश्न-उत्तर। ICSE साहित्य सागर कहानी के संदर्भ सहित व्याख्या, रसीला और रमज़ान का चरित्र चित्रण व संपूर्ण वर्कबुक हल।",
    primaryKeyword: "baat athani ki question answers",
    secondaryKeywords: [
      "baat athani ki icse class 10 questions and answers",
      "baat athani ki workbook answers",
      "rasila and ramzan character sketch",
      "baat athani ki summary in hindi",
    ],
    keywords: [
      "baat athani ki question answers",
      "baat athani ki icse class 10 questions and answers",
      "baat athani ki workbook answers",
      "rasila and ramzan character sketch",
      "baat athani ki summary in hindi",
      "baat athani ki sahitya sagar chapter 1",
    ],
    totalCombinedVolume: 90000,
    difficulty: 14,
    content: null,
    faqs: [
      {
        question: "'बात अठन्नी की' कहानी के माध्यम से लेखक ने किस सामाजिक कुरीति पर प्रहार किया है?",
        answer:
          "सुदर्शन जी ने इस कहानी में न्याय व्यवस्था के दोहरे मापदंड और समाज में व्याप्त रिश्वतखोरी व भ्रष्टाचार पर तीखा व्यंग्य किया है। समाज में बड़े-बड़े रिश्वतखोर सफेदपोश इज्जत की जिंदगी जीते हैं, जबकि मजबूरी में मात्र पचास पैसे की चोरी करने वाले गरीब को कठोर दंड मिलता है।",
      },
      {
        question: "रसीला ने इंजीनियर बाबू से अठन्नी क्यों चुराई थी?",
        answer:
          "रसीला के घर पर बच्चे बीमार थे और उसे पैसों की सख्त जरूरत थी। उसने रमज़ान से पांच रुपये उधार लिए थे। वेतन मिलने पर उसने साढ़े चार रुपये लौटा दिए, किंतु बची हुई अठन्नी (पचास पैसे) का कर्ज उतारने की नीयत से उसने मिठाई खरीदते समय अठन्नी बचा ली थी।",
      },
      {
        question: "शेख सलीमुद्दीन और इंजीनियर जगत सिंह के बीच क्या समानता थी?",
        answer:
          "दोनों ही उच्च पदों पर आसीन होकर भी भ्रष्ट और रिश्वतखोर थे। शेख साहब जिला मजिस्ट्रेट होकर भी न्याय की आड़ में रिश्वत लेते थे और इंजीनियर साहब भी सरकारी निर्माण कार्यों में भारी रिश्वत लेते थे, परंतु समाज में दोनों की प्रतिष्ठा थी।",
      },
      {
        question: "रमज़ान की टिप्पणी 'यह इंसाफ नहीं, अंधेर है' का क्या महत्व है?",
        answer:
          "रमज़ान की यह टिप्पणी पूरी कहानी का चरमोत्कर्ष है। यह वर्तमान कानूनी व्यवस्था की विडंबना को उजागर करती है, जहां गरीब का छोटा-सा अपराध क्षम्य नहीं होता, जबकि धनवानों के बड़े-बड़े अपराध कानून की पहुंच से बाहर रहते हैं।",
      },
    ],
    relatedChapterSlugs: [
      "vinay-ke-pad",
      "binda-hindi",
      "vibhu-kaka",
      "springtime-a-la-carte",
      "suvira-story",
    ],
  },
  {
    id: "p44-springtime-a-la-carte",
    slug: "springtime-a-la-carte",
    title: "Springtime à la Carte",
    chapterName: "Springtime à la Carte",
    author: "O. Henry",
    subject: "English Literature",
    class: "Classes 9–12",
    board: "ICSE / CBSE / State Board",
    language: "English",
    genre: "Classic Short Story / Romantic Realism",
    description:
      "Springtime à la Carte by O. Henry questions and answers. In-depth analysis, Sarah's typewriter menu story summary, extract questions, character sketch, and theme explanation.",
    primaryKeyword: "springtime a la carte questions and answers",
    secondaryKeywords: [
      "springtime a la carte summary",
      "springtime a la carte analysis",
      "o henry springtime a la carte question answers",
      "sarah and walter springtime a la carte",
    ],
    keywords: [
      "springtime a la carte questions and answers",
      "springtime a la carte summary",
      "springtime a la carte analysis",
      "o henry springtime a la carte question answers",
      "sarah and walter springtime a la carte",
      "springtime a la carte character sketch",
    ],
    totalCombinedVolume: 368000,
    difficulty: 20,
    content: null,
    faqs: [
      {
        question: "What is the surprise ending in O. Henry's 'Springtime à la Carte'?",
        answer:
          "The signature O. Henry twist occurs when Walter knocks on Sarah's door in New York City. He found her because while typing a restaurant bill of fare in tears, Sarah subconsciously typed 'Dearest Walter, with hard-boiled egg' instead of 'Dandelion greens with hard-boiled egg'. Walter ordered the dish and immediately recognized her unique typewriter font and teardrop smudge.",
      },
      {
        question: "How does Sarah's profession as a freelance typewriter drive the plot?",
        answer:
          "Sarah makes a living in her modest hall bedroom by typing menus for a high-end German restaurant (Schulenberg's). Her mechanical typing work becomes the emotional conduit through which her longing for Walter and memory of their springtime promise in the country is expressed.",
      },
      {
        question: "What role does the dandelion greens menu item play in reuniting Sarah and Walter?",
        answer:
          "Dandelion greens represent the arrival of spring and Sarah's pact with Walter made in a sunny farm meadow where he crowned her with dandelions. Seeing dandelion greens on the menu overwhelms her with grief, triggering the emotional slip-of-the-keys that leads Walter directly to her room.",
      },
      {
        question: "What are the key themes of 'Springtime à la Carte'?",
        answer:
          "The short story explores themes of genuine love prevailing against urban alienation, the poetic contrast between rural nature and harsh metropolitan life, and destiny working through everyday coincidences.",
      },
    ],
    relatedChapterSlugs: [
      "suvira-story",
      "baat-athani-ki",
      "vibhu-kaka",
      "binda-hindi",
      "vinay-ke-pad",
    ],
  },
];

/**
 * Returns a chapter by its slug.
 */
export function getChapterBySlug(slug: string): Chapter | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim();
  return CHAPTERS.find((c) => c.slug.toLowerCase() === clean);
}

/**
 * Returns all chapters.
 */
export function getAllChapters(): Chapter[] {
  return CHAPTERS;
}
