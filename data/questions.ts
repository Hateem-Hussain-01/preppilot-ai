// PrepPilot AI — original question bank.
// Every question was written for this project. Cambridge-style in level,
// but none of the wording is copied from any past paper.
export type Subject = "Maths" | "Physics" | "Chemistry";
export type Difficulty = "Core" | "Standard" | "Challenge";

export interface Question {
  id: string;
  subject: Subject;
  topic: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  answer: number; // index into options
  explanation: string;
}

export const SUBJECTS: Subject[] = ["Maths", "Physics", "Chemistry"];

export const TOPICS: Record<Subject, string[]> = {
  Maths: ["Algebra", "Quadratics", "Trigonometry", "Geometry", "Statistics", "Indices", "Graphs"],
  Physics: ["Forces", "Motion", "Electricity", "Waves", "Energy", "Pressure", "Atoms"],
  Chemistry: ["Atomic Structure", "Bonding", "Moles", "Acids & Bases", "Reactivity", "Rates", "Organic"],
};

export const QUESTIONS: Question[] = [
  // ---------------- MATHS ----------------
  {
    id: "M01", subject: "Maths", topic: "Algebra", difficulty: "Core",
    question: "Solve for x:  3x − 7 = 11",
    options: ["x = 4", "x = 5", "x = 6", "x = 18"],
    answer: 2,
    explanation: "Add 7 to both sides: 3x = 18. Divide by 3: x = 6. Always undo the subtraction first, then the multiplication.",
  },
  {
    id: "M02", subject: "Maths", topic: "Quadratics", difficulty: "Standard",
    question: "Solve x² − 5x + 6 = 0.",
    options: ["x = 1 or x = 6", "x = 2 or x = 3", "x = −2 or x = −3", "x = 5 or x = 6"],
    answer: 1,
    explanation: "Factorise: (x − 2)(x − 3) = 0, because −2 + −3 = −5 and (−2)(−3) = 6. So x = 2 or x = 3.",
  },
  {
    id: "M03", subject: "Maths", topic: "Trigonometry", difficulty: "Core",
    question: "What is the value of sin 30°?",
    options: ["0", "0.5", "√3/2 ≈ 0.87", "1"],
    answer: 1,
    explanation: "sin 30° = 0.5 is a standard exact value. In a 30°–60°–90° triangle the side opposite 30° is half the hypotenuse.",
  },
  {
    id: "M04", subject: "Maths", topic: "Geometry", difficulty: "Core",
    question: "Two angles of a triangle are 65° and 75°. What is the third angle?",
    options: ["30°", "40°", "50°", "140°"],
    answer: 1,
    explanation: "Angles in a triangle add to 180°. 180 − 65 − 75 = 40°.",
  },
  {
    id: "M05", subject: "Maths", topic: "Statistics", difficulty: "Core",
    question: "Find the mean of 4, 8, 6, 10 and 2.",
    options: ["5", "6", "7", "30"],
    answer: 1,
    explanation: "Add them: 4 + 8 + 6 + 10 + 2 = 30. Divide by how many there are (5): 30 ÷ 5 = 6.",
  },
  {
    id: "M06", subject: "Maths", topic: "Indices", difficulty: "Standard",
    question: "Simplify 2³ × 2².",
    options: ["2⁵ = 32", "2⁶ = 64", "4⁵ = 1024", "2¹ = 2"],
    answer: 0,
    explanation: "When multiplying powers with the same base, add the indices: 3 + 2 = 5, so 2⁵ = 32.",
  },
  {
    id: "M07", subject: "Maths", topic: "Algebra", difficulty: "Standard",
    question: "Solve simultaneously: x + y = 10 and x − y = 4.",
    options: ["x = 3, y = 7", "x = 6, y = 4", "x = 7, y = 3", "x = 5, y = 5"],
    answer: 2,
    explanation: "Add the equations: 2x = 14, so x = 7. Then y = 10 − 7 = 3. Check: 7 − 3 = 4. ✓",
  },
  {
    id: "M08", subject: "Maths", topic: "Statistics", difficulty: "Core",
    question: "What is 15% of 240?",
    options: ["24", "30", "36", "45"],
    answer: 2,
    explanation: "10% of 240 is 24 and 5% is 12. 24 + 12 = 36. (Or: 0.15 × 240 = 36.)",
  },
  {
    id: "M09", subject: "Maths", topic: "Graphs", difficulty: "Standard",
    question: "What is the gradient of the line through (1, 2) and (5, 10)?",
    options: ["1", "2", "4", "8"],
    answer: 1,
    explanation: "Gradient = change in y ÷ change in x = (10 − 2) ÷ (5 − 1) = 8 ÷ 4 = 2.",
  },
  {
    id: "M10", subject: "Maths", topic: "Algebra", difficulty: "Challenge",
    question: "The nth term of a sequence is 3n + 1. What is the 10th term?",
    options: ["11", "13", "31", "34"],
    answer: 2,
    explanation: "Substitute n = 10: 3(10) + 1 = 31. A common slip is to do 3 × 10 and forget the +1.",
  },

  // ---------------- PHYSICS ----------------
  {
    id: "P01", subject: "Physics", topic: "Forces", difficulty: "Core",
    question: "A force accelerates a 5 kg mass at 3 m/s². What is the force?",
    options: ["1.67 N", "8 N", "15 N", "45 N"],
    answer: 2,
    explanation: "F = ma = 5 × 3 = 15 N. Force is measured in newtons; mass in kg, acceleration in m/s².",
  },
  {
    id: "P02", subject: "Physics", topic: "Motion", difficulty: "Standard",
    question: "A car starts from rest and accelerates at 2 m/s² for 5 s. What is its final speed?",
    options: ["2.5 m/s", "7 m/s", "10 m/s", "25 m/s"],
    answer: 2,
    explanation: "v = u + at = 0 + 2 × 5 = 10 m/s. 'From rest' means u = 0.",
  },
  {
    id: "P03", subject: "Physics", topic: "Electricity", difficulty: "Core",
    question: "A 12 V battery drives current through a 4 Ω resistor. What is the current?",
    options: ["0.33 A", "3 A", "16 A", "48 A"],
    answer: 1,
    explanation: "V = IR, so I = V ÷ R = 12 ÷ 4 = 3 A.",
  },
  {
    id: "P04", subject: "Physics", topic: "Waves", difficulty: "Standard",
    question: "A wave has frequency 50 Hz and wavelength 2 m. What is its speed?",
    options: ["25 m/s", "52 m/s", "100 m/s", "200 m/s"],
    answer: 2,
    explanation: "v = fλ = 50 × 2 = 100 m/s. This one equation links speed, frequency and wavelength for every wave.",
  },
  {
    id: "P05", subject: "Physics", topic: "Energy", difficulty: "Standard",
    question: "What is the kinetic energy of a 2 kg object moving at 3 m/s?",
    options: ["3 J", "6 J", "9 J", "18 J"],
    answer: 2,
    explanation: "KE = ½mv² = ½ × 2 × 3² = 1 × 9 = 9 J. Remember to square the speed first.",
  },
  {
    id: "P06", subject: "Physics", topic: "Pressure", difficulty: "Standard",
    question: "A force of 100 N acts on an area of 0.5 m². What is the pressure?",
    options: ["50 Pa", "100 Pa", "200 Pa", "500 Pa"],
    answer: 2,
    explanation: "P = F ÷ A = 100 ÷ 0.5 = 200 Pa. A smaller area gives a larger pressure for the same force.",
  },
  {
    id: "P07", subject: "Physics", topic: "Forces", difficulty: "Core",
    question: "A block has mass 200 g and volume 50 cm³. What is its density?",
    options: ["0.25 g/cm³", "4 g/cm³", "10 g/cm³", "10,000 g/cm³"],
    answer: 1,
    explanation: "Density = mass ÷ volume = 200 ÷ 50 = 4 g/cm³.",
  },
  {
    id: "P08", subject: "Physics", topic: "Forces", difficulty: "Standard",
    question: "A 10 N weight hangs 2 m from the pivot of a see-saw. What moment does it produce?",
    options: ["5 Nm", "12 Nm", "20 Nm", "200 Nm"],
    answer: 2,
    explanation: "Moment = force × perpendicular distance from pivot = 10 × 2 = 20 Nm.",
  },
  {
    id: "P09", subject: "Physics", topic: "Waves", difficulty: "Core",
    question: "A ray of light hits a plane mirror at 35° to the normal. What is the angle of reflection?",
    options: ["0°", "35°", "55°", "70°"],
    answer: 1,
    explanation: "Angle of incidence = angle of reflection, both measured from the normal. So 35°.",
  },
  {
    id: "P10", subject: "Physics", topic: "Atoms", difficulty: "Challenge",
    question: "A radioactive sample has mass 80 g and a half-life of 3 days. What mass remains after 6 days?",
    options: ["10 g", "20 g", "40 g", "60 g"],
    answer: 1,
    explanation: "6 days is 2 half-lives: 80 → 40 g after 3 days → 20 g after 6 days. Each half-life halves the mass.",
  },

  // ---------------- CHEMISTRY ----------------
  {
    id: "C01", subject: "Chemistry", topic: "Atomic Structure", difficulty: "Core",
    question: "How many protons does a carbon atom have? (Atomic number of carbon = 6.)",
    options: ["4", "6", "12", "14"],
    answer: 1,
    explanation: "The atomic number IS the number of protons. Carbon's atomic number is 6, so 6 protons.",
  },
  {
    id: "C02", subject: "Chemistry", topic: "Bonding", difficulty: "Standard",
    question: "How is the bond in sodium chloride (NaCl) formed?",
    options: [
      "By sharing a pair of electrons",
      "By transfer of an electron from sodium to chlorine",
      "By a sea of delocalised electrons",
      "By hydrogen bonding",
    ],
    answer: 1,
    explanation: "NaCl is ionic: sodium loses one electron to form Na⁺ and chlorine gains it to form Cl⁻. Opposite charges attract.",
  },
  {
    id: "C03", subject: "Chemistry", topic: "Moles", difficulty: "Standard",
    question: "What is the mass of 2 moles of water, H₂O? (H = 1, O = 16.)",
    options: ["9 g", "18 g", "34 g", "36 g"],
    answer: 3,
    explanation: "Mr(H₂O) = 2(1) + 16 = 18. Mass = moles × Mr = 2 × 18 = 36 g.",
  },
  {
    id: "C04", subject: "Chemistry", topic: "Acids & Bases", difficulty: "Core",
    question: "Which pH value shows a strong acid?",
    options: ["pH 2", "pH 6", "pH 7", "pH 12"],
    answer: 0,
    explanation: "pH below 7 is acidic; the lower the number, the stronger the acid. pH 2 is a strong acid, pH 12 is a strong alkali.",
  },
  {
    id: "C05", subject: "Chemistry", topic: "Atomic Structure", difficulty: "Core",
    question: "Which group of the Periodic Table contains the alkali metals?",
    options: ["Group 1", "Group 7", "Group 8 (Group 0)", "Group 4"],
    answer: 0,
    explanation: "Group 1 = alkali metals (Li, Na, K…). They are soft, reactive metals that form +1 ions. Group 7 is the halogens.",
  },
  {
    id: "C06", subject: "Chemistry", topic: "Bonding", difficulty: "Standard",
    question: "During electrolysis of molten lead(II) bromide, where does lead form?",
    options: [
      "At the anode, by losing electrons",
      "At the cathode, by gaining electrons",
      "At the anode, by gaining electrons",
      "At the cathode, by losing electrons",
    ],
    answer: 1,
    explanation: "Pb²⁺ ions are attracted to the negative cathode, where each gains 2 electrons to become Pb metal. Reduction happens at the cathode.",
  },
  {
    id: "C07", subject: "Chemistry", topic: "Rates", difficulty: "Standard",
    question: "Why does increasing temperature increase the rate of a reaction?",
    options: [
      "Particles move slower and collide less",
      "More particles have energy ≥ activation energy, so more collisions succeed",
      "The activation energy disappears",
      "The reactants change colour",
    ],
    answer: 1,
    explanation: "Higher temperature means faster particles and more frequent, harder collisions — and crucially, a bigger fraction of collisions has enough energy to react.",
  },
  {
    id: "C08", subject: "Chemistry", topic: "Organic", difficulty: "Core",
    question: "What is the formula of methane?",
    options: ["CH₃", "CH₄", "C₂H₆", "CO₂"],
    answer: 1,
    explanation: "Methane is the first alkane: one carbon bonded to four hydrogens, CH₄. Alkanes follow CₙH₂ₙ₊₂.",
  },
  {
    id: "C09", subject: "Chemistry", topic: "Reactivity", difficulty: "Standard",
    question: "Which metal is the most reactive: potassium, zinc, copper or iron?",
    options: ["Copper", "Iron", "Zinc", "Potassium"],
    answer: 3,
    explanation: "Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Cu. Potassium is near the top — it reacts violently with water.",
  },
  {
    id: "C10", subject: "Chemistry", topic: "Acids & Bases", difficulty: "Challenge",
    question: "What are the products when hydrochloric acid reacts with sodium hydroxide?",
    options: [
      "Sodium chloride + water",
      "Sodium chloride + hydrogen",
      "Sodium oxide + water",
      "Chlorine + water",
    ],
    answer: 0,
    explanation: "Neutralisation: acid + base → salt + water. HCl + NaOH → NaCl + H₂O.",
  },
];

export function questionsFor(subject: Subject, topic?: string): Question[] {
  return QUESTIONS.filter(
    (q) => q.subject === subject && (!topic || topic === "All" || q.topic === topic),
  );
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
