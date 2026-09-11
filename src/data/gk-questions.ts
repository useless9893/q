export type GKCategory = "History" | "Geography" | "Science" | "Current Affairs";
export type GKLanguage = "english" | "hindi" | "en" | "hi";

export interface GKQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: number; // 0-indexed: 0, 1, 2, or 3
  category: GKCategory;
  language: GKLanguage;
  explanation: string;
}

export const GK_QUESTIONS: GKQuestion[] = [
  // ==========================================
  // ENGLISH - HISTORY (10 Questions)
  // ==========================================
  {
    id: "en-hist-1",
    question: "Who was the first Governor-General of independent India?",
    options: [
      "Lord Mountbatten",
      "C. Rajagopalachari",
      "Dr. Rajendra Prasad",
      "Jawaharlal Nehru",
    ],
    correctAnswer: 0,
    category: "History",
    language: "english",
    explanation:
      "Lord Mountbatten served as the first Governor-General of independent India from August 1947 to June 1948. C. Rajagopalachari succeeded him as the first and only Indian Governor-General.",
  },
  {
    id: "en-hist-2",
    question: "The Indus Valley Civilization port city discovered in Gujarat is:",
    options: ["Harappa", "Kalibangan", "Lothal", "Mohenjo-daro"],
    correctAnswer: 2,
    category: "History",
    language: "english",
    explanation:
      "Lothal was one of the southernmost cities of the ancient Indus Valley Civilization, located in the modern state of Gujarat. It possessed the world's earliest known tidal dockyard.",
  },
  {
    id: "en-hist-3",
    question: "In which year was the historic Battle of Plassey fought?",
    options: ["1757", "1764", "1857", "1761"],
    correctAnswer: 0,
    category: "History",
    language: "english",
    explanation:
      "The Battle of Plassey took place on 23 June 1757. British forces led by Robert Clive defeated the Nawab of Bengal, Siraj-ud-Daulah, laying the foundation of British dominion in India.",
  },
  {
    id: "en-hist-4",
    question: "Who authored the ancient Indian political treatise 'Arthashastra'?",
    options: ["Megasthenes", "Chanakya (Kautilya)", "Banabhatta", "Kalidasa"],
    correctAnswer: 1,
    category: "History",
    language: "english",
    explanation:
      "Arthashastra was authored by Chanakya (also known as Kautilya or Vishnugupta), who was the chief advisor and prime minister to Emperor Chandragupta Maurya.",
  },
  {
    id: "en-hist-5",
    question: "The famous 'Dandi March' led by Mahatma Gandhi was launched in which year?",
    options: ["1920", "1930", "1942", "1919"],
    correctAnswer: 1,
    category: "History",
    language: "english",
    explanation:
      "The Dandi March (Salt Satyagraha) began on 12 March 1930 from Sabarmati Ashram and concluded on 6 April 1930 at Dandi, challenging the British salt monopoly.",
  },
  {
    id: "en-hist-6",
    question: "Which Mughal Emperor abolished the Jizya tax on non-Muslim subjects in 1564?",
    options: ["Babur", "Humayun", "Akbar", "Shah Jahan"],
    correctAnswer: 2,
    category: "History",
    language: "english",
    explanation:
      "Emperor Akbar pursued an inclusive policy of religious tolerance (Sulh-i-kul) and abolished the Jizya tax in 1564, though it was later re-imposed by Aurangzeb in 1679.",
  },
  {
    id: "en-hist-7",
    question: "Who was the founder of the Maurya Empire in ancient India?",
    options: ["Ashoka the Great", "Bindusara", "Chandragupta Maurya", "Brihadratha"],
    correctAnswer: 2,
    category: "History",
    language: "english",
    explanation:
      "Chandragupta Maurya founded the Maurya Empire in 322 BCE with the strategic mentorship of Chanakya, overthrowing the Nanda Dynasty.",
  },
  {
    id: "en-hist-8",
    question: "The slogan 'Swaraj is my birthright and I shall have it' was proclaimed by:",
    options: [
      "Subhash Chandra Bose",
      "Bal Gangadhar Tilak",
      "Bhagat Singh",
      "Lala Lajpat Rai",
    ],
    correctAnswer: 1,
    category: "History",
    language: "english",
    explanation:
      "Bal Gangadhar Tilak, acclaimed as 'Lokmanya', gave this inspiring clarion call during India's national freedom movement to awaken political self-determination.",
  },
  {
    id: "en-hist-9",
    question: "The First Battle of Panipat was fought in 1526 between Babur and:",
    options: ["Ibrahim Lodi", "Rana Sanga", "Hem Chandra Vikramaditya", "Sher Shah Suri"],
    correctAnswer: 0,
    category: "History",
    language: "english",
    explanation:
      "Babur defeated Ibrahim Lodi, the Sultan of Delhi, at the First Battle of Panipat on 21 April 1526, marking the founding of the Mughal Empire in northern India.",
  },
  {
    id: "en-hist-10",
    question: "Who was the permanent President of the Constituent Assembly of India?",
    options: [
      "Dr. B.R. Ambedkar",
      "Dr. Rajendra Prasad",
      "Dr. Sachchidananda Sinha",
      "Jawaharlal Nehru",
    ],
    correctAnswer: 1,
    category: "History",
    language: "english",
    explanation:
      "Dr. Rajendra Prasad was elected permanent President of the Constituent Assembly on 11 December 1946. Dr. B.R. Ambedkar was Chairman of the Drafting Committee.",
  },

  // ==========================================
  // ENGLISH - GEOGRAPHY (10 Questions)
  // ==========================================
  {
    id: "en-geo-1",
    question: "Which river is often referred to as the 'Dakshin Ganga' (Ganges of the South)?",
    options: ["Krishna", "Godavari", "Cauvery", "Narmada"],
    correctAnswer: 1,
    category: "Geography",
    language: "english",
    explanation:
      "The Godavari River is called 'Dakshin Ganga' or 'Vridha Ganga' due to its large drainage basin, cultural significance, and length (1,465 km), making it the second longest river in India.",
  },
  {
    id: "en-geo-2",
    question: "The Palk Strait separates India from which neighboring nation?",
    options: ["Maldives", "Sri Lanka", "Bangladesh", "Myanmar"],
    correctAnswer: 1,
    category: "Geography",
    language: "english",
    explanation:
      "The Palk Strait lies between the Tamil Nadu state of India and the Jaffna District of the Northern Province of Sri Lanka.",
  },
  {
    id: "en-geo-3",
    question: "Which is the highest mountain peak situated entirely in India?",
    options: ["K2 (Mount Godwin-Austen)", "Kangchenjunga", "Nanda Devi", "Kamet"],
    correctAnswer: 1,
    category: "Geography",
    language: "english",
    explanation:
      "Kangchenjunga (8,586 m), located on the Sikkim-Nepal border, is the highest peak administered by India. Nanda Devi (7,816 m) is the highest peak located entirely within Indian territory.",
  },
  {
    id: "en-geo-4",
    question: "Majuli, the world's largest inhabited river island, is located on which river?",
    options: ["Ganga", "Brahmaputra", "Indus", "Mahanadi"],
    correctAnswer: 1,
    category: "Geography",
    language: "english",
    explanation:
      "Majuli is a picturesque fluvial river island formed by the Brahmaputra River and its anabranch Kherkutia Xuti in Assam, recognized as the world's largest river island by Guinness World Records.",
  },
  {
    id: "en-geo-5",
    question: "Which Indian state shares international borders with three different countries?",
    options: ["Sikkim", "Assam", "Uttarakhand", "Punjab"],
    correctAnswer: 0,
    category: "Geography",
    language: "english",
    explanation:
      "Sikkim shares international borders with Nepal to the west, China (Tibet Autonomous Region) to the north and east, and Bhutan to the southeast.",
  },
  {
    id: "en-geo-6",
    question: "The Tropic of Cancer passes through how many Indian states?",
    options: ["6 States", "7 States", "8 States", "9 States"],
    correctAnswer: 2,
    category: "Geography",
    language: "english",
    explanation:
      "The Tropic of Cancer (23.5° N) passes through 8 Indian states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.",
  },
  {
    id: "en-geo-7",
    question: "Which water body lies directly to the east of the Indian peninsula?",
    options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean", "Red Sea"],
    correctAnswer: 1,
    category: "Geography",
    language: "english",
    explanation:
      "The Bay of Bengal lies to the east of India, while the Arabian Sea borders the west, and the Indian Ocean lies to the south.",
  },
  {
    id: "en-geo-8",
    question: "The Jog Falls (Gersoppa), one of India's tallest waterfalls, is on which river?",
    options: ["Sharavathi", "Periyar", "Tungabhadra", "Netravati"],
    correctAnswer: 0,
    category: "Geography",
    language: "english",
    explanation:
      "Jog Falls is situated on the Sharavathi River in the Western Ghats of Shimoga district, Karnataka, with an impressive vertical plunge drop of 253 meters.",
  },
  {
    id: "en-geo-9",
    question: "What is the primary soil type covering the largest land area in India?",
    options: ["Black Soil (Regur)", "Alluvial Soil", "Red & Yellow Soil", "Laterite Soil"],
    correctAnswer: 1,
    category: "Geography",
    language: "english",
    explanation:
      "Alluvial soil covers approximately 40% of India's total landmass, predominantly deposited across the vast Indo-Gangetic and Brahmaputra river plains.",
  },
  {
    id: "en-geo-10",
    question: "Which pass connects Srinagar to Leh across the Great Himalayan range?",
    options: ["Rohtang Pass", "Nathu La", "Zoji La", "Shipki La"],
    correctAnswer: 2,
    category: "Geography",
    language: "english",
    explanation:
      "Zoji La is a strategic high mountain pass located at an elevation of 3,528 m on National Highway 1, providing a vital vehicular link between Kashmir Valley and Ladakh.",
  },

  // ==========================================
  // ENGLISH - SCIENCE (10 Questions)
  // ==========================================
  {
    id: "en-sci-1",
    question: "Which organelle is universally termed the 'Powerhouse of the Cell'?",
    options: ["Ribosome", "Nucleus", "Mitochondria", "Golgi Apparatus"],
    correctAnswer: 2,
    category: "Science",
    language: "english",
    explanation:
      "Mitochondria generate most of the chemical energy required by the cell in the form of adenosine triphosphate (ATP) molecules through cellular respiration.",
  },
  {
    id: "en-sci-2",
    question: "What is the chemical formula for ordinary table salt?",
    options: ["NaHCO₃", "NaCl", "KCl", "CaCl₂"],
    correctAnswer: 1,
    category: "Science",
    language: "english",
    explanation:
      "Table salt is composed of Sodium Chloride (NaCl), formed by ionic bonding between sodium cations and chloride anions in a 1:1 stoichiometric ratio.",
  },
  {
    id: "en-sci-3",
    question: "Which gas is primarily responsible for the greenhouse warming effect on Earth?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
    correctAnswer: 1,
    category: "Science",
    language: "english",
    explanation:
      "Carbon dioxide (CO₂), along with water vapor and methane, traps infrared thermal radiation emitted by Earth's surface, driving the greenhouse phenomenon.",
  },
  {
    id: "en-sci-4",
    question: "What is the speed of light in vacuum?",
    options: [
      "3 × 10⁸ m/s",
      "3 × 10⁶ m/s",
      "3 × 10¹⁰ m/s",
      "3 × 10⁵ m/s",
    ],
    correctAnswer: 0,
    category: "Science",
    language: "english",
    explanation:
      "The exact speed of light in vacuum is defined as 299,792,458 meters per second, standardly approximated in physics as 3 × 10⁸ m/s.",
  },
  {
    id: "en-sci-5",
    question: "Which blood group is universally known as the 'Universal Donor'?",
    options: ["AB Positive", "O Negative", "A Positive", "B Negative"],
    correctAnswer: 1,
    category: "Science",
    language: "english",
    explanation:
      "O negative (O-) red blood cells lack A, B, and Rh surface antigens, allowing them to be safely transfused to recipients of any ABO and Rh blood group.",
  },
  {
    id: "en-sci-6",
    question: "Sound waves cannot travel through which of the following media?",
    options: ["Water", "Steel", "Air", "Vacuum"],
    correctAnswer: 3,
    category: "Science",
    language: "english",
    explanation:
      "Sound is a mechanical longitudinal wave that requires a physical material medium with elastic particles to propagate. It cannot transmit through a vacuum.",
  },
  {
    id: "en-sci-7",
    question: "What is the pH value of pure distilled neutral water at 25°C?",
    options: ["5", "7", "9", "0"],
    correctAnswer: 1,
    category: "Science",
    language: "english",
    explanation:
      "At 25°C, pure water has equal concentrations of hydrogen (H⁺) and hydroxide (OH⁻) ions (10⁻⁷ mol/L), yielding a neutral pH of exactly 7.",
  },
  {
    id: "en-sci-8",
    question: "Which pigment gives human skin, hair, and iris their natural coloration?",
    options: ["Keratin", "Melanin", "Hemoglobin", "Carotene"],
    correctAnswer: 1,
    category: "Science",
    language: "english",
    explanation:
      "Melanin is a biological pigment produced by melanocyte cells in the epidermis that protects human skin cells from damaging ultraviolet (UV) solar radiation.",
  },
  {
    id: "en-sci-9",
    question: "Which metal is liquid at standard room temperature and pressure?",
    options: ["Sodium", "Mercury", "Gallium", "Lead"],
    correctAnswer: 1,
    category: "Science",
    language: "english",
    explanation:
      "Mercury (chemical symbol Hg) has a freezing point of -38.83°C, remaining in a liquid state under standard ambient room temperature conditions.",
  },
  {
    id: "en-sci-10",
    question: "Which vitamin is synthesized in human skin upon exposure to sunlight?",
    options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
    correctAnswer: 2,
    category: "Science",
    language: "english",
    explanation:
      "Vitamin D3 (cholecalciferol) is photosynthesized in the dermal layers when 7-dehydrocholesterol reacts photochemically with solar ultraviolet-B (UVB) rays.",
  },

  // ==========================================
  // HINDI - HISTORY (10 Questions)
  // ==========================================
  {
    id: "hi-hist-1",
    question: "स्वतंत्र भारत के प्रथम भारतीय गवर्नर जनरल कौन थे?",
    options: [
      "लॉर्ड माउंटबेटन",
      "चक्रवर्ती राजगोपालाचारी",
      "डॉ. राजेंद्र प्रसाद",
      "जवाहरलाल नेहरू",
    ],
    correctAnswer: 1,
    category: "History",
    language: "hi",
    explanation:
      "चक्रवर्ती राजगोपालाचारी (राजाजी) स्वतंत्र भारत के प्रथम और एकमात्र भारतीय गवर्नर जनरल थे। उन्होंने जून 1948 से जनवरी 1950 तक इस पद का निर्वहन किया।",
  },
  {
    id: "hi-hist-2",
    question: "सिंधु घाटी सभ्यता का प्रसिद्ध बंदरगाह नगर 'लोथल' किस राज्य में स्थित है?",
    options: ["राजस्थान", "गुजरात", "पंजाब", "हरियाणा"],
    correctAnswer: 1,
    category: "History",
    language: "hi",
    explanation:
      "लोथल प्राचीन सिंधु घाटी सभ्यता का एक प्रमुख बंदरगाह शहर था, जो गुजरात के भाल क्षेत्र में भोगवा नदी के तट पर स्थित है।",
  },
  {
    id: "hi-hist-3",
    question: "प्रसिद्ध 'प्लासी का युद्ध' किस वर्ष लड़ा गया था?",
    options: ["1757 ई.", "1764 ई.", "1857 ई.", "1761 ई."],
    correctAnswer: 0,
    category: "History",
    language: "hi",
    explanation:
      "प्लासी का ऐतिहासिक युद्ध 23 जून 1757 को बंगाल के नवाब सिराजुद्दौला और ईस्ट इंडिया कंपनी के रॉबर्ट क्लाइव की सेनाओं के मध्य लड़ा गया था।",
  },
  {
    id: "hi-hist-4",
    question: "प्राचीन भारतीय राजनीतिक ग्रंथ 'अर्थशास्त्र' के रचयिता कौन थे?",
    options: ["मेगास्थनीज", "चाणक्य (कौटिल्य)", "बाणभट्ट", "कालिदास"],
    correctAnswer: 1,
    category: "History",
    language: "hi",
    explanation:
      "अर्थशास्त्र की रचना मौर्य साम्राज्य के प्रधानमंत्री आचार्य चाणक्य (विष्णुगुप्त/कौटिल्य) ने की थी। यह राजनीति, अर्थनीति और सैन्य रणनीति का अप्रतिम ग्रंथ है।",
  },
  {
    id: "hi-hist-5",
    question: "महात्मा गांधी जी ने प्रसिद्ध 'दांडी यात्रा' किस वर्ष प्रारंभ की थी?",
    options: ["1920", "1930", "1942", "1919"],
    correctAnswer: 1,
    category: "History",
    language: "hi",
    explanation:
      "दांडी मार्च 12 मार्च 1930 को साबरमती आश्रम से प्रारंभ हुआ और 6 अप्रैल 1930 को दांडी पहुंचकर गांधी जी ने नमक कानून तोड़ा था।",
  },
  {
    id: "hi-hist-6",
    question: "किस मुगल शासक ने 1564 ईस्वी में गैर-मुस्लिमों पर लगने वाला 'जजिया कर' समाप्त किया था?",
    options: ["बाबर", "हुमायूँ", "अकबर", "शाहजहाँ"],
    correctAnswer: 2,
    category: "History",
    language: "hi",
    explanation:
      "मुगल सम्राट अकबर ने अपनी सुलह-ए-कुल (धार्मिक सहिष्णुता) की नीति के तहत 1564 में गैर-मुस्लिम प्रजा से वसूला जाने वाला जजिया कर समाप्त किया था।",
  },
  {
    id: "hi-hist-7",
    question: "मौर्य साम्राज्य की स्थापना किसने की थी?",
    options: ["सम्राट अशोक", "बिंदुसार", "चंद्रगुप्त मौर्य", "बृहद्रथ"],
    correctAnswer: 2,
    category: "History",
    language: "hi",
    explanation:
      "चंद्रगुप्त मौर्य ने आचार्य चाणक्य की सहायता से 322 ईसा पूर्व में नंद वंश के अंतिम शासक धनानंद को पराजित कर मौर्य साम्राज्य की स्थापना की थी।",
  },
  {
    id: "hi-hist-8",
    question: "'स्वराज मेरा जन्मसिद्ध अधिकार है और मैं इसे लेकर रहूंगा' यह नारा किसने दिया था?",
    options: [
      "सुभाष चंद्र बोस",
      "बाल गंगाधर तिलक",
      "भगत सिंह",
      "लाला लाजपत राय",
    ],
    correctAnswer: 1,
    category: "History",
    language: "hi",
    explanation:
      "लोकमान्य बाल गंगाधर तिलक ने भारतीय स्वतंत्रता संग्राम के दौरान स्वराज की मांग को जन-आंदोलन बनाने के लिए यह ऐतिहासिक नारा दिया था।",
  },
  {
    id: "hi-hist-9",
    question: "पानीपत की प्रथम लड़ाई (1526 ई.) में बाबर ने किसे पराजित किया था?",
    options: ["इब्राहिम लोदी", "राणा सांगा", "हेमू विक्रमादित्य", "शेरशाह सूरी"],
    correctAnswer: 0,
    category: "History",
    language: "hi",
    explanation:
      "21 अप्रैल 1526 को पानीपत के पहले युद्ध में बाबर ने दिल्ली सल्तनत के सुल्तान इब्राहिम लोदी को हराकर भारत में मुगल साम्राज्य की नींव रखी थी।",
  },
  {
    id: "hi-hist-10",
    question: "भारत की संविधान सभा के स्थायी अध्यक्ष कौन निर्वाचित हुए थे?",
    options: [
      "डॉ. बी.आर. आंबेडकर",
      "डॉ. राजेंद्र प्रसाद",
      "डॉ. सच्चिदानंद सिन्हा",
      "जवाहरलाल नेहरू",
    ],
    correctAnswer: 1,
    category: "History",
    language: "hi",
    explanation:
      "11 दिसंबर 1946 को डॉ. राजेंद्र प्रसाद को संविधान सभा का स्थायी अध्यक्ष चुना गया था। डॉ. बी.आर. आंबेडकर प्रारूप समिति के अध्यक्ष थे।",
  },

  // ==========================================
  // HINDI - GEOGRAPHY (10 Questions)
  // ==========================================
  {
    id: "hi-geo-1",
    question: "किस नदी को 'दक्षिण गंगा' अथवा 'वृद्ध गंगा' के उपनाम से जाना जाता है?",
    options: ["कृष्णा", "गोदावरी", "कावेरी", "नर्मदा"],
    correctAnswer: 1,
    category: "Geography",
    language: "hi",
    explanation:
      "गोदावरी नदी अपनी विशाल लंबाई (1,465 किमी) और विस्तृत अपवाह तंत्र के कारण 'दक्षिण गंगा' कही जाती है। यह प्रायद्वीपीय भारत की सबसे लंबी नदी है।",
  },
  {
    id: "hi-geo-2",
    question: "पाक जलडमरूमध्य (Palk Strait) भारत को किस पड़ोसी देश से अलग करता है?",
    options: ["मालदीव", "श्रीलंका", "बांग्लादेश", "म्यांमार"],
    correctAnswer: 1,
    category: "Geography",
    language: "hi",
    explanation:
      "पाक जलडमरूमध्य तमिलनाडु (भारत) और जाफना प्रायद्वीप (श्रीलंका) के बीच स्थित एक संकीर्ण जलमार्ग है जो दोनों देशों को भौगोलिक रूप से अलग करता है।",
  },
  {
    id: "hi-geo-3",
    question: "पूर्णतः भारत की भौगोलिक सीमा में स्थित सर्वोच्च पर्वत शिखर कौन-सा है?",
    options: ["के-2 (गॉडविन ऑस्टिन)", "कंचनजंघा", "नंदा देवी", "कामेत"],
    correctAnswer: 2,
    category: "Geography",
    language: "hi",
    explanation:
      "नंदा देवी (7,816 मीटर) भारत के उत्तराखंड राज्य में पूर्णतः स्थित देश का सर्वोच्च पर्वत शिखर है, जबकि कंचनजंघा भारत-नेपाल सीमा पर स्थित है।",
  },
  {
    id: "hi-geo-4",
    question: "विश्व का सबसे बड़ा नदी द्वीप 'माजुली' किस नदी पर स्थित है?",
    options: ["गंगा", "ब्रह्मपुत्र", "सिंधु", "महानदी"],
    correctAnswer: 1,
    category: "Geography",
    language: "hi",
    explanation:
      "माजुली द्वीप असम में ब्रह्मपुत्र नदी के मध्य स्थित है। यह विश्व का सबसे बड़ा आबाद नदी द्वीप है जिसे भारत का पहला द्वीपीय जिला भी घोषित किया गया है।",
  },
  {
    id: "hi-geo-5",
    question: "भारत का कौन-सा राज्य तीन अलग-अलग देशों (नेपाल, भूटान, चीन) के साथ अंतरराष्ट्रीय सीमा साझा करता है?",
    options: ["सिक्किम", "असम", "उत्तराखंड", "अरुणाचल प्रदेश"],
    correctAnswer: 0,
    category: "Geography",
    language: "hi",
    explanation:
      "सिक्किम पश्चिम में नेपाल, उत्तर एवं पूर्व में चीन (तिब्बत) तथा दक्षिण-पूर्व में भूटान के साथ अंतरराष्ट्रीय सीमाएं बनाता है।",
  },
  {
    id: "hi-geo-6",
    question: "कर्क रेखा (23.5° उत्तरी अक्षांश) भारत के कितने राज्यों से होकर गुजरती है?",
    options: ["6 राज्य", "7 राज्य", "8 राज्य", "9 राज्य"],
    correctAnswer: 2,
    category: "Geography",
    language: "hi",
    explanation:
      "कर्क रेखा भारत के 8 राज्यों: गुजरात, राजस्थान, मध्य प्रदेश, छत्तीसगढ़, झारखंड, पश्चिम बंगाल, त्रिपुरा और मिजोरम से होकर गुजरती है।",
  },
  {
    id: "hi-geo-7",
    question: "भारतीय प्रायद्वीप के पूर्व में कौन-सा विशाल जलाशय स्थित है?",
    options: ["अरब सागर", "बंगाल की खाड़ी", "हिंद महासागर", "लाल सागर"],
    correctAnswer: 1,
    category: "Geography",
    language: "hi",
    explanation:
      "भारत के पूर्व में बंगाल की खाड़ी, पश्चिम में अरब सागर तथा दक्षिण में हिंद महासागर स्थित है।",
  },
  {
    id: "hi-geo-8",
    question: "भारत का प्रसिद्ध 'जोग जलप्रपात' (गेरसप्पा) किस नदी पर स्थित है?",
    options: ["शरावती नदी", "पेरियार नदी", "तुंगभद्रा नदी", "कावेरी नदी"],
    correctAnswer: 0,
    category: "Geography",
    language: "hi",
    explanation:
      "जोग जलप्रपात कर्नाटक के शिमोगा जिले में शरावती नदी पर स्थित है। यह 253 मीटर की ऊंचाई से गिरकर चार धाराओं (राजा, रोअरर, रॉकेट, रानी) में विभाजित होता है।",
  },
  {
    id: "hi-geo-9",
    question: "भारत के सर्वाधिक भू-भाग पर किस प्रकार की मिट्टी पाई जाती है?",
    options: ["काली मिट्टी (रेगुर)", "जलोढ़ मिट्टी", "लाल व पीली मिट्टी", "लैटेराइट मिट्टी"],
    correctAnswer: 1,
    category: "Geography",
    language: "hi",
    explanation:
      "जलोढ़ मिट्टी (Alluvial Soil) भारत के कुल क्षेत्रफल के लगभग 40% भाग पर फैली हुई है, जो उत्तर भारत के विशाल मैदानों और तटीय क्षेत्रों में नदियों द्वारा लाई गई है।",
  },
  {
    id: "hi-geo-10",
    question: "श्रीनगर को लेह से जोड़ने वाला प्रमुख रणनीतिक पर्वतीय दर्रा कौन-सा है?",
    options: ["रोहतांग दर्रा", "नाथू ला दर्रा", "ज़ोजिला दर्रा", "शिपकी ला दर्रा"],
    correctAnswer: 2,
    category: "Geography",
    language: "hi",
    explanation:
      "ज़ोजिला दर्रा (ऊंचाई 3,528 मीटर) राष्ट्रीय राजमार्ग 1 पर स्थित है और यह कश्मीर घाटी को लद्दाख क्षेत्र से जोड़ने वाली प्रमुख जीवनरेखा है।",
  },

  // ==========================================
  // HINDI - SCIENCE (10 Questions)
  // ==========================================
  {
    id: "hi-sci-1",
    question: "कोशिका का 'शक्तिगृह' (पावर हाउस) किसे कहा जाता है?",
    options: ["राइबोसोम", "केंद्रक (Nucleus)", "माइटोकॉन्ड्रिया", "गॉल्जीकाय"],
    correctAnswer: 2,
    category: "Science",
    language: "hi",
    explanation:
      "माइटोकॉन्ड्रिया में कोशिकीय श्वसन द्वारा ऊर्जा एटीपी (ATP) के रूप में उत्पन्न और संचित होती है, इसलिए इसे कोशिका का पावरहाउस कहा जाता है।",
  },
  {
    id: "hi-sci-2",
    question: "साधारण खाने वाले नमक का रासायनिक सूत्र क्या है?",
    options: ["NaHCO₃", "NaCl", "KCl", "CaCl₂"],
    correctAnswer: 1,
    category: "Science",
    language: "hi",
    explanation:
      "साधारण नमक सोडियम क्लोराइड (NaCl) होता है, जो सोडियम और क्लोरीन के रासायनिक संयोजन से निर्मित होता है।",
  },
  {
    id: "hi-sci-3",
    question: "पृथ्वी के वायुमंडल में 'ग्रीनहाउस प्रभाव' के लिए मुख्य रूप से उत्तरदायी गैस कौन-सी है?",
    options: ["ऑक्सीजन", "कार्बन डाइऑक्साइड", "नाइट्रोजन", "आर्गन"],
    correctAnswer: 1,
    category: "Science",
    language: "hi",
    explanation:
      "कार्बन डाइऑक्साइड (CO₂) पृथ्वी की सतह से परावर्तित अवरक्त किरणों (ऊष्मा) को अवशोषित कर वायुमंडल को गर्म रखती है, जिससे ग्रीनहाउस प्रभाव उत्पन्न होता है।",
  },
  {
    id: "hi-sci-4",
    question: "निर्वात में प्रकाश की चाल लगभग कितनी होती है?",
    options: [
      "3 × 10⁸ मीटर/सेकंड",
      "3 × 10⁶ मीटर/सेकंड",
      "3 × 10¹⁰ मीटर/सेकंड",
      "3 × 10⁵ मीटर/सेकंड",
    ],
    correctAnswer: 0,
    category: "Science",
    language: "hi",
    explanation:
      "निर्वात में प्रकाश की सटीक चाल 2,99,792,458 मीटर प्रति सेकंड है, जिसे भौतिकी में सामान्यतः 3 × 10⁸ मीटर/सेकंड (3 लाख किमी/सेकंड) माना जाता है।",
  },
  {
    id: "hi-sci-5",
    question: "कौन-सा रक्त समूह 'सर्वदाता' (Universal Donor) कहलाता है?",
    options: ["AB+", "O- (ओ नेगेटिव)", "A+", "B-"],
    correctAnswer: 1,
    category: "Science",
    language: "hi",
    explanation:
      "O नेगेटिव (O-) रक्त समूह की लाल रक्त कणिकाओं में कोई भी एंटीजन (A, B या Rh) नहीं होता, जिससे यह रक्त किसी भी व्यक्ति को सुरक्षित रूप से चढ़ाया जा सकता है।",
  },
  {
    id: "hi-sci-6",
    question: "ध्वनि तरंगें निम्नलिखित में से किस माध्यम से होकर नहीं गुजर सकतीं?",
    options: ["जल", "इस्पात", "वायु", "निर्वात (Vacuum)"],
    correctAnswer: 3,
    category: "Science",
    language: "hi",
    explanation:
      "ध्वनि एक यांत्रिक अनुदैर्ध्य तरंग है जिसे संचरण के लिए किसी भौतिक माध्यम (ठोस, द्रव या गैस) की आवश्यकता होती है। निर्वात में कोई माध्यम न होने से ध्वनि यात्रा नहीं कर सकती।",
  },
  {
    id: "hi-sci-7",
    question: "25°C पर शुद्ध आसुत जल का pH मान कितना होता है?",
    options: ["5", "7 (उदासीन)", "9", "0"],
    correctAnswer: 1,
    category: "Science",
    language: "hi",
    explanation:
      "शुद्ध जल में हाइड्रोजन आयनों और हाइड्रॉक्साइड आयनों की सांद्रता समान होती है, जिसके कारण इसका pH मान 7 (उदासीन) होता है।",
  },
  {
    id: "hi-sci-8",
    question: "मानव त्वचा और बालों को रंग प्रदान करने वाला मुख्य वर्णक (Pigment) कौन-सा है?",
    options: ["केराटिन", "मेलेनिन", "हीमोग्लोबिन", "कैरोटीन"],
    correctAnswer: 1,
    category: "Science",
    language: "hi",
    explanation:
      "मेलेनिन नामक प्राकृतिक वर्णक त्वचा कोशिकाओं (मेलेनोसाइट्स) द्वारा स्रावित होता है, जो पराबैंगनी किरणों से त्वचा की रक्षा करता है और रंग निर्धारित करता है।",
  },
  {
    id: "hi-sci-9",
    question: "कमरे के सामान्य तापमान पर कौन-सी धातु द्रव अवस्था में रहती है?",
    options: ["सोडियम", "पारा (मर्करी)", "गैलियम", "सीसा (लेड)"],
    correctAnswer: 1,
    category: "Science",
    language: "hi",
    explanation:
      "पारा (Hg) का गलनांक -38.83°C होता है, जिसके कारण यह सामान्य कक्ष तापमान पर तरल (द्रव) अवस्था में पाई जाने वाली एकमात्र धातु है।",
  },
  {
    id: "hi-sci-10",
    question: "सूर्य के प्रकाश के संपर्क में आने पर मानव त्वचा में कौन-सा विटामिन संश्लेषित होता है?",
    options: ["विटामिन A", "विटामिन C", "विटामिन D", "विटामिन K"],
    correctAnswer: 2,
    category: "Science",
    language: "hi",
    explanation:
      "सूर्य की पराबैंगनी-बी (UVB) किरणों की उपस्थिति में त्वचा में उपस्थित 7-डिहाइड्रोकोलेस्ट्रॉल रासायनिक क्रिया द्वारा विटामिन D3 में परिवर्तित हो जाता है।",
  },
];

/**
 * Normalizes language string to match both 'hi' / 'hindi' and 'en' / 'english'.
 */
function normalizeGKLanguage(lang: GKLanguage): "english" | "hindi" {
  if (lang === "hi" || lang === "hindi") return "hindi";
  return "english";
}

/**
 * Returns questions filtered by language and optionally by category.
 */
export function getGKQuestions(
  language: GKLanguage,
  category?: GKCategory | "Mixed"
): GKQuestion[] {
  const norm = normalizeGKLanguage(language);
  const langQuestions = GK_QUESTIONS.filter(
    (q) => normalizeGKLanguage(q.language) === norm
  );
  if (!category || category === "Mixed") {
    return langQuestions;
  }
  return langQuestions.filter((q) => q.category === category);
}

/**
 * Returns available categories for a given language with counts.
 */
export function getGKCategoriesWithCounts(language: GKLanguage) {
  const norm = normalizeGKLanguage(language);
  const langQuestions = GK_QUESTIONS.filter(
    (q) => normalizeGKLanguage(q.language) === norm
  );
  const categories: GKCategory[] = ["History", "Geography", "Science"];

  return categories.map((cat) => ({
    name: cat,
    count: langQuestions.filter((q) => q.category === cat).length,
  }));
}
