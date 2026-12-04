// PrepPilot AI — doubt solver.
// Works fully offline with a local tutor (keyword-matched worked explanations).
// Optional: paste a Google Gemini API key (stored ONLY in this browser's
// localStorage, never sent anywhere except Google's API, never committed)
// to get free-form answers. The app never requires a key.

export interface TutorEntry {
  keywords: string[];
  title: string;
  body: string;
}

export const TUTOR: TutorEntry[] = [
  {
    keywords: ["quadratic", "factoris", "x²", "x^2", "solve x"],
    title: "Solving a quadratic equation",
    body: "1) Move everything to one side so it equals 0.\n2) Try to factorise: find two numbers that add to the x-coefficient and multiply to the constant.\n3) Set each bracket = 0 and solve.\n4) If it will not factorise, use the quadratic formula: x = (−b ± √(b² − 4ac)) / 2a.\nExample: x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or x = 3.",
  },
  {
    keywords: ["trigonometry", "sin", "cos", "tan", "triangle angle"],
    title: "Trigonometry — the three ratios",
    body: "SOH-CAH-TOA: sin = Opposite/Hypotenuse, cos = Adjacent/Hypotenuse, tan = Opposite/Adjacent.\n1) Label the triangle from the angle you know: Opposite, Adjacent, Hypotenuse.\n2) Pick the ratio that uses the side you know and the side you want.\n3) Rearrange and calculate. Check: a hypotenuse answer must be the longest side.\nExact values to memorise: sin 30° = 0.5, cos 60° = 0.5, tan 45° = 1.",
  },
  {
    keywords: ["force", "newton", "f = ma", "acceleration"],
    title: "Force, mass and acceleration",
    body: "F = ma. Force (N) = mass (kg) × acceleration (m/s²).\n1) Write down what you know: m and a, or F and one of them.\n2) Rearrange: a = F/m, or m = F/a.\n3) Substitute with units, then check the size: a 70 kg person needs 700 N just to hold their own weight (g ≈ 10 m/s²).",
  },
  {
    keywords: ["electric", "current", "voltage", "resistance", "ohm", "circuit"],
    title: "Electricity — V = IR",
    body: "V = IR: voltage (V) = current (A) × resistance (Ω).\n1) In a series circuit the current is the same everywhere; resistances add.\n2) In a parallel circuit the voltage is the same across each branch.\n3) Power: P = VI = I²R. A 12 V battery across 4 Ω gives I = 12/4 = 3 A.",
  },
  {
    keywords: ["wave", "frequency", "wavelength", "speed of sound", "light wave"],
    title: "Waves — v = fλ",
    body: "v = fλ: wave speed = frequency × wavelength.\nFrequency (Hz) is waves per second; wavelength (m) is the distance between two peaks.\nExample: f = 50 Hz, λ = 2 m → v = 100 m/s.\nRemember: when a wave enters a new medium its frequency stays the same — speed and wavelength change together.",
  },
  {
    keywords: ["mole", "moles", "mr", "mass", "h2o", "calculate mass"],
    title: "Moles — mass = moles × Mr",
    body: "1) Find Mr: add the relative atomic masses (H = 1, C = 12, O = 16).\n2) Mass = moles × Mr. Moles = mass ÷ Mr.\nExample: 2 mol of H₂O → Mr = 18 → mass = 2 × 18 = 36 g.\nFor gases at RTP, 1 mol = 24 dm³.",
  },
  {
    keywords: ["acid", "ph", "alkali", "neutralis", "base"],
    title: "Acids, bases and pH",
    body: "pH < 7 = acidic, pH 7 = neutral, pH > 7 = alkaline. Lower pH = stronger acid.\nNeutralisation: acid + base → salt + water. Example: HCl + NaOH → NaCl + H₂O.\nAcids contain H⁺ ions; alkalis contain OH⁻ ions. The ionic equation for any neutralisation is H⁺ + OH⁻ → H₂O.",
  },
  {
    keywords: ["mean", "average", "median", "mode", "statistics"],
    title: "Mean, median and mode",
    body: "Mean = total ÷ how many. Median = middle value when in order. Mode = most frequent.\nFor the mean, add everything first, then divide — and always check the answer is between the smallest and largest values.\nExample: 4, 8, 6, 10, 2 → total 30, count 5 → mean 6.",
  },
  {
    keywords: ["energy", "kinetic", "potential", "work", "joule"],
    title: "Energy — KE and GPE",
    body: "Kinetic energy: KE = ½mv². Gravitational potential energy: GPE = mgh.\nEnergy is conserved — it changes form, it is not created or destroyed.\nExample: 2 kg at 3 m/s → KE = ½ × 2 × 9 = 9 J. Watch the units: mass in kg, speed in m/s.",
  },
  {
    keywords: ["half-life", "radioactive", "decay", "isotope"],
    title: "Radioactivity and half-life",
    body: "Half-life is the time for half the radioactive nuclei to decay (or the activity/mass to halve).\nAfter 1 half-life: ½ remains. After 2: ¼. After 3: ⅛.\nExample: 80 g, half-life 3 days → after 6 days (2 half-lives) 80 → 40 → 20 g remains.",
  },
];

export function localAnswer(q: string): TutorEntry | null {
  const s = q.toLowerCase();
  let best: TutorEntry | null = null;
  let bestScore = 0;
  for (const e of TUTOR) {
    let score = 0;
    for (const k of e.keywords) if (s.includes(k)) score += k.length;
    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }
  return bestScore > 0 ? best : null;
}

const GEMINI_KEY = "preppilot-gemini-key";

export function getGeminiKey(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(GEMINI_KEY) ?? "";
}

export function setGeminiKey(k: string) {
  if (typeof window === "undefined") return;
  if (k.trim()) localStorage.setItem(GEMINI_KEY, k.trim());
  else localStorage.removeItem(GEMINI_KEY);
}

export async function geminiAnswer(question: string, key: string): Promise<string> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `You are a friendly exam tutor for O/A Level students (Maths, Physics, Chemistry). Explain step by step in plain language, with one worked example. Keep it under 180 words. Question: ${question}` }] }],
      }),
    },
  );
  if (!res.ok) throw new Error(`Gemini returned ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
  if (!text) throw new Error("Empty response from Gemini");
  return text;
}
