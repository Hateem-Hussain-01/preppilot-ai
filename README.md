# PrepPilot AI — Turn Past Papers into a Personal Tutor

**HackOdisha 6.0 solo entry** · Webwiz, NIT Rourkela · 11–13 Dec 2026 · by Muhammad Hateem Hussain

Most students revise blind — re-reading what they already know. PrepPilot tests you for 5 minutes,
finds your weak topics, and builds your day-by-day revision plan. No tutor fees. No account. No internet needed.

## Try it
- **Live demo:** _(Vercel URL added after deploy — see DEPLOY.md)_
- **Local:** `npm install && npm run dev` → http://localhost:3000

## What it does
1. **Adaptive quiz** — 3 subjects (Maths, Physics, Chemistry), 30 original questions, topic + difficulty filters, timer, instant explanations.
2. **Diagnosis engine** — per-topic mastery %, weakest-topic ranking. Rule-based and transparent.
3. **7-day revision plan** — enter your exam date + hours/day; the plan weights weak topics heaviest. Printable.
4. **Smart flashcards** — auto-built from every question you get wrong; Again/Good spaced repetition.
5. **Doubt solver** — built-in tutor answers 10 core topics offline, step by step with worked examples. Optional free Gemini API key (BYOK, browser-only) for any other question.
6. **Progress dashboard** — XP, streak, accuracy, mastery bars, session history. All stored in localStorage — nothing leaves your browser.

## Tech
Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4. No backend, no database, no API keys required.

## Originality & build disclosure
- All 30 quiz questions and all tutor explanations were written originally for this project. No past-paper text was copied; no copyrighted assets are used.
- The scaffold, question bank, and core engines were prepared before the HackOdisha event window (4 Dec 2026) and will be extended live during the 36-hour window (11–13 Dec) with additional questions and features, committed with event-window timestamps. See `../IDEA.md` (workspace) for the full plan.

## Project structure
```
app/
  layout.tsx      — metadata + shell
  page.tsx        — the whole app (landing, quiz, plan, flashcards, doubt solver, dashboard)
  globals.css     — Tailwind + theme
data/questions.ts — 30 original questions (10 per subject)
lib/engine.ts     — progress storage, diagnosis, 7-day plan generator
lib/ai.ts         — offline doubt-solver tutor + optional Gemini BYOK
```

## Why this matters
A private tutor costs Rs 5,000–20,000/month in Pakistan and India. PrepPilot gives every student the most
valuable part of tutoring — knowing exactly what to study next — for free, on any phone, even offline.

## Author
Muhammad Hateem Hussain — COO & Co-Founder, CodeBettle · Python trainer (2,500+ learners) · Builder of Zass Education (1,654 Cambridge past papers catalogued).
