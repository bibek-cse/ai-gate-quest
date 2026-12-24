# GATE & ESE Quest

UPSC ESE and GATE practice for **ECE** and **CSE**, starting from zero. Every chapter answers "why do we need this?" first,
then gives short notes with an animation, lectures, and questions in the exam's own format.

<img width="400" height="400" alt="ai-gate-quest-qr-only" src="https://github.com/user-attachments/assets/70e6914a-c5b8-4686-af5c-e1c3c1546dcb" />

Live at: https://bibek-cse.github.io/ai-gate-quest/

## ESE edition

| Part | What it is |
|---|---|
| **ECE tab** | 11 subjects and 52 chapters in the order of the ESE Electronics & Telecom syllabus, plus the computer section of Paper II |
| **CSE tab** | Computer organization, OS, databases, networks, programming, then data structures and algorithms in ESE format, then the AI and GATE DA subjects |
| **Why?** | 76 foundation cards (why a diode, why a register, why a cache). They also open as pop-ups under each question |
| **Question types** | direct, numerical with 4 options, "statements 1, 2, 3", Statement (I)/(II), match the list. Built fresh each time |
| **My assessment** | accuracy by chapter, subject and question type, time per question, weak foundations, and a practice set made from them |
| **Mock test** | 25, 75 or 150 questions, 72 s each, +2 and −⅔, pause and resume |
| **Watch** | GATE ACADEMY playlists and lectures (Umesh Dhande sir and team), Pankaj Sharma sir for programming, animated explainers, and ready YouTube searches |
| **Ask AI** | opens ChatGPT, Claude or Perplexity with the question already typed. No key is stored here |

UPSC ESE has four branches (Civil, Mechanical, Electrical, Electronics & Telecom). There is no separate CSE paper.
All questions are original practice, not copies of past papers. Past papers: https://upsc.gov.in/examinations/previous-question-papers

### Editing the ESE notes and questions

They are plain text in `data/ese_*.js`. The format is explained at the top of `js/ese.js`. One line = one item:

```
? 2 || question || correct option || wrong || wrong || wrong || working || trap
+ a true statement
x a false statement => the correction
a Statement (I) || Statement (II) || A || comment
m List-I / List-II : a => b ; c => d ; e => f ; g => h
```

Numericals are in `js/gen_ese.js`, foundation cards in `data/basics.js`, the exam date in `data/subjects.js` (`EXAM`).

## The AI and GATE DA part

| Part | What it is |
|---|---|
| 10 subjects, 91 chapters | Machine Learning, Maths for AI, Deep Learning, Meta Learning, LLMs, VLMs, Multimodal, Data Structures, Algorithms, Python |
| **AI by Hand** | 46 animated walk-throughs with tiny matrices: attention, CNN, a whole Transformer block, backprop, softmax, LoRA, Dijkstra and more. Shuffle the numbers, then solve one yourself |
| **Shorts** | The same reels as a full-screen swipe feed, with short videos in between |
| **Watch tab** | Explainer videos for every chapter. Data Structures and Algorithms lead with Pankaj Sharma sir (Unacademy, GATE ACADEMY); maths and AI use 3Blue1Brown, StatQuest and others |

Videos are embedded from YouTube and belong to their channels.

## Adding a reel or a video

- Reels live in `data/reels_*.js`. `make(r)` returns the steps and `quiz(r)` a fresh question. Compute every number in code so shuffling stays correct. Building blocks (`M` matrix, `bars`, `plot`, `mm` matrix product) are in `js/byhand.js`.
- Videos live in `data/videos.js` as `[youtubeId, channel, title, seconds]` under a chapter id.

## How a round works

- 8 questions: the 6 hand-written questions of that level in random order, plus 2 generated ones (new numbers every time).
- Stars: 1★ at 50 %, 2★ at 70 %, 3★ at 90 %. XP: +10 per correct answer, +5 on a streak of 3 or more, ×1.5 at GATE level.
- Progress is stored in the browser (localStorage). There are no accounts, no tracking, and nothing is sent anywhere.

## Adding theory

Theory lives in `data/theory_ml_*.js` as `THEORY.<chapterId> = { mins, sections: [{ h, html, anim?, cap? }] }`.
Maths uses `$…$` / `$$…$$` (KaTeX). Animations are in `js/anims.js` (`ANIM.<name>(element)`).

## Adding questions

Hand-written questions live in `data/*.js`. Each one is a single array:

```js
[level, "question", ["correct option", "wrong", "wrong", "wrong"], 0,
 "WHAT it is", "WHY it works / matters", "HOW to compute or apply it", "TRAP students fall into"]
```

Put the correct option first with index `0`. Options are shuffled at play time.
Generators live in `js/gen_ml.js` and return `{q, opts?, ans, tol?, what, why, how, trap}`.

A new subject needs a `data/<subject>.js` file that fills `QBANK.<id>`. Then set `bank: "<id>"` for that
subject in `data/subjects.js` and add the script tag to `index.html`.

## Deploy (GitHub Pages)

Upload this folder's contents to the root of the repo `ai-gate-quest`, then go to **Settings → Pages → Deploy from
a branch → main / (root)**.
