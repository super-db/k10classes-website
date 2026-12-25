// KBC: Kyu Bane Crorepati — Featuring Class 9 Chemistry (Exploration Edition)
// 40 Questions (20 per Chapter: 10 Easy, 7 Medium, 3 Hard)
// Directly from NCERT Class 9 Exploration: Ch. 8 (Journey Inside the Atom) & Ch. 9 (Atomic Foundations of Matter)

window.KBC_SECTORS = [
  {
    id: "atom",
    name: "Journey Inside the Atom",
    chapter: "Chapter 8",
    icon: "⚛️",
    description: "10 Easy • 7 Medium • 3 Hard — Atomic models, subatomic particles, valency, isotopes & isobars."
  },
  {
    id: "matter",
    name: "Atomic Foundations of Matter",
    chapter: "Chapter 9",
    icon: "🧪",
    description: "10 Easy • 7 Medium • 3 Hard — Laws of combination, ionic/covalent bonding, formulae & mass."
  }
];

window.KBC_QUESTIONS = [
  // ==================== CHAPTER 8: JOURNEY INSIDE THE ATOM (10 Easy, 7 Medium, 3 Hard) ====================
  // --- EASY (10) ---
  {
    id: "c8_e1",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.1",
    question: "What did Acharya Kanada call the smallest indivisible particles of matter (dravya) in the Vaisesika Sutras?",
    options: ["Atomos", "Parmanus", "Nucleons", "Ions"],
    correctIndex: 1,
    explanation: "Acharya Kanada called the smallest indivisible particles 'parmanus', recorded in the Sanskrit text Vaisesika Sutras."
  },
  {
    id: "c8_e2",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.1",
    question: "The Greek word 'atomos', used by Leucippus and Democritus, means:",
    options: ["Invisible", "Charged", "Indivisible", "Heavy"],
    correctIndex: 2,
    explanation: "In Greek, 'atomos' means indivisible — unable to be broken down further."
  },
  {
    id: "c8_e3",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.2.1",
    visual: "thomson_model",
    question: "Which scientist discovered the electron in 1897 and proposed the 'plum pudding' (watermelon) model of the atom?",
    options: ["Ernest Rutherford", "J. J. Thomson", "Niels Bohr", "James Chadwick"],
    correctIndex: 1,
    explanation: "J. J. Thomson discovered electrons using cathode rays in 1897 and compared the atom to a watermelon/plum pudding."
  },
  {
    id: "c8_e4",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.2.2",
    question: "Who discovered and named the positively charged subatomic particle 'proton' in the nucleus?",
    options: ["J. J. Thomson", "Ernest Rutherford", "John Dalton", "James Chadwick"],
    correctIndex: 1,
    explanation: "Ernest Rutherford showed that the nucleus carries positive charge due to protons."
  },
  {
    id: "c8_e5",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.3.1",
    question: "Which neutral subatomic particle was discovered by James Chadwick in 1932?",
    options: ["Proton", "Electron", "Neutron", "Alpha particle"],
    correctIndex: 2,
    explanation: "James Chadwick discovered the neutron (n⁰) in 1932 — neutral charge and mass nearly equal to a proton."
  },
  {
    id: "c8_e6",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.2.3",
    question: "In Bohr's model of the atom, which shell is closest to the nucleus and has the least energy?",
    options: ["L-shell (n = 2)", "M-shell (n = 3)", "K-shell (n = 1)", "N-shell (n = 4)"],
    correctIndex: 2,
    explanation: "The K-shell (n = 1) is closest to the nucleus and has the lowest energy level."
  },
  {
    id: "c8_e7",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.5",
    question: "The atomic number (Z) of an element is equal to the number of:",
    options: ["Neutrons in the nucleus", "Protons in the nucleus", "Protons + neutrons", "Valence shells"],
    correctIndex: 1,
    explanation: "Atomic number (Z) equals the number of protons in the nucleus and uniquely identifies an element."
  },
  {
    id: "c8_e8",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.4 (Table 8.2)",
    question: "The chemical symbol 'Fe' for iron comes from its Latin name:",
    options: ["Ferrium", "Ferrum", "Fermium", "Ferite"],
    correctIndex: 1,
    explanation: "Iron's symbol Fe comes from the Latin name 'ferrum' (just as Na comes from 'natrium' and K from 'kalium')."
  },
  {
    id: "c8_e9",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.9.1 (Society)",
    question: "Which radioactive isotope of carbon is used in archaeology to determine the age of ancient fossils?",
    options: ["Carbon-12", "Carbon-13", "Carbon-14", "Carbon-16"],
    correctIndex: 2,
    explanation: "Carbon-14 (¹⁴₆C) is used in archaeology and geology to date ancient fossils and artefacts."
  },
  {
    id: "c8_e10",
    sector: "atom",
    difficulty: "easy",
    source: "NCERT Ch. 8.9.1 (Society)",
    question: "Which isotope is used to treat goitre and thyroid cancer?",
    options: ["Uranium-235", "Cobalt-60", "Iodine-131", "Carbon-14"],
    correctIndex: 2,
    explanation: "Iodine-131 (¹³¹₅₃I) is used to treat goitre and thyroid cancer, while Co-60 is used in cancer radiation therapy."
  },

  // --- MEDIUM (7) ---
  {
    id: "c8_m1",
    sector: "atom",
    difficulty: "medium",
    source: "NCERT Ch. 8.2.2",
    visual: "rutherford_gold_foil",
    question: "In Rutherford's gold foil experiment, most α-particles passed straight through without deflection. What did this prove?",
    options: ["Atoms are solid spheres", "Most of an atom is empty space", "Electrons are inside the nucleus", "Atoms have no positive charge"],
    correctIndex: 1,
    explanation: "Because most α-particles passed undeflected, Rutherford concluded that most of an atom is empty space."
  },
  {
    id: "c8_m2",
    sector: "atom",
    difficulty: "medium",
    source: "NCERT Ch. 8.7",
    visual: "bohr_shells",
    question: "According to the Bohr-Bury formula 2n², what is the maximum number of electrons the M-shell (n = 3) can hold?",
    options: ["2", "8", "18", "32"],
    correctIndex: 2,
    explanation: "For the M-shell, n = 3, so 2n² = 2 × 3² = 2 × 9 = 18 electrons."
  },
  {
    id: "c8_m3",
    sector: "atom",
    difficulty: "medium",
    source: "NCERT Ch. 8.8",
    question: "Oxygen has the electronic configuration (2, 6). What is its valency (combining capacity)?",
    options: ["2", "4", "6", "8"],
    correctIndex: 0,
    explanation: "With 6 valence electrons, oxygen needs to gain 2 electrons to complete its octet, so its valency is 2."
  },
  {
    id: "c8_m4",
    sector: "atom",
    difficulty: "medium",
    source: "NCERT Ch. 8.9.1",
    visual: "isotope_hydrogen",
    question: "Protium (¹₁H), Deuterium (²₁H), and Tritium (³₁H) are isotopes of hydrogen. How do they differ from each other?",
    options: ["Number of protons", "Number of electrons", "Number of neutrons", "Valency"],
    correctIndex: 2,
    explanation: "All three isotopes have 1 proton and 1 electron, but contain 0, 1, and 2 neutrons respectively."
  },
  {
    id: "c8_m5",
    sector: "atom",
    difficulty: "medium",
    source: "NCERT Ch. 8.9.2",
    question: "Calcium (Z = 20), Potassium (Z = 19), and Argon (Z = 18) all have mass number 40. They are examples of:",
    options: ["Isotopes", "Isobars", "Cations", "Molecules"],
    correctIndex: 1,
    explanation: "Atoms of different elements with the same mass number (40) but different atomic numbers are called isobars."
  },
  {
    id: "c8_m6",
    sector: "atom",
    difficulty: "medium",
    source: "NCERT Ch. 8 (Pause & Ponder 11)",
    question: "The nucleus of an atom contains 20 protons. If its mass number is 41, how many neutrons are in it?",
    options: ["20", "21", "41", "61"],
    correctIndex: 1,
    explanation: "Number of neutrons = Mass number (A) - Protons (Z) = 41 - 20 = 21 neutrons."
  },
  {
    id: "c8_m7",
    sector: "atom",
    difficulty: "medium",
    source: "NCERT Ch. 8 (Pause & Ponder 16)",
    question: "Riddle: I am a soft metal with mass number 23 and 11 protons that reacts vigorously with water. Who am I and how many neutrons do I have?",
    options: ["Lithium, 4 neutrons", "Sodium, 12 neutrons", "Magnesium, 12 neutrons", "Potassium, 12 neutrons"],
    correctIndex: 1,
    explanation: "Atomic number 11 is Sodium (Na). Neutrons = 23 - 11 = 12 neutrons."
  },

  // --- HARD (3) ---
  {
    id: "c8_h1",
    sector: "atom",
    difficulty: "hard",
    source: "NCERT Ch. 8.9.1A",
    question: "Chlorine occurs naturally as ³⁵Cl (75%) and ³⁷Cl (25%). What is its weighted average atomic mass?",
    options: ["35.0 u", "35.5 u", "36.0 u", "36.5 u"],
    correctIndex: 1,
    explanation: "Weighted average = (35 × 75/100) + (37 × 25/100) = 105/4 + 37/4 = 142/4 = 35.5 u."
  },
  {
    id: "c8_h2",
    sector: "atom",
    difficulty: "hard",
    source: "NCERT Ch. 8 (Revise Q3)",
    question: "Species X has (18p, 19n), Y has (17p, 18n), and Z has (17p, 20n). What is the relationship between Y–Z and Z–X?",
    options: [
      "Y & Z are isobars; Z & X are isotopes",
      "Y & Z are isotopes; Z & X are isobars",
      "Both pairs are isotopes",
      "Both pairs are isobars"
    ],
    correctIndex: 1,
    explanation: "Y and Z both have Z = 17 (isotopes: A = 35, 37). Z and X both have A = 37 (17+20 = 18+19) with different Z (isobars)."
  },
  {
    id: "c8_h3",
    sector: "atom",
    difficulty: "hard",
    source: "NCERT Ch. 8 (Revise Q15)",
    question: "If all electrons of an atom (12p, 12n) were replaced by particles of the same charge but 500× heavier, what would change?",
    options: ["Atomic number", "Mass number", "Atomic mass", "Overall charge"],
    correctIndex: 2,
    explanation: "Protons and neutrons remain the same (so Z, A, and charge stay unchanged), but the heavier orbiting particles increase total atomic mass."
  },

  // ==================== CHAPTER 9: ATOMIC FOUNDATIONS OF MATTER (10 Easy, 7 Medium, 3 Hard) ====================
  // --- EASY (10) ---
  {
    id: "c9_e1",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.1",
    question: "Who proposed the Law of Conservation of Mass in 1789, stating matter can neither be created nor destroyed in a chemical reaction?",
    options: ["Joseph Proust", "Antoine Lavoisier", "John Dalton", "Niels Bohr"],
    correctIndex: 1,
    explanation: "Antoine Lavoisier, known as the Father of Modern Chemistry, proposed the Law of Conservation of Mass in 1789."
  },
  {
    id: "c9_e2",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.2",
    question: "According to the Law of Constant Proportions, pure water from any source always contains hydrogen and oxygen in the mass ratio:",
    options: ["1:2", "2:1", "1:8", "8:1"],
    correctIndex: 2,
    explanation: "Decomposing 9 g of pure water always gives 1 g of hydrogen and 8 g of oxygen — a fixed mass ratio of 1:8."
  },
  {
    id: "c9_e3",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.3",
    question: "Which postulate is part of Dalton's Atomic Theory (1808)?",
    options: [
      "Atoms are easily divisible into protons and electrons",
      "Atoms combine in simple whole-number ratios to form compounds",
      "Atoms of the same element always have different masses",
      "Atoms are destroyed during combustion"
    ],
    correctIndex: 1,
    explanation: "Dalton postulated that atoms combine in ratios of simple whole numbers to form compounds."
  },
  {
    id: "c9_e4",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.4.1",
    visual: "covalent_water",
    question: "A chemical bond formed by the SHARING of valence electron pairs between atoms is called:",
    options: ["Ionic bond", "Covalent bond", "Nuclear bond", "Crystal bond"],
    correctIndex: 1,
    explanation: "Covalent bonds (as in H₂, Cl₂, O₂, HCl, and H₂O) are formed by sharing electron pairs."
  },
  {
    id: "c9_e5",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.4.2",
    visual: "ionic_nacl",
    question: "A chemical bond formed by the electrostatic attraction between oppositely charged ions after electron transfer is called:",
    options: ["Covalent bond", "Ionic bond", "Single bond", "Double bond"],
    correctIndex: 1,
    explanation: "In NaCl, sodium transfers one electron to chlorine to form Na⁺ and Cl⁻ held by an ionic bond."
  },
  {
    id: "c9_e6",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.4.1C",
    question: "What is the correct chemical name for the covalent compound CO?",
    options: ["Carbon monooxide", "Monocarbon oxide", "Carbon monoxide", "Carbon dioxide"],
    correctIndex: 2,
    explanation: "'mono-' is omitted for the first element and the trailing 'o' is dropped before 'oxide', giving carbon monoxide."
  },
  {
    id: "c9_e7",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.4.1C",
    question: "What is the correct name for the compound SF₆?",
    options: ["Sulfur pentafluoride", "Sulfur hexafluoride", "Monosulfur fluoride", "Hexasulfur fluoride"],
    correctIndex: 1,
    explanation: "The prefix 'hexa-' indicates 6 fluorine atoms, so SF₆ is sulfur hexafluoride."
  },
  {
    id: "c9_e8",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.4.1C",
    question: "When hydrogen is the first element in a binary formula, H₂S is named:",
    options: ["Dihydrogen sulfide", "Hydrogen sulfide", "Hydrogen disulfide", "Sulfur dihydride"],
    correctIndex: 1,
    explanation: "No prefix is added before hydrogen when it is the first element, so H₂S is simply named hydrogen sulfide."
  },
  {
    id: "c9_e9",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9.6 (Activity 9.4)",
    visual: "conductivity_cell",
    question: "Why do ionic compounds like NaCl conduct electricity in water but NOT in the solid state?",
    options: [
      "Solid NaCl has no ions",
      "Ions are free to move only when dissolved in water or molten",
      "Water creates protons from nothing",
      "Covalent bonds break in solid state"
    ],
    correctIndex: 1,
    explanation: "In solid NaCl, ions are fixed in the crystal lattice. In aqueous solution or molten state, ions move freely and conduct electricity."
  },
  {
    id: "c9_e10",
    sector: "matter",
    difficulty: "easy",
    source: "NCERT Ch. 9 (Table 9.1b)",
    question: "Which of the following is the correct formula and valency of the sulfate polyatomic ion?",
    options: ["SO₃²⁻ (valency 2)", "SO₄²⁻ (valency 2)", "S²⁻ (valency 2)", "NO₃⁻ (valency 1)"],
    correctIndex: 1,
    explanation: "According to Table 9.1(b), sulfate is SO₄²⁻ with a valency of 2."
  },

  // --- MEDIUM (7) ---
  {
    id: "c9_m1",
    sector: "matter",
    difficulty: "medium",
    source: "NCERT Ch. 9.1 (Activity 9.2)",
    visual: "conservation_flask",
    question: "When baking soda reacts with vinegar in an OPEN flask, the final mass is less. Why does it match in a closed balloon set-up?",
    options: [
      "Mass is destroyed in open air",
      "CO₂ gas escapes in the open flask, but is trapped in the balloon",
      "Vinegar evaporates only in closed flasks",
      "Balloon adds new atoms"
    ],
    correctIndex: 1,
    explanation: "The total mass is conserved; the apparent drop in the open flask happens only because CO₂ gas escapes into the air."
  },
  {
    id: "c9_m2",
    sector: "matter",
    difficulty: "medium",
    source: "NCERT Example 9.2",
    question: "12 g of carbon combines with 32 g of oxygen to form 44 g of CO₂. How much CO₂ is formed from 2.4 g of carbon?",
    options: ["4.4 g", "6.4 g", "8.8 g", "11.0 g"],
    correctIndex: 2,
    explanation: "From Example 9.2: (44 ÷ 12) × 2.4 = 8.8 g of carbon dioxide."
  },
  {
    id: "c9_m3",
    sector: "matter",
    difficulty: "medium",
    source: "NCERT Example 9.3",
    question: "NaCl contains Na and Cl in the mass ratio 23 : 35.5. How much chlorine reacts completely with 46 g of sodium?",
    options: ["35.5 g", "46 g", "71 g", "106.5 g"],
    correctIndex: 2,
    explanation: "From Example 9.3: (35.5 ÷ 23) × 46 = 35.5 × 2 = 71 g of chlorine."
  },
  {
    id: "c9_m4",
    sector: "matter",
    difficulty: "medium",
    source: "NCERT Ch. 9.5.2",
    question: "Using the criss-cross method for Al³⁺ and O²⁻, what is the chemical formula of aluminium oxide?",
    options: ["AlO", "Al₂O₃", "Al₃O₂", "AlO₂"],
    correctIndex: 1,
    explanation: "Criss-crossing the charges 3 and 2 gives Al₂O₃."
  },
  {
    id: "c9_m5",
    sector: "matter",
    difficulty: "medium",
    source: "NCERT Ch. 9.5.2",
    question: "What is the correct chemical formula for aluminium hydroxide (Al³⁺ and OH⁻)?",
    options: ["AlOH₃", "Al(OH)₃", "Al₃OH", "Al₂(OH)₃"],
    correctIndex: 1,
    explanation: "Brackets are required when two or more polyatomic ions are present: Al(OH)₃, not AlOH₃."
  },
  {
    id: "c9_m6",
    sector: "matter",
    difficulty: "medium",
    source: "NCERT Ch. 9 (Pause & Ponder 21)",
    question: "What is the molecular mass of nitric acid (HNO₃)? (H = 1 u, N = 14 u, O = 16 u)",
    options: ["31 u", "47 u", "63 u", "82 u"],
    correctIndex: 2,
    explanation: "Molecular mass of HNO₃ = 1 + 14 + (16 × 3) = 15 + 48 = 63 u."
  },
  {
    id: "c9_m7",
    sector: "matter",
    difficulty: "medium",
    source: "NCERT Example 9.6",
    question: "What is the formula unit mass of sodium oxide (Na₂O)? (Na = 23 u, O = 16 u)",
    options: ["39 u", "55 u", "62 u", "78 u"],
    correctIndex: 2,
    explanation: "Formula unit mass of Na₂O = (23 × 2) + 16 = 46 + 16 = 62 u."
  },

  // --- HARD (3) ---
  {
    id: "c9_h1",
    sector: "matter",
    difficulty: "hard",
    source: "NCERT Ch. 9 (Revise Q3)",
    question: "Which combination of ions gives an electrically neutral ionic compound with total positive charge 6+ and total negative charge 6−?",
    options: ["2 Al³⁺ and 3 Cl⁻", "3 Mg²⁺ and 1 PO₄³⁻", "2 Fe³⁺ and 3 O²⁻", "3 Ca²⁺ and 2 SO₄²⁻"],
    correctIndex: 2,
    explanation: "2 Fe³⁺ gives 2 × (+3) = +6, and 3 O²⁻ gives 3 × (−2) = −6, forming neutral Fe₂O₃."
  },
  {
    id: "c9_h2",
    sector: "matter",
    difficulty: "hard",
    source: "NCERT Example 9.7",
    question: "Calculate the formula unit mass of calcium nitrate, Ca(NO₃)₂. (Ca = 40 u, N = 14 u, O = 16 u)",
    options: ["102 u", "148 u", "164 u", "180 u"],
    correctIndex: 2,
    explanation: "Ca(NO₃)₂ = 40 + {(14 + 48) × 2} = 40 + 124 = 164 u."
  },
  {
    id: "c9_h3",
    sector: "matter",
    difficulty: "hard",
    source: "NCERT Ch. 9 (Revise Q13)",
    question: "Elements A (2, 8, 5) and B (2, 8, 7) combine to attain stable octets. What type of bond and formula do they form?",
    options: ["Ionic, AB₃", "Covalent, AB₃", "Ionic, A₃B", "Covalent, A₃B"],
    correctIndex: 1,
    explanation: "Both are non-metals needing 3 and 1 electrons respectively; they share electrons covalently to form AB₃ (like PCl₃)."
  }
];
