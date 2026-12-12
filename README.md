# SSD Lock-In

Study site for **EEEN20070 Solid State Devices** (UCD), all four chapters.

**Live site:** https://albinjoby82-ops.github.io/SSD_Lock-In/

Four stages, one per chapter: Semiconductors, Junctions and the pn diode, the MOSFET, the BJT.

Every idea is taught with the same loop:

1. **See**: a diagram that builds up one step at a time.
2. **Play**: a small demo. Change something, watch what moves.
3. **Draw**: draw it on paper from memory, then check against a mark list.
4. **Say**: put the explanation in order, then read the exam-ready version.
5. **Do**: the tutorial question, placed right after the idea it needs.

**Exam problems** (`#/p`): real final-exam questions from the 2014 to 2018 papers, sorted by stage and by question type, most common first. Each type has a spot-it line, the pattern, one worked question and the rest to do alone, with step-by-step model answers and the marker's comments. The sidebar lists every question type under its stage, and each type has its own page (`#/p/<stage>/<type>`) with its questions listed under it. The five papers can also be sat whole. Content is in `content/p1.js` to `p4.js`.

**Extra practice** (`content/x2.js`): new questions in the exam's style, added after the past-paper questions of a question type with `SSD.pextra(stage, type, items)`. They are marked Extra, do not count towards the star ratings and do not appear in the whole papers. Their "Watch out" tip opens with the answer. Stage 2 has 10 so far.

**Review** (`#/review`): spaced repetition for the two things the exam makes you produce from memory, diagrams and written answers. The exam deck (`content/r.js`) is 51 cards: every diagram, explanation and derivation the 2014 to 2018 papers asked for, each tagged with the questions that asked for it. A card joins the deck when you reach it in its lesson. Rate it "Missed it" (back in 10 minutes), "Nearly" (tomorrow) or "Got it" (1, then 2, then 4, then 7 days). Rating any other Draw or Type-it card "Missed it" or "Nearly" adds it too. Draw cards have a draw order hint, a "Study it first" mode that builds the figure stroke by stroke, and an on-screen sketch pad that shows the answer under your lines. Type-it cards have a key-word hint, a put-the-points-in-order hint, a word counter and a per-point tick list. `#/review/sheet` shows the whole deck with answers on one page.

**MOSFET bankers** (`bankers.html`): Stage 3 as one deck of 138 click-through cards, taught in order (types and signs, the gate band diagram, the C-V curve, the channel, the I-V curves, transconductance, "Read the question", and "Calculations: what do I write down?"). Multiple choice, yes/no, pick-the-diagram and tick-the-formulas cards, each tagged with the past paper, tutorial question or slide it comes from. A missed card comes back three cards later; a card you get right returns after 1, 2, 4, then 7 days. Engine and figures in `js/bankers.js`, cards in `content/bankers3.js`, check with `node tests/bankers.js`.

Also: the 7 rules (the pattern behind every band diagram), a Drill for mixed recall, and the formula sheet split into what the exam gives you and what you have to learn.

All diagrams are drawn in code (`js/kit.js`). No slide images are stored here.

## Layout

- `index.html`, `css/site.css`, `js/app.js` (lesson player), `js/kit.js` (drawing kit)
- `content/stages.js`, `rules.js`, `formula.js`, `home.js`
- `content/r.js` the exam deck: which lesson cards go into Review, their draw orders, and the extra derivation and 30-word cards
- `content/sNx.js` lessons and `content/dNx.js` their figures, two files per half-chapter
- `vendor/katex` maths rendering, bundled so the site works offline

No build step. Open `index.html`.

`node tests/deck.js` checks that every exam-deck entry in `content/r.js` still matches exactly one lesson card. Run it after changing a Draw or Type-it prompt: the deck finds its cards by their prompt text.

`questions-albin-asked.md` is the log of things I asked while studying.
