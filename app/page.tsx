"use client";

import { useEffect, useMemo, useState } from "react";
import { QUESTIONS, SUBJECTS, TOPICS, questionsFor, shuffle, type Question, type Subject } from "@/data/questions";
import {
  EMPTY_PROGRESS, accuracy, buildPlan, diagnose, loadProgress, recordSession, saveProgress,
  weakestTopics, type PlanDay, type Progress, type TopicMastery,
} from "@/lib/engine";
import { geminiAnswer, getGeminiKey, localAnswer, setGeminiKey } from "@/lib/ai";

type Tab = "home" | "quiz" | "plan" | "cards" | "doubt" | "progress";

const C = "#004643"; // Cyprus
const SAND = "#F0EDE5"; // Sand Dune

function Btn({ children, onClick, primary, disabled }: { children: React.ReactNode; onClick?: () => void; primary?: boolean; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-40"
      style={primary ? { background: C, color: "#F0EDE5" } : { background: "#fff", color: C, border: `1.5px solid ${C}` }}
    >
      {children}
    </button>
  );
}

function Card({ children, pad = true }: { children: React.ReactNode; pad?: boolean }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white shadow-sm" style={pad ? { padding: 20 } : undefined}>
      {children}
    </div>
  );
}

function MasteryBar({ m }: { m: TopicMastery }) {
  const color = m.status === "Strong" ? "#1a7f4b" : m.status === "Okay" ? "#b7791f" : m.status === "Weak" ? "#b3372f" : "#999";
  return (
    <div className="py-2">
      <div className="flex justify-between text-sm">
        <span className="font-semibold">{m.topic}</span>
        <span style={{ color }}>{m.status} · {m.mastery}% ({m.correct}/{m.attempted})</span>
      </div>
      <div className="mt-1 h-2.5 rounded-full bg-black/10">
        <div className="h-2.5 rounded-full" style={{ width: `${m.mastery}%`, background: color }} />
      </div>
    </div>
  );
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("home");
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveProgress(progress);
  }, [progress, loaded]);

  const tabs: { id: Tab; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "quiz", label: "Take a Quiz" },
    { id: "plan", label: "My Plan" },
    { id: "cards", label: "Flashcards" },
    { id: "doubt", label: "Doubt Solver" },
    { id: "progress", label: "Progress" },
  ];

  return (
    <div className="min-h-screen" style={{ background: SAND }}>
      <header className="sticky top-0 z-10 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
          <button onClick={() => setTab("home")} className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl text-lg font-black text-white" style={{ background: C }}>P</span>
            <span className="text-lg font-black tracking-tight" style={{ color: C }}>PrepPilot <span className="font-medium">AI</span></span>
          </button>
          <nav className="ml-auto flex flex-wrap gap-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="rounded-full px-3 py-1.5 text-sm font-semibold"
                style={tab === t.id ? { background: C, color: "#F0EDE5" } : { color: C }}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        {tab === "home" && <Landing progress={progress} go={(t) => setTab(t)} />}
        {tab === "quiz" && <Quiz onFinish={(p) => setProgress(p)} progress={progress} />}
        {tab === "plan" && <Plan progress={progress} />}
        {tab === "cards" && <Flashcards progress={progress} setProgress={setProgress} />}
        {tab === "doubt" && <Doubt />}
        {tab === "progress" && <Dashboard progress={progress} setProgress={setProgress} />}
      </main>

      <footer className="mx-auto max-w-5xl px-4 pb-10 pt-4 text-center text-sm text-black/60">
        PrepPilot AI · HackOdisha 6.0 solo entry by Muhammad Hateem Hussain · All 30 questions written originally for this project ·
        Works offline — your progress never leaves your browser.
      </footer>
    </div>
  );
}

