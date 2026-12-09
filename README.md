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

Also: the 7 rules (the pattern behind every band diagram), a Drill for mixed recall, and the formula sheet split into what the exam gives you and what you have to learn.

All diagrams are drawn in code (`js/kit.js`). No slide images are stored here.

## Layout

- `index.html`, `css/site.css`, `js/app.js` (lesson player), `js/kit.js` (drawing kit)
- `content/stages.js`, `rules.js`, `formula.js`, `home.js`
- `content/sNx.js` lessons and `content/dNx.js` their figures, two files per half-chapter
- `vendor/katex` maths rendering, bundled so the site works offline

No build step. Open `index.html`.

`questions-albin-asked.md` is the log of things I asked while studying.
