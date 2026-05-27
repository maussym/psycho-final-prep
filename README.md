# Psych Trainer

A polished Duolingo-style exam-prep trainer for a 189-question psychology final.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To produce a production build:

```bash
npm run build
npm run preview
```

## Tech

- **React + TypeScript + Vite**
- **Tailwind CSS** + shadcn-style primitives (Radix UI under the hood)
- **Framer Motion** for transitions and micro-interactions
- **Zustand** with `persist` middleware (localStorage) for state
- **Recharts** for the per-block accuracy charts
- **canvas-confetti** for a tasteful celebration at ≥ 90%
- **lucide-react** for line icons

## File layout

```
src/
├── App.tsx                 # AnimatePresence-based screen router
├── main.tsx                # Vite entry
├── index.css               # Tailwind + design tokens (light/dark)
├── lib/
│   ├── questions.ts        # All 189 questions + distractors
│   ├── types.ts            # Block list + shared types
│   └── utils.ts            # cn / shuffle / weightedSample / pct
├── store/useStore.ts       # Zustand store (persisted slice + spaced rep)
├── components/
│   ├── Layout.tsx
│   ├── TopBar.tsx
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx
│   ├── ui/                 # button, card, dialog, progress, switch, …
│   ├── quiz/
│   │   ├── QuestionCard.tsx
│   │   └── OptionButton.tsx
│   └── stats/BlockMastery.tsx
└── pages/
    ├── Home.tsx
    ├── BlockPicker.tsx
    ├── Quiz.tsx
    ├── Results.tsx
    ├── Flashcards.tsx
    └── Settings.tsx
```

## Editing questions

Open `src/lib/questions.ts`. Each entry looks like:

```ts
{
  id: 17,
  block: "Motivation",
  question: "Which of the following is NOT one of the three needs in McClelland's acquired-needs theory?",
  answer: "Self-actualization.",
  distractors: ["Need for Achievement.", "Need for Affiliation.", "Need for Power."],
},
```

- **Keep the `id` stable.** Persisted per-question stats are keyed by it.
- **Distractors** should be plausible terms from the same topic, with similar length and register to the answer.
- Options are shuffled per render so the correct answer is never positionally predictable.

## Deploy to Vercel

The project ships with a `vercel.json`, an `.nvmrc` pinning Node 20, and SPA
rewrites — Vercel will Just Work with zero extra config.

**One-time setup:**

1. Push the repo to GitHub (or GitLab / Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Vite. Leave the defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**.

**From the CLI instead:**

```bash
npm i -g vercel
vercel        # first run links the project
vercel --prod # deploy to production
```

There are no environment variables to set — the app is fully client-side and
persists to `localStorage`.

## Keyboard shortcuts

| Where        | Key            | Action                       |
|--------------|----------------|------------------------------|
| Quiz         | `1`–`4`        | Select option                |
| Quiz         | `Enter` / `␣`  | Continue (after answering)   |
| Quiz         | `←` / `→`      | Back / forward               |
| Flashcards   | `Space`        | Flip                         |
| Flashcards   | `j` / `k`      | Don't know / Know it (flipped) |
| Flashcards   | `←` / `→`      | Prev / next card             |