// ---------------- LANDING ----------------
function Landing({ progress, go }: { progress: Progress; go: (t: Tab) => void }) {
  return (
    <div>
      <div className="rounded-3xl px-6 py-10 text-white sm:px-10" style={{ background: C }}>
        <p className="text-sm font-bold uppercase tracking-widest text-white/70">HackOdisha 6.0 · Open Innovation</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
          Past papers in. A personal tutor out.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/85">
          Most students revise blind — re-reading what they already know. PrepPilot tests you for 5 minutes,
          finds your weak topics, and builds your day-by-day revision plan. No tutor fees. No account. No internet needed.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => go("quiz")} className="rounded-full bg-white px-6 py-3 text-sm font-bold" style={{ color: C }}>
            Start a 5-minute quiz →
          </button>
          <button onClick={() => go("plan")} className="rounded-full border border-white/60 px-6 py-3 text-sm font-bold text-white">
            Build my revision plan
          </button>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["30", "Original questions"],
            ["3", "Subjects"],
            ["0", "Rs. tutor fees"],
            ["100%", "Works offline"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-2xl bg-white/10 px-4 py-3">
              <div className="text-2xl font-black">{n}</div>
              <div className="text-xs text-white/75">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          ["1 · Test", "A short adaptive quiz in Maths, Physics or Chemistry — with an explanation for every answer."],
          ["2 · Diagnose", "PrepPilot ranks your topics from weakest to strongest. You see exactly where marks are leaking."],
          ["3 · Plan & revise", "A 7-day plan weighted to your weak topics, plus flashcards auto-made from your mistakes."],
        ].map(([t, d]) => (
          <Card key={t}>
            <h3 className="font-black" style={{ color: C }}>{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-black/70">{d}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card>
          <h3 className="font-black" style={{ color: C }}>Your progress so far</h3>
          <p className="mt-2 text-sm text-black/70">
            {progress.answered === 0
              ? "No quiz taken yet — your first 5-minute quiz is one click away."
              : `${progress.answered} questions answered · ${accuracy(progress)}% accuracy · ${progress.xp} XP · ${progress.streakDays}-day streak.`}
          </p>
          <div className="mt-4"><Btn primary onClick={() => go(progress.answered === 0 ? "quiz" : "progress")}>
            {progress.answered === 0 ? "Take my first quiz" : "See my dashboard"}
          </Btn></div>
        </Card>
        <Card>
          <h3 className="font-black" style={{ color: C }}>Why this matters</h3>
          <p className="mt-2 text-sm leading-relaxed text-black/70">
            A private tutor costs Rs 5,000–20,000 a month in Pakistan and India. PrepPilot gives every student
            the most valuable part of tutoring — knowing exactly what to study next — for free, on any phone,
            even with no internet.
          </p>
        </Card>
      </div>
    </div>
  );
}

// ---------------- QUIZ ----------------
function Quiz({ progress, onFinish }: { progress: Progress; onFinish: (p: Progress) => void }) {
  const [subject, setSubject] = useState<Subject>("Maths");
  const [topic, setTopic] = useState<string>("All");
  const [count, setCount] = useState(5);
  const [qs, setQs] = useState<Question[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ q: Question; correct: boolean }[]>([]);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!qs) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [qs]);

  const start = () => {
    const pool = questionsFor(subject, topic);
    setQs(shuffle(pool).slice(0, Math.min(count, pool.length)));
    setIdx(0); setPicked(null); setAnswers([]); setSeconds(0);
  };

  const pick = (i: number) => {
    if (picked !== null || !qs) return;
    const q = qs[idx];
    const correct = i === q.answer;
    setPicked(i);
    setAnswers((a) => [...a, { q, correct }]);
  };

  const next = () => {
    if (!qs) return;
    if (idx + 1 >= qs.length) {
      onFinish(recordSession(progress, subject, answers));
      setQs(null);
    } else {
      setIdx(idx + 1);
      setPicked(null);
    }
  };

  const lastSession = progress.sessions[progress.sessions.length - 1];

  if (!qs) {
    return (
      <div>
        <h2 className="text-2xl font-black" style={{ color: C }}>Take a quiz</h2>
        <p className="mt-1 text-sm text-black/70">Five minutes. Instant explanations. Your mistakes become flashcards automatically.</p>
        {lastSession && (
          <div className="mt-4"><Card>
            <p className="text-sm"><b>Last quiz:</b> {lastSession.subject} — {lastSession.correct}/{lastSession.total} correct
              {lastSession.correct === lastSession.total ? " — perfect score! +20 bonus XP." : ""}</p>
          </Card></div>
        )}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card>
            <label className="text-sm font-bold">Subject</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {SUBJECTS.map((s) => (
                <button key={s} onClick={() => { setSubject(s); setTopic("All"); }}
                  className="rounded-full px-4 py-2 text-sm font-semibold"
                  style={subject === s ? { background: C, color: "#F0EDE5" } : { background: SAND, color: C }}>{s}</button>
              ))}
            </div>
            <label className="mt-5 block text-sm font-bold">Topic</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {["All", ...TOPICS[subject]].map((t) => (
                <button key={t} onClick={() => setTopic(t)}
                  className="rounded-full px-3 py-1.5 text-sm font-semibold"
                  style={topic === t ? { background: C, color: "#F0EDE5" } : { background: SAND, color: C }}>{t}</button>
              ))}
            </div>
            <label className="mt-5 block text-sm font-bold">Questions</label>
            <div className="mt-2 flex gap-2">
              {[5, 10].map((n) => (
                <button key={n} onClick={() => setCount(n)}
                  className="rounded-full px-4 py-2 text-sm font-semibold"
                  style={count === n ? { background: C, color: "#F0EDE5" } : { background: SAND, color: C }}>{n} questions</button>
              ))}
            </div>
            <div className="mt-6"><Btn primary onClick={start}>Start quiz →</Btn></div>
          </Card>
          <Card>
            <h3 className="font-black" style={{ color: C }}>What happens next</h3>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-black/70">
              <li>Answer each question — you get the explanation immediately, right or wrong.</li>
              <li>Every wrong answer becomes a flashcard in your deck.</li>
              <li>Your diagnosis updates: weakest topics first.</li>
              <li>Your revision plan re-weights itself to your weak topics.</li>
            </ol>
            <p className="mt-4 text-xs text-black/50">Pool: {questionsFor(subject, topic).length} questions in {subject}{topic !== "All" ? ` · ${topic}` : ""}.</p>
          </Card>
        </div>
      </div>
    );
  }

  const q = qs[idx];
  const correctCount = answers.filter((a) => a.correct).length;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-black" style={{ color: C }}>{subject} quiz</h2>
        <span className="text-sm font-semibold text-black/60">Q {idx + 1} of {qs.length} · ⏱ {mm}:{ss} · Score {correctCount}</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-black/10">
        <div className="h-2 rounded-full" style={{ width: `${((idx + (picked !== null ? 1 : 0)) / qs.length) * 100}%`, background: C }} />
      </div>
      <div className="mt-4"><Card>
        <p className="text-xs font-bold uppercase tracking-wide text-black/50">{q.topic} · {q.difficulty}</p>
        <p className="mt-2 text-lg font-bold leading-snug">{q.question}</p>
        <div className="mt-4 grid gap-2">
          {q.options.map((opt, i) => {
            const isAnswer = i === q.answer;
            const isPicked = i === picked;
            let style: React.CSSProperties = { background: SAND, color: C, border: "1.5px solid transparent" };
            if (picked !== null) {
              if (isAnswer) style = { background: "#dcefe3", color: "#14532d", border: "1.5px solid #1a7f4b" };
              else if (isPicked) style = { background: "#fbe3e1", color: "#7f1d1d", border: "1.5px solid #b3372f" };
              else style = { background: "#fff", color: "#999", border: "1.5px solid transparent" };
            }
            return (
              <button key={i} onClick={() => pick(i)} disabled={picked !== null}
                className="rounded-xl px-4 py-3 text-left text-sm font-semibold" style={style}>
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-4 rounded-xl bg-[#F0EDE5] p-4">
            <p className="text-sm font-black" style={{ color: picked === q.answer ? "#14532d" : "#7f1d1d" }}>
              {picked === q.answer ? "✓ Correct! +10 XP" : "✗ Not quite — this is now a flashcard."}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-black/75">{q.explanation}</p>
            <div className="mt-3"><Btn primary onClick={next}>{idx + 1 >= qs.length ? "See my results →" : "Next question →"}</Btn></div>
          </div>
        )}
      </Card></div>
    </div>
  );
}

// ---------------- PLAN ----------------
function Plan({ progress }: { progress: Progress }) {
  const [subject, setSubject] = useState<Subject>("Maths");
  const [examDate, setExamDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 21);
    return d.toISOString().slice(0, 10);
  });
  const [hours, setHours] = useState(2);
  const [plan, setPlan] = useState<PlanDay[] | null>(null);

  const diag = useMemo(() => diagnose(progress, subject), [progress, subject]);
  const weak = diag.filter((d) => d.status === "Weak" || d.status === "Untested");
  const strong = diag.filter((d) => d.status === "Strong");

  const generate = () => {
    setPlan(buildPlan({ subject, examDate, hoursPerDay: hours, weak: weak.slice(0, 3), strong }));
  };

  return (
    <div>
      <h2 className="text-2xl font-black" style={{ color: C }}>My revision plan</h2>
      <p className="mt-1 text-sm text-black/70">
        {progress.answered === 0
          ? "Take a quiz first and the plan will target your weak topics. Until then it uses a balanced mix."
          : "Built from your actual quiz results — weak topics get the most time."}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card>
          <label className="text-sm font-bold">Subject</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <button key={s} onClick={() => setSubject(s)}
                className="rounded-full px-4 py-2 text-sm font-semibold"
                style={subject === s ? { background: C, color: "#F0EDE5" } : { background: SAND, color: C }}>{s}</button>
            ))}
          </div>
          <label className="mt-5 block text-sm font-bold">Exam date</label>
          <input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)}
            className="mt-2 w-full rounded-xl border border-black/15 px-3 py-2 text-sm" />
          <label className="mt-5 block text-sm font-bold">Study time per day: {hours} hour{hours > 1 ? "s" : ""}</label>
          <input type="range" min={1} max={5} step={0.5} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-2 w-full" />
          <div className="mt-5 flex gap-2">
            <Btn primary onClick={generate}>Generate my 7-day plan</Btn>
            {plan && <Btn onClick={() => window.print()}>Print / save PDF</Btn>}
          </div>
        </Card>
        <Card>
          <h3 className="font-black" style={{ color: C }}>Your diagnosis — {subject}</h3>
          {diag.length === 0 ? (
            <p className="mt-2 text-sm text-black/70">No {subject} attempts yet. Take a quiz and this fills in.</p>
          ) : (
            <div className="mt-2">{diag.map((d) => <MasteryBar key={d.topic} m={d} />)}</div>
          )}
          {weak.length > 0 && (
            <p className="mt-3 text-sm"><b>Focus first:</b> {weak.slice(0, 3).map((w) => w.topic).join(", ")}.</p>
          )}
        </Card>
      </div>
      {plan && (
        <div className="mt-6">
          <h3 className="text-lg font-black" style={{ color: C }}>Your {plan.length}-day plan — {subject} · {hours}h/day</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {plan.map((d) => (
              <Card key={d.day}>
                <div className="flex justify-between">
                  <span className="text-sm font-black" style={{ color: C }}>Day {d.day} · {d.dateLabel}</span>
                  <span className="text-xs font-semibold text-black/50">{d.minutes} min</span>
                </div>
                <p className="mt-1 font-bold">{d.focus}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-black/70">
                  {d.tasks.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------- FLASHCARDS ----------------
function Flashcards({ progress, setProgress }: { progress: Progress; setProgress: (p: Progress) => void }) {
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);
  const deck = useMemo(() => {
    const ids = progress.flashcardsAgain.filter((id) => !progress.flashcardsKnown.includes(id));
    return ids.map((id) => QUESTIONS.find((q) => q.id === id)).filter((q): q is Question => !!q);
  }, [progress]);

  const mark = (good: boolean) => {
    if (!deck[idx]) return;
    const id = deck[idx].id;
    setProgress({
      ...progress,
      flashcardsKnown: good ? Array.from(new Set([...progress.flashcardsKnown, id])) : progress.flashcardsKnown,
      flashcardsAgain: good ? progress.flashcardsAgain.filter((x) => x !== id) : progress.flashcardsAgain,
      xp: good ? progress.xp + 5 : progress.xp,
    });
    setFlipped(false);
    setIdx((i) => Math.min(i, Math.max(0, deck.length - 2)));
  };

  return (
    <div>
      <h2 className="text-2xl font-black" style={{ color: C }}>Flashcards</h2>
      <p className="mt-1 text-sm text-black/70">
        Every question you get wrong becomes a card. Mark it <b>Good</b> when you know it — it leaves the deck. {progress.flashcardsKnown.length} mastered so far.
      </p>
      {deck.length === 0 ? (
        <div className="mt-4"><Card>
          <p className="text-sm leading-relaxed text-black/70">
            {progress.answered === 0
              ? "Your deck is empty because you have not taken a quiz yet. Take one — wrong answers land here automatically."
              : "Deck clear! You have mastered every mistake so far. Take another quiz to find new weak spots."}
          </p>
        </Card></div>
      ) : (
        <div className="mt-4"><Card>
          <p className="text-xs font-bold uppercase tracking-wide text-black/50">Card {idx + 1} of {deck.length} · {deck[idx].subject} · {deck[idx].topic}</p>
          <button onClick={() => setFlipped((f) => !f)} className="mt-3 block w-full rounded-2xl px-6 py-10 text-center" style={{ background: SAND }}>
            <span className="text-lg font-bold leading-snug">
              {flipped ? deck[idx].options[deck[idx].answer] : deck[idx].question}
            </span>
            <span className="mt-4 block text-xs font-semibold text-black/50">
              {flipped ? "Tap to see the question" : "Tap to reveal the answer"}
            </span>
          </button>
          {flipped && (
            <p className="mt-3 text-sm leading-relaxed text-black/75">{deck[idx].explanation}</p>
          )}
          <div className="mt-4 flex gap-2">
            <Btn onClick={() => mark(false)}>↻ Again</Btn>
            <Btn primary onClick={() => mark(true)}>✓ Got it (+5 XP)</Btn>
            <Btn onClick={() => { setFlipped(false); setIdx((i) => (i + 1) % deck.length); }}>Skip →</Btn>
          </div>
        </Card></div>
      )}
    </div>
  );
}

// ---------------- DOUBT SOLVER ----------------
function Doubt() {
  const [q, setQ] = useState("");
  const [out, setOut] = useState<{ title: string; body: string; via: string } | null>(null);
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => { setKey(getGeminiKey()); }, []);

  const ask = async () => {
    setErr("");
    setOut(null);
    const local = localAnswer(q);
    if (local) {
      setOut({ title: local.title, body: local.body, via: "Built-in tutor (offline)" });
      return;
    }
    if (key.trim()) {
      setBusy(true);
      try {
        const text = await geminiAnswer(q, key.trim());
        setOut({ title: "Gemini tutor", body: text, via: "Google Gemini (your key, this browser only)" });
      } catch (e) {
        setErr(`Gemini failed (${e instanceof Error ? e.message : "unknown error"}). Try a question from the built-in topics: quadratics, trigonometry, forces, electricity, waves, moles, acids, mean, energy, half-life.`);
      } finally {
        setBusy(false);
      }
      return;
    }
    setErr("I don't have a built-in explanation for that yet. Try one of these: quadratics, trigonometry, forces, electricity, waves, moles, acids, mean, energy, half-life — or add a free Gemini API key below for any question.");
  };

  return (
    <div>
      <h2 className="text-2xl font-black" style={{ color: C }}>Doubt solver</h2>
      <p className="mt-1 text-sm text-black/70">Ask a concept question. The built-in tutor answers offline, step by step, with a worked example.</p>
      <div className="mt-4"><Card>
        <textarea value={q} onChange={(e) => setQ(e.target.value)} rows={3}
          placeholder="e.g. How do I solve a quadratic equation? Or: why does temperature speed up a reaction?"
          className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm" />
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn primary onClick={ask} disabled={busy || !q.trim()}>{busy ? "Thinking…" : "Explain it →"}</Btn>
          {["How do I factorise a quadratic?", "What is V = IR?", "How do moles work?"].map((s) => (
            <button key={s} onClick={() => setQ(s)} className="rounded-full px-3 py-1.5 text-xs font-semibold" style={{ background: SAND, color: C }}>{s}</button>
          ))}
        </div>
        {err && <p className="mt-3 text-sm leading-relaxed text-red-800">{err}</p>}
        {out && (
          <div className="mt-4 rounded-xl bg-[#F0EDE5] p-4">
            <p className="font-black" style={{ color: C }}>{out.title}</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-black/80">{out.body}</p>
            <p className="mt-3 text-xs text-black/50">Answered by: {out.via}</p>
          </div>
        )}
      </Card></div>
      <div className="mt-4"><Card>
        <h3 className="font-black" style={{ color: C }}>Optional: Gemini API key (free-form answers)</h3>
        <p className="mt-1 text-sm leading-relaxed text-black/70">
          The built-in tutor covers 10 core topics offline. For any other question, add your own free Google Gemini key.
          It is stored only in this browser and never sent anywhere except Google's API. Leave it blank and everything still works.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)}
            placeholder="AIza… (optional)" className="min-w-0 flex-1 rounded-xl border border-black/15 px-3 py-2 text-sm" />
          <Btn onClick={() => { setGeminiKey(key); alert(key.trim() ? "Key saved in this browser only." : "Key removed."); }}>Save key</Btn>
        </div>
        <p className="mt-2 text-xs text-black/50">Get a free key at Google AI Studio (aistudio.google.com). Never paste a key into a shared computer.</p>
      </Card></div>
    </div>
  );
}

// ---------------- DASHBOARD ----------------
function Dashboard({ progress, setProgress }: { progress: Progress; setProgress: (p: Progress) => void }) {
  return (
    <div>
      <h2 className="text-2xl font-black" style={{ color: C }}>My progress</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          [`${progress.xp}`, "XP earned"],
          [`${accuracy(progress)}%`, "Accuracy"],
          [`${progress.answered}`, "Questions answered"],
          [`${progress.streakDays} day${progress.streakDays === 1 ? "" : "s"}`, "Streak"],
        ].map(([n, l]) => (
          <Card key={l}>
            <div className="text-2xl font-black" style={{ color: C }}>{n}</div>
            <div className="text-xs text-black/60">{l}</div>
          </Card>
        ))}
      </div>
      {SUBJECTS.map((s) => {
        const d = diagnose(progress, s);
        return (
          <div key={s} className="mt-4"><Card>
            <h3 className="font-black" style={{ color: C }}>{s} — topic mastery</h3>
            {d.length === 0 ? (
              <p className="mt-2 text-sm text-black/60">No attempts yet.</p>
            ) : (
              <div className="mt-2">{d.map((m) => <MasteryBar key={m.topic} m={m} />)}</div>
            )}
          </Card></div>
        );
      })}
      <div className="mt-4"><Card>
        <h3 className="font-black" style={{ color: C }}>Recent sessions</h3>
        {progress.sessions.length === 0 ? (
          <p className="mt-2 text-sm text-black/60">No sessions yet.</p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm">
            {[...progress.sessions].reverse().slice(0, 8).map((s, i) => (
              <li key={i}>{new Date(s.at).toLocaleString("en-GB")} — {s.subject}: {s.correct}/{s.total} correct</li>
            ))}
          </ul>
        )}
        {progress.answered > 0 && (
          <div className="mt-4">
            <Btn onClick={() => { if (confirm("Reset all progress, flashcards and sessions?")) setProgress(EMPTY_PROGRESS); }}>
              Reset all progress
            </Btn>
          </div>
        )}
      </Card></div>
    </div>
  );
}
