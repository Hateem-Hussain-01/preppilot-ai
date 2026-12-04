// PrepPilot AI — diagnosis + plan engine. Pure functions, no network.
import type { Question, Subject } from "@/data/questions";

export interface AnswerRecord {
  questionId: string;
  subject: Subject;
  topic: string;
  difficulty: string;
  correct: boolean;
  at: number;
}

export interface SessionResult {
  subject: Subject;
  total: number;
  correct: number;
  at: number;
}

export interface Progress {
  xp: number;
  answered: number;
  correct: number;
  streakDays: number;
  lastDay: string; // YYYY-MM-DD
  answers: AnswerRecord[];
  sessions: SessionResult[];
  flashcardsKnown: string[]; // question ids marked Good
  flashcardsAgain: string[]; // question ids marked Again (still learning)
}

export const EMPTY_PROGRESS: Progress = {
  xp: 0,
  answered: 0,
  correct: 0,
  streakDays: 0,
  lastDay: "",
  answers: [],
  sessions: [],
  flashcardsKnown: [],
  flashcardsAgain: [],
};

const KEY = "preppilot-progress-v1";

export function loadProgress(): Progress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY_PROGRESS;
    const p = JSON.parse(raw) as Progress;
    return { ...EMPTY_PROGRESS, ...p };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // storage full / private mode — app still works for the session
  }
}

export function todayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export function recordSession(
  prev: Progress,
  subject: Subject,
  answers: { q: Question; correct: boolean }[],
): Progress {
  const recs: AnswerRecord[] = answers.map((a) => ({
    questionId: a.q.id,
    subject: a.q.subject,
    topic: a.q.topic,
    difficulty: a.q.difficulty,
    correct: a.correct,
    at: Date.now(),
  }));
  const correctCount = answers.filter((a) => a.correct).length;
  const today = todayKey();
  let streak = prev.streakDays;
  if (prev.lastDay !== today) {
    const yesterday = todayKey(new Date(Date.now() - 86400000));
    streak = prev.lastDay === yesterday ? prev.streakDays + 1 : 1;
  }
  // Flashcards: every wrong answer becomes a card to learn.
  const wrongIds = answers.filter((a) => !a.correct).map((a) => a.q.id);
  const again = Array.from(new Set([...prev.flashcardsAgain, ...wrongIds]));
  const known = prev.flashcardsKnown.filter((id) => !wrongIds.includes(id));
  return {
    xp: prev.xp + correctCount * 10 + (correctCount === answers.length && answers.length > 0 ? 20 : 0),
    answered: prev.answered + answers.length,
    correct: prev.correct + correctCount,
    streakDays: streak,
    lastDay: today,
    answers: [...prev.answers, ...recs].slice(-500),
    sessions: [...prev.sessions, { subject, total: answers.length, correct: correctCount, at: Date.now() }].slice(-50),
    flashcardsKnown: known,
    flashcardsAgain: again,
  };
}

// ---- Diagnosis ----

export interface TopicMastery {
  subject: Subject;
  topic: string;
  attempted: number;
  correct: number;
  mastery: number; // 0-100
  status: "Strong" | "Okay" | "Weak" | "Untested";
}

export function diagnose(progress: Progress, subject: Subject): TopicMastery[] {
  const topics = Array.from(new Set(progress.answers.filter((a) => a.subject === subject).map((a) => a.topic)));
  // Also include topics never attempted, from the question bank.
  const allTopics = new Set<string>();
  progress.answers.forEach((a) => {
    if (a.subject === subject) allTopics.add(a.topic);
  });
  const out: TopicMastery[] = [];
  for (const topic of Array.from(allTopics).sort()) {
    const rows = progress.answers.filter((a) => a.subject === subject && a.topic === topic);
    const correct = rows.filter((r) => r.correct).length;
    const mastery = rows.length ? Math.round((correct / rows.length) * 100) : 0;
    out.push({
      subject,
      topic,
      attempted: rows.length,
      correct,
      mastery,
      status: rows.length === 0 ? "Untested" : mastery >= 80 ? "Strong" : mastery >= 50 ? "Okay" : "Weak",
    });
  }
  void topics;
  return out.sort((a, b) => a.mastery - b.mastery);
}

export function weakestTopics(progress: Progress, subject: Subject, n = 3): TopicMastery[] {
  return diagnose(progress, subject).filter((t) => t.status !== "Strong").slice(0, n);
}

// ---- 7-day plan ----

export interface PlanDay {
  day: number;
  dateLabel: string;
  focus: string;
  tasks: string[];
  minutes: number;
}

export function buildPlan(opts: {
  subject: Subject;
  examDate: string; // YYYY-MM-DD
  hoursPerDay: number;
  weak: TopicMastery[];
  strong: TopicMastery[];
}): PlanDay[] {
  const { subject, examDate, hoursPerDay, weak, strong } = opts;
  const minutes = Math.max(30, Math.round(hoursPerDay * 60));
  const exam = new Date(examDate + "T00:00:00");
  const today = new Date();
  const daysLeft = Math.max(1, Math.ceil((exam.getTime() - today.getTime()) / 86400000));
  const planDays = Math.min(7, daysLeft);
  const weakNames = weak.map((w) => w.topic);
  const strongNames = strong.map((s) => s.topic);
  const pool = weakNames.length ? weakNames : [`${subject} mixed review`];

  const templates: { focus: string; tasks: (f: string) => string[] }[] = [
    { focus: `Diagnose ${pool[0] ?? subject}`, tasks: (f) => [`10-question ${subject} quiz on ${f}`, `Re-read every explanation you got wrong`, `Make 5 flashcards from your mistakes`] },
    { focus: `Rebuild ${pool[1] ?? pool[0] ?? subject}`, tasks: (f) => [`15-min timed quiz on ${f}`, `Work 3 questions by hand, full working shown`, `Teach the topic aloud in 2 minutes (record yourself)`] },
    { focus: `Rebuild ${pool[2] ?? pool[0] ?? subject}`, tasks: (f) => [`10-question mixed quiz incl. ${f}`, `Flashcard round: all "Again" cards until Good`, `Write a 1-page summary of ${f} from memory`] },
    { focus: "Mixed paper practice", tasks: () => [`20-question mixed ${subject} quiz (all topics)`, `Review every wrong answer + its explanation`, `Redo the 3 hardest questions without looking`] },
    { focus: `Strengthen ${strongNames[0] ?? "strong topics"}`, tasks: (f) => [`Challenge quiz on ${f}`, `Past-paper style: 5 long questions, timed`, `Flashcard speed round (under 3 minutes)`] },
    { focus: "Full mock exam", tasks: () => [`30-question timed mock (${subject}, ${minutes} min)`, `Score it, list every weak topic again`, `Rebuild flashcards for all new mistakes`] },
    { focus: "Exam-eve consolidation", tasks: () => [`Light review only — no new topics`, `Flashcards: known cards only`, `Sleep 8 hours. Pack pens, ID, calculator.`] },
  ];

  const days: PlanDay[] = [];
  for (let i = 0; i < planDays; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i + 1);
    const t = templates[i % templates.length];
    days.push({
      day: i + 1,
      dateLabel: d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }),
      focus: t.focus,
      tasks: t.tasks(pool[i % pool.length] ?? subject),
      minutes: i === planDays - 1 ? Math.min(minutes, 45) : minutes,
    });
  }
  return days;
}

export function accuracy(p: Progress): number {
  return p.answered ? Math.round((p.correct / p.answered) * 100) : 0;
}
