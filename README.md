# MidwiferyMicro — Exam Reviewer

An exam reviewer for BS Midwifery covering **Medical Parasitology**, **Protozoology in Midwifery**, and **Mycology & Virology**.

Built with React 19, Vite, TypeScript, Tailwind CSS v4 and shadcn/ui (Radix UI).

## Features

- **Notes**: every table from the handout and slides, with search across all topics and organism profile cards.
- **Flashcards**: 101 term cards + 17 picture cards. Term-first or definition-first, shuffle, "still learning" review, keyboard shortcuts (Space, ← →, 1, 2).
- **Mock exam**: 70 multiple-choice questions. Pick coverage and length, optional timer, practice mode with instant feedback, question map with flags, per-topic results, and "retake the ones I missed".
- **Identify & label**: name-the-organism quiz, label-the-parts with numbered pins on the pictures, and a gallery with a hide-names self-quiz.
- Progress (mastered cards, exam scores) is saved in the browser's localStorage.
- Light and dark mode; responsive with a bottom tab bar on phones.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Deploy to Vercel

**Option A — from GitHub (recommended)**

1. Push this folder to a new GitHub repository.
2. In Vercel, click **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

`vercel.json` rewrites every page route to `index.html`, so refreshing on `/flashcards` or `/exam` works.

## Editing content

All study content lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `notes.ts` | Topics, note sections (tables, bullets, tips) and organism profiles |
| `flashcards.ts` | Term/definition flashcards |
| `questions.ts` | Mock exam questions (`answer` is the index of the correct option) |
| `images.ts` | Pictures for identification and the label pins (x/y in % of the image) |

Pictures are in `public/images/`.

## Adding more shadcn/ui components

`components.json` is set up, so you can run e.g. `npx shadcn@latest add tooltip`.

## Sources

- Medical Parasitology handout (BS Midwifery)
- *Protozoology in Midwifery* presentation
- Mycology & Virology infographic

Follow current local clinical guidelines for diagnosis and treatment in pregnancy.
