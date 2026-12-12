/* SSD Lock-In app: registry, router, lesson player, card renderers. See AUTHORING.md. */
(function () {
  'use strict';
  var SSD = window.SSD = { stages: {}, lessons: {}, figs: {}, widgets: {}, rules: [], formula: null, home: null, psets: {} };
  SSD.pset = function (o) { SSD.psets[o.id] = o; };   // exam problems for one stage (content/p1.js to p4.js)
  SSD.pextra = function (stage, type, items) {        // new exam-style questions for one question type (content/x2.js): shown after its past-paper questions
    var P = SSD.psets[stage], t = null; if (P) P.types.forEach(function (x) { if (x.id === type) t = x; });
    if (!t) { console.warn('pextra: no question type ' + stage + '/' + type); return; }
    items.forEach(function (it) { it.x = true; t.items.push(it); });
  };
  SSD.stage = function (o) { SSD.stages[o.id] = o; };
  SSD.lesson = function (o) { SSD.lessons[o.id] = o; };
  /* extra questions (content/e1.js ...): quick-fire items, Imperial items, and where they go in each lesson */
  SSD.quicks = {}; SSD.extras = {}; SSD.embeds = [];
  SSD.quick = function (stage, list) { list.forEach(function (q) { q.stage = stage; SSD.quicks[q.id] = q; }); };
  SSD.extra = function (stage, list) { list.forEach(function (q) { q.stage = stage; SSD.extras[q.id] = q; }); };
  SSD.embed = function (lessonId, spec) { SSD.embeds.push({ id: lessonId, spec: spec }); };

  /* ---------- storage (works even if the browser blocks it) ---------- */
  var mem = { done: {}, marks: {}, pos: {}, prefs: {}, notes: '' };
  try { var raw = localStorage.getItem('ssd.v2'); if (raw) mem = Object.assign(mem, JSON.parse(raw)); } catch (e) { }
  function save() { try { localStorage.setItem('ssd.v2', JSON.stringify(mem)); } catch (e) { } }

  /* ---------- text: tiny markdown + KaTeX ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tex(t, display) {
    try { return katex.renderToString(t, { displayMode: !!display, throwOnError: false }); } catch (e) { return esc(t); }
  }
  function inl(s) {
    // maths is rendered first and swapped in after markdown, so **bold** can wrap $maths$ and KaTeX output is never touched
    var M = [];
    var t = String(s).split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).map(function (p) {
      if (/^\$\$/.test(p)) { M.push('<span class="dm">' + tex(p.slice(2, -2), true) + '</span>'); return '\u0000' + (M.length - 1) + '\u0001'; }
      if (/^\$/.test(p)) { M.push(tex(p.slice(1, -1), false)); return '\u0000' + (M.length - 1) + '\u0001'; }
      return p;
    }).join('');
    return fmtText(t).replace(/\u0000(\d+)\u0001/g, function (m, i) { return M[+i]; });
  }
  function fmtText(p) {
      return esc(p).replace(/"([^"]*)"/g, '\u201c$1\u201d').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/==([^=]+)==/g, '<mark>$1</mark>');
  }
  function md(s) {
    if (s == null) return '';
    return String(s).trim().split(/\n\s*\n/).map(function (b) {
      b = b.trim();
      if (/^\$\$[\s\S]*\$\$$/.test(b)) return '<div class="dm">' + tex(b.slice(2, -2), true) + '</div>';
      if (/^- /.test(b)) return '<ul>' + b.split(/\n/).map(function (l) { return '<li>' + inl(l.replace(/^- /, '')) + '</li>'; }).join('') + '</ul>';
      return '<p>' + b.split(/\n/).map(inl).join('<br>') + '</p>';
    }).join('');
  }
  SSD.md = md; SSD.inl = inl;
  SSD.math = function (el) {            // render $...$ left in plain text inside el (labels, readouts)
    Array.prototype.forEach.call(el.querySelectorAll('*'), function (n) {
      if (n.children.length === 0 && /\$[^$]+\$/.test(n.textContent) && !n.closest('.katex')) n.innerHTML = inl(n.textContent);
    });
    if (el.children.length === 0 && /\$[^$]+\$/.test(el.textContent)) el.innerHTML = inl(el.textContent);
  };
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function fig(spec) {                 // function | 'name' | {f:'name', o:{}}
    if (!spec) return '';
    try {
      if (typeof spec === 'function') return spec();
      if (typeof spec === 'string') return spec.charAt(0) === '<' ? spec : SSD.figs[spec]();
      return SSD.figs[spec.f](spec.o || {});
    } catch (e) { return '<p class="err">Figure error: ' + esc(e.message) + '</p>'; }
  }
  function figBox(spec, cap) { var f = h('figure', 'figbox', fig(spec)); if (cap) f.appendChild(h('figcaption', '', inl(cap))); return f; }

  /* ---------- ordering ---------- */
  function lnum(id) { var p = String(id).split('.'); return +p[0] * 1000 + +p[1]; }
  function lessonsOf(sid) { return Object.keys(SSD.lessons).filter(function (k) { return +String(k).split('.')[0] === +sid; }).sort(function (a, b) { return lnum(a) - lnum(b); }).map(function (k) { return SSD.lessons[k]; }); }
  function allLessons() { return Object.keys(SSD.lessons).sort(function (a, b) { return lnum(a) - lnum(b); }).map(function (k) { return SSD.lessons[k]; }); }
  function stageIds() { return Object.keys(SSD.stages).sort(); }
  SSD.lessonsOf = lessonsOf;

  var KICK = { quick: 'Quick-fire', wrap: 'Wrap-up', goals: 'Start', see: 'See it', play: 'Play with it', check: 'Quick check', draw: 'Draw it', say: 'Type it', eq: 'Equation', tut: 'Tutorial question', recap: 'The pattern', text: 'Read' };

  /* ---------- review deck: spaced repetition for the diagrams (draw) and written answers (say) ----------
     mem.sr[sid] = { b: box 0..4, due: ms, n: times rated, last, miss: [mark indexes left out last time] }
     Missed -> back in 10 minutes.  Nearly -> tomorrow.  Got it -> 1, then 2, then 4, then 7 days.
     A study day starts at 04:00, so cards done late at night still come back the next morning. */
  var IV = [0, 1, 2, 4, 7], MIN = 60e3;
  function hash36(s) { var x = 5381, i; for (i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); }
  function sidOf(L, c) { return c._sid || (c._sid = (L ? L.id : 'x') + (c.t === 'draw' ? 'd' : 's') + hash36(String(c.prompt || ''))); }
  function studyDay(ts, plus) { var d = new Date(ts - 4 * 3600e3); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + (plus || 0)); return d.getTime() + 4 * 3600e3; }
  function srGet(sid) { return (mem.sr || {})[sid]; }
  function srEnrol(sid, due) { mem.sr = mem.sr || {}; if (!mem.sr[sid]) { mem.sr[sid] = { b: 0, n: 0, due: due != null ? due : Date.now() + 10 * MIN, t0: Date.now() }; save(); } return mem.sr[sid]; }
  function srRate(sid, g, missed) {
    var s = srEnrol(sid), now = Date.now(), today = studyDay(now);
    s.n = (s.n || 0) + 1; s.last = now; s.g = g;
    if (missed && missed.length) s.miss = missed; else delete s.miss;
    if (g === 0) { s.b = 0; s.due = now + 10 * MIN; }
    else if (g === 1) { s.b = Math.max(1, s.b); s.due = studyDay(now, 1); }
    else { if (s.up !== today) { s.b = Math.min(4, s.b + 1); s.up = today; } s.b = Math.max(1, s.b); s.due = studyDay(now, IV[s.b]); }
    save(); return s;
  }
  function whenText(due) {
    var now = Date.now(); if (due <= now) return 'now';
    if (due - now < 60 * MIN) return 'in ' + Math.max(1, Math.round((due - now) / MIN)) + ' minutes';
    var d = Math.round((studyDay(due) - studyDay(now)) / 864e5); return d <= 0 ? 'later today' : d === 1 ? 'tomorrow' : 'in ' + d + ' days';
  }
  function deckCards() {                 // every draw and type-it card, with its lesson
    if (deckCards.c) return deckCards.c; var a = [];
    allLessons().forEach(function (L) { (L.cards || []).forEach(function (c) { if (c.t === 'draw' || c.t === 'say') a.push({ L: L, c: c, sid: sidOf(L, c) }); }); });
    return (deckCards.c = a);
  }
  function inDeck() { return deckCards().filter(function (x) { return srGet(x.sid); }); }
  function dueCards(kind) {
    var now = Date.now();
    return inDeck().filter(function (x) { return srGet(x.sid).due <= now && (!kind || x.c.t === kind); })
      .sort(function (a, b) { var A = srGet(a.sid), B = srGet(b.sid); return A.b - B.b || A.due - B.due; });
  }
  function estMin(list) { var m = 0; list.forEach(function (x) { m += x.c.t === 'draw' ? 1.5 : 2; }); return Math.max(1, Math.round(m)); }
  function paintDue() {
    var n = dueCards().length, pill = document.getElementById('revb');
    if (pill) { pill.innerHTML = 'Review' + (n ? ' <i>' + n + '</i>' : ''); pill.classList.toggle('due', n > 0); }
    var nl = document.querySelector('nav .nl.rev i'); if (nl) { nl.textContent = n || ''; nl.classList.toggle('hid', !n); }
  }
  function dueBanner(text) {
    var d = dueCards(); if (!d.length) return null;
    var a = h('a', 'duebar', '<b>' + d.length + ' review card' + (d.length > 1 ? 's are' : ' is') + ' due</b><span>' + (text || 'Do them first. About ' + estMin(d) + ' min.') + '</span><em>Start &rarr;</em>');
    a.href = '#/review/go'; return a;
  }
  function examLine(refs) { return h('div', 'examl', '<span>&#9733; The exam asked for this</span> ' + refs.map(function (r) { return '<b>' + esc(r) + '</b>'; }).join(' ')); }
  SSD.deckSpec = []; SSD.deck = function (list) { SSD.deckSpec = SSD.deckSpec.concat(list); };
  function resolveDeck() {               // mark the exam deck's cards (content/r.js); add the new ones it defines
    SSD.deckSpec.forEach(function (e) {
      var L = SSD.lessons[e.l]; if (!L) { console.warn('deck: no lesson ' + e.l); return; }
      if (e.card) {
        var at = -1; if (e.after) L.cards.forEach(function (c, i) { if (at < 0 && cardText(c).indexOf(e.after) === 0) at = i + 1; });
        if (at < 0) { if (e.after) console.warn('deck: no card "' + e.after + '" in ' + e.l); at = L.cards.length; L.cards.forEach(function (c, i) { if ((c.t === 'wrap' || c.t === 'recap') && i < at) at = i; }); }
        e.card.core = e; L.cards.splice(at, 0, e.card); return;
      }
      var hit = L.cards.filter(function (c) { return c.t === e.t && String(c.prompt || '').indexOf(e.has) >= 0; });
      if (hit.length !== 1) console.warn('deck: ' + hit.length + ' cards match "' + e.has + '" in ' + e.l);
      if (hit.length) hit[0].core = e;
    });
    deckCards.c = null;
    allLessons().forEach(function (L) {   // lessons finished before the deck existed: their exam cards start now
      if (mem.done[L.id]) (L.cards || []).forEach(function (c) { if (c.core && (c.t === 'draw' || c.t === 'say')) srEnrol(sidOf(L, c), Date.now()); });
    });
  }
  SSD.pfigs = function (list) {          // add a drawn sketch to a past-paper solution that only had words
    list.forEach(function (x) { var it = findPast(x[0]); if (it) it.steps.push(x[1]); else console.warn('pfigs: no past-paper item ' + x[0]); });
  };
  function deckFor(it) {                 // the exam-deck cards that drill this past-paper question
    return deckCards().filter(function (x) { return x.c.core && (x.c.core.exam || []).some(function (r) { return it.refs.some(function (q) { return q.indexOf(r) === 0 || r.indexOf(q) === 0; }); }); });
  }
  SSD.srDebug = { rate: srRate, get: srGet, due: dueCards, deck: deckCards, sid: sidOf };

  /* ---------- self marking ---------- */
  // rateRow(key)          two buttons, for worked questions
  // rateRow(key, sr)      three buttons that also schedule the card.  sr = { sid, core, hinted(), missed(), onRate(g) }
  function rateRow(key, sr) {
    var row = h('div', 'rate'), note = h('div', 'ratenote'), box = h('div', 'ratebox');
    row.appendChild(h('span', 'rl', 'How did that go?'));
    (sr ? [[0, 'Missed it'], [1, 'Nearly'], [2, 'Got it']] : [['ok', 'Got it'], ['redo', 'Redo later']]).forEach(function (o) {
      var b = h('button', 'b' + (sr ? ' g' + o[0] : mem.marks[key] === o[0] ? ' on' : ''), o[1]);
      b.onclick = function () {
        Array.prototype.forEach.call(row.querySelectorAll('button'), function (x) { x.classList.remove('on'); }); b.classList.add('on');
        if (!sr) { mem.marks[key] = o[0]; save(); return; }
        var g = o[0], capped = g === 2 && sr.hinted && sr.hinted(), st = null; if (capped) { g = 1; b.classList.remove('on'); row.querySelector('.g1').classList.add('on'); }
        if (key) mem.marks[key] = g === 2 ? 'ok' : 'redo';
        if (sr.core || g < 2 || srGet(sr.sid)) st = srRate(sr.sid, g, sr.missed ? sr.missed() : null); else save();
        note.innerHTML = st ? (capped ? 'You used a hint, so this counts as <b>Nearly</b>. ' : '') + (sr.review && g === 0 ? 'You get it again <b>at the end of this round</b>.' : 'This card comes back <b>' + whenText(st.due) + '</b>.') : '';
        paintDue(); if (sr.onRate) sr.onRate(g);
      };
      row.appendChild(b);
    });
    box.appendChild(row); box.appendChild(note);
    box.suggest = function (g) { Array.prototype.forEach.call(row.querySelectorAll('button'), function (x) { x.classList.toggle('sug', x.classList.contains('g' + g)); }); };
    return box;
  }

  /* ---------- card renderers.  Each returns {el, advance()} ; advance() is true if it used the key press ---------- */
  var R = {};
  R.goals = function (c, L) {
    var el = h('div');
    el.appendChild(h('p', 'lead', 'After this lesson you can:'));
    el.appendChild(h('ul', 'goals', (L.goals || []).map(function (g) { return '<li>' + inl(g) + '</li>'; }).join('')));
    if (L.need) el.appendChild(h('p', 'need', '<b>You need first:</b> ' + inl(L.need)));
    if (L.rules && L.rules.length) { var p = h('p', 'need', '<b>Rules used:</b> '); L.rules.forEach(function (n) { p.appendChild(ruleChip(n)); }); el.appendChild(p); }
    el.appendChild(h('p', 'srcl', (L.time ? 'About ' + L.time + ' minutes. ' : '') + (L.src ? 'From: ' + esc(L.src) : '')));
    var db = dueBanner('Warm up with them before this lesson.'); if (db) el.appendChild(db);
    el.appendChild(h('p', 'how', 'Have paper and a pen beside you. Press <kbd>Space</kbd> or <kbd>&rarr;</kbd> to move on.'));
    return { el: el };
  };
  R.see = function (c) {
    var el = h('div'), fb = figBox(c.fig), steps = c.steps || [], n = steps.length, cur = n ? 1 : 0;
    el.appendChild(fb);
    var ol = h('ol', 'steps'); steps.forEach(function (s) { ol.appendChild(h('li', '', inl(s))); }); el.appendChild(ol);
    var btn = h('button', 'b pri stepb'), bk = h('button', 'b stepb', '&larr; Step back'), row = h('div', 'steprow');
    row.appendChild(bk); row.appendChild(btn); if (n > 1) el.appendChild(row);
    if (c.note) el.appendChild(h('div', 'key', md(c.note)));
    function paint() {
      Array.prototype.forEach.call(fb.querySelectorAll('[data-s]'), function (g) {
        var s = +g.getAttribute('data-s'); g.classList.toggle('hid', n > 0 && s > cur); g.classList.toggle('new', n > 1 && s === cur && cur > 1);
      });
      Array.prototype.forEach.call(ol.children, function (li, i) { li.classList.toggle('hid', i + 1 > cur); li.classList.toggle('cur', i + 1 === cur); });
      btn.textContent = cur < n ? 'Next step (' + cur + ' of ' + n + ')' : 'All ' + n + ' steps shown'; btn.disabled = cur >= n; bk.disabled = cur <= 1;
    }
    function retreat() { if (cur > 1) { cur--; paint(); return true; } return false; }
    btn.onclick = function () { if (cur < n) { cur++; paint(); } };
    bk.onclick = retreat;
    paint();
    return { el: el, advance: function () { if (cur < n) { cur++; paint(); return true; } return false; }, retreat: retreat, all: function () { cur = n; paint(); } };
  };
  function quiz(c, onRight) {
    var box = h('div', 'quiz');
    box.appendChild(h('div', 'q', md(c.q)));
    if (c.fig) box.appendChild(figBox(c.fig));
    var ops = h('div', 'ops'), why = h('div', 'why hid');
    c.options.forEach(function (o, i) {
      var b = h('button', 'b op', inl(o));
      b.onclick = function () {
        if (i === c.correct) {
          b.classList.add('right'); Array.prototype.forEach.call(ops.children, function (x) { x.disabled = true; });
          why.innerHTML = '<b>Yes.</b> ' + md(c.why || ''); why.classList.remove('hid'); if (onRight) onRight();
        } else { b.classList.add('wrong'); b.disabled = true; why.innerHTML = '<b>Not that one.</b> Look again and pick another.'; why.classList.remove('hid'); }
      };
      ops.appendChild(b);
    });
    box.appendChild(ops); box.appendChild(why);
    return box;
  }
  R.check = function (c) { return { el: quiz(c) }; };
  R.play = function (c) {
    var el = h('div');
    if (c.intro) el.appendChild(h('div', 'intro', md(c.intro)));
    var host = h('div', 'widget');
    if (c.predict) {
      host.classList.add('locked');
      var pq = quiz(c.predict, function () { host.classList.remove('locked'); lock.remove(); });
      pq.insertBefore(h('div', 'kick2', 'Predict first, then try it'), pq.firstChild);
      el.appendChild(pq);
    }
    var lock = h('div', 'lockmsg', 'Answer the question above to unlock the controls.');
    el.appendChild(host); if (c.predict) el.appendChild(lock);
    try { (typeof c.widget === 'function' ? c.widget : SSD.widgets[c.widget])(host, c.o || {}); } catch (e) { host.innerHTML = '<p class="err">Widget error: ' + esc(e.message) + '</p>'; }
    if (c.look) el.appendChild(h('div', 'look', '<b>Look for:</b><ul>' + c.look.map(function (l) { return '<li>' + inl(l) + '</li>'; }).join('') + '</ul>'));
    return { el: el };
  };
  function shuffled(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function stepCount(html) { var n = 0; String(html).replace(/data-s="(\d+)"/g, function (m, d) { n = Math.max(n, +d); return m; }); return n; }
  function buildSpec(spec) { return spec && spec.o && spec.o.steps === false ? { f: spec.f, o: Object.assign({}, spec.o, { steps: true }) } : spec; }
  function seeCaptions(L, spec, n) {     // the See card of this lesson that builds the same figure, if its step count matches
    var nm = typeof spec === 'string' ? spec : spec && spec.f, out = null; if (!nm || !L) return null;
    (L.cards || []).forEach(function (c) { var f = c.t === 'see' && c.fig; if (f && (typeof f === 'string' ? f : f.f) === nm && (c.steps || []).length === n) out = c.steps; });
    return out;
  }
  /* a sketch pad laid over the (hidden) answer: draw with a finger or mouse, then the answer appears under your lines */
  function sketchPad(spec, onClose) {
    var wrap = h('div', 'padwrap'), bar = h('div', 'padbar'), box = h('div', 'pad'), holder = figBox(spec), cv = document.createElement('canvas'), strokes = [], live = null;
    holder.classList.add('ghost'); box.appendChild(holder); box.appendChild(cv);
    var undo = h('button', 'b', 'Undo'), clear = h('button', 'b', 'Clear'), tog = h('button', 'b hid', 'Hide my lines'), x = h('button', 'b', 'Close pad');
    bar.appendChild(h('span', 'rl', 'Sketch here with your finger or the mouse.')); bar.appendChild(undo); bar.appendChild(clear); bar.appendChild(tog); bar.appendChild(x);
    wrap.appendChild(bar); wrap.appendChild(box);
    function paint() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
      g.lineWidth = 2.6 * (window.devicePixelRatio || 1); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#d2560a';
      strokes.forEach(function (s) { g.beginPath(); s.forEach(function (p, i) { if (i) g.lineTo(p[0] * W, p[1] * H); else g.moveTo(p[0] * W, p[1] * H); }); if (s.length === 1) g.lineTo(s[0][0] * W + 0.5, s[0][1] * H); g.stroke(); });
    }
    function fit() { if (!document.body.contains(cv)) { window.removeEventListener('resize', fit); return; } var r = box.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d)); paint(); }
    function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
    cv.addEventListener('pointerdown', function (e) { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (er) { } live = [pt(e)]; strokes.push(live); paint(); });
    cv.addEventListener('pointermove', function (e) { if (!live) return; e.preventDefault(); live.push(pt(e)); paint(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { cv.addEventListener(n, function () { live = null; }); });
    undo.onclick = function () { strokes.pop(); paint(); }; clear.onclick = function () { strokes = []; paint(); };
    tog.onclick = function () { cv.classList.toggle('hid'); tog.textContent = cv.classList.contains('hid') ? 'Show my lines' : 'Hide my lines'; };
    x.onclick = function () { wrap.remove(); if (onClose) onClose(); };
    setTimeout(fit, 0); setTimeout(fit, 300); window.addEventListener('resize', fit);
    return { el: wrap, used: function () { return strokes.length > 0; },
      reveal: function () {
        holder.classList.remove('ghost'); Array.prototype.forEach.call(holder.querySelectorAll('[data-s]'), function (g) { g.classList.remove('hid'); });
        undo.remove(); clear.remove(); x.remove(); tog.classList.remove('hid'); cv.style.pointerEvents = 'none'; bar.querySelector('.rl').textContent = 'Your lines are on top of the answer.'; box.classList.add('shown');
      } };
  }
  /* a tick list that keeps score; used for the mark list (draw) and the points (type it) */
  function tickList(items, label, onChange) {
    var box = h('div'), ul = h('ul', 'marks'), sc = h('b', 'mscore'), cbs = [];
    var p = h('p', 'ml', label + ' '); p.appendChild(sc); box.appendChild(p);
    items.forEach(function (m) { var li = h('li'), lb = h('label'), cb = h('input'); cb.type = 'checkbox'; cbs.push(cb); lb.appendChild(cb); lb.appendChild(h('span', '', inl(m))); li.appendChild(lb); ul.appendChild(li); cb.onchange = paint; });
    box.appendChild(ul);
    function count() { return cbs.filter(function (c) { return c.checked; }).length; }
    function paint() { var n = count(); sc.textContent = n ? n + ' of ' + cbs.length : ''; if (onChange) onChange(n, cbs.length); }
    box.missed = function () { if (!count()) return []; var a = []; cbs.forEach(function (c, i) { if (!c.checked) a.push(i); }); return a; };
    return box;
  }
  function lastMiss(st, items, label) {
    if (!st || !st.miss || !st.miss.length || !items) return null;
    var li = st.miss.filter(function (i) { return items[i]; }).map(function (i) { return '<li>' + inl(items[i]) + '</li>'; }).join('');
    return li ? h('div', 'lastmiss', '<b>' + label + '</b><ul>' + li + '</ul>') : null;
  }
  R.draw = function (c, L, key, ctx) {
    ctx = ctx || {};
    var el = h('div'), sid = sidOf(L, c), core = c.core, st = srGet(sid), used = false, shown = false, pad = null;
    var write = !!c.lines, order = c.order || (core && core.order), bs = buildSpec(c.fig), nb = c.fig ? stepCount(fig(bs)) : 0;
    el.appendChild(h('div', 'prompt', md(c.prompt)));
    if (core && core.exam) el.appendChild(examLine(core.exam));
    if (c.given) el.appendChild(figBox(c.given));
    var lm = lastMiss(st, c.marks, 'Last time you left out:'); if (lm) el.appendChild(lm);
    el.appendChild(h('p', 'paper', (write ? 'Write it out on paper now. No peeking.' : 'Draw it on paper now. No peeking.') + (c.hint ? ' <span class="hint">Stuck? ' + inl(c.hint) + '</span>' : '')));
    var btn = h('button', 'b pri', write ? 'I have written it. Show the answer' : 'I have drawn it. Show the answer'), ans = h('div', 'ans hid');
    var tools = h('div', 'steprow tools'), hintBox = h('div', 'hintbox hid'), study = h('div', 'study hid');
    var hb = h('button', 'b', write ? 'Hint: the steps' : order ? 'Hint: the draw order' : 'Hint: what it must show');
    hintBox.innerHTML = order ? '<div class="ml">' + (write ? 'Go in this order:' : 'Draw it in this order:') + '</div><ol>' + order.map(function (s) { return '<li>' + inl(s) + '</li>'; }).join('') + '</ol>'
      : '<div class="ml">It needs these ' + (c.marks || []).length + ' things:</div><ul>' + (c.marks || []).map(function (s) { return '<li>' + inl(s) + '</li>'; }).join('') + '</ul>';
    hb.onclick = function () { used = true; hintBox.classList.remove('hid'); hb.disabled = true; };
    var sb = h('button', 'b', 'Study it first');
    function openStudy() {
      used = true; study.innerHTML = ''; study.classList.remove('hid'); sb.disabled = true;
      study.appendChild(h('div', 'ml', nb > 1 ? 'Copy each stroke on paper as it appears.' : write ? 'Read it line by line. Say each line out loud.' : 'Look for 20 seconds. Say what each line is.'));
      var fb = write ? h('div', 'lines', md(c.lines)) : figBox(bs), cap = h('p', 'studycap'), k = nb > 1 ? 1 : nb, caps = nb > 1 ? seeCaptions(L, c.fig, nb) : null;
      study.appendChild(fb); study.appendChild(cap);
      var nx = h('button', 'b pri'), hide = h('button', 'b', 'Hide it. Now do it from memory'), row = h('div', 'steprow');
      function paint() {
        Array.prototype.forEach.call(fb.querySelectorAll('[data-s]'), function (g) { var s = +g.getAttribute('data-s'); g.classList.toggle('hid', nb > 1 && s > k); g.classList.toggle('new', nb > 1 && s === k && k > 1); });
        cap.innerHTML = caps ? '<b>' + k + '.</b> ' + inl(caps[k - 1]) : ''; nx.textContent = k < nb ? 'Next stroke (' + k + ' of ' + nb + ')' : 'All ' + nb + ' strokes shown'; nx.disabled = k >= nb;
      }
      nx.onclick = function () { if (k < nb) { k++; paint(); } };
      hide.onclick = function () { study.classList.add('hid'); study.innerHTML = ''; sb.disabled = false; sb.textContent = 'Study it again'; };
      if (nb > 1) row.appendChild(nx); row.appendChild(hide); study.appendChild(row); paint();
    }
    sb.onclick = openStudy;
    var pb = h('button', 'b', '&#9998; Sketch on screen');
    function openPad() { if (pad || shown) return; pad = sketchPad(c.fig, function () { pad = null; pb.disabled = false; mem.prefs.pad = false; save(); }); el.insertBefore(pad.el, btn); pb.disabled = true; mem.prefs.pad = true; save(); }
    pb.onclick = openPad;
    tools.appendChild(hb); tools.appendChild(sb); if (!write) tools.appendChild(pb);
    var ticks = c.marks ? tickList(c.marks, write ? 'Tick the lines you wrote. Each one earns marks:' : 'Tick what your drawing has. Each tick is a mark in the exam:', function (n, of) { rr.suggest(n === of ? 2 : n * 2 >= of ? 1 : 0); }) : null;
    var rr = rateRow(key, { sid: sid, core: !!core, hinted: function () { return used; }, missed: function () { return ticks ? ticks.missed() : []; }, onRate: ctx.onRate, review: ctx.review });
    function show() {
      if (shown) return; shown = true; study.classList.add('hid'); study.innerHTML = ''; btn.remove(); tools.remove(); hintBox.classList.add('hid');
      if (order && !write) ans.insertBefore(h('div', 'hintbox', hintBox.innerHTML), ans.firstChild);
      if (pad) pad.reveal(); else if (write) ans.insertBefore(h('div', 'lines', md(c.lines)), ans.firstChild); else { var fb = figBox(c.fig); Array.prototype.forEach.call(fb.querySelectorAll('[data-s]'), function (g) { g.classList.remove('hid'); }); ans.insertBefore(fb, ans.firstChild); }
      ans.classList.remove('hid');
    }
    if (ticks) ans.appendChild(ticks);
    if (c.trap) ans.appendChild(h('div', 'trap', '<b>Common slip:</b> ' + inl(c.trap)));
    ans.appendChild(rr);
    btn.onclick = show; el.appendChild(tools); el.appendChild(hintBox); el.appendChild(study); el.appendChild(btn); el.appendChild(ans);
    if (mem.prefs.pad && !write && !ctx.nopad) setTimeout(openPad, 0);
    return { el: el, advance: function () { if (!shown) { show(); return true; } return false; }, all: show };
  };
  R.say = function (c, L, key, ctx) {
    ctx = ctx || {};
    var el = h('div'), chain = c.chain || [], kws = c.keywords || [], sid = sidOf(L, c), core = c.core, st = srGet(sid), used = false, open = false;
    el.appendChild(h('div', 'prompt', md(c.prompt)));
    if (core && core.exam) el.appendChild(examLine(core.exam));
    if (c.fig) el.appendChild(figBox(c.fig));
    var lm = lastMiss(st, chain, 'Last time you left out:'); if (lm) el.appendChild(lm);
    el.appendChild(h('p', 'paper', 'Type your answer like you would write it in the exam. Then check it.' + (c.max ? ' <b>The exam limit is ' + c.max + ' words.</b>' : '')));
    mem.typed = mem.typed || {};
    var box = h('textarea', 'typeit'), wc = h('div', 'wc'); box.rows = 5; box.placeholder = 'Your answer…'; box.value = ctx.review || !key ? '' : (mem.typed[key] || '');
    function words() { var n = (box.value.trim().match(/\S+/g) || []).length; wc.innerHTML = n + ' word' + (n === 1 ? '' : 's') + (c.max ? ' · limit ' + c.max : ''); wc.classList.toggle('over', !!c.max && n > c.max); }
    box.oninput = function () { if (key && !ctx.review) { mem.typed[key] = box.value; save(); } words(); };
    var row = h('div', 'steprow'), chk = h('button', 'b pri', 'Check my answer'), skip = h('button', 'b', 'Just show me the answer');
    var tools = h('div', 'steprow tools'), hintBox = h('div', 'hintbox hid'), game = h('div', 'ordg hid');
    var hk = h('button', 'b', 'Hint: key words'), ho = h('button', 'b', 'Hint: put the points in order');
    hintBox.innerHTML = '<div class="ml">Build your answer from these:</div><p class="kw">' + kws.map(function (w) { return '<span>' + inl(w) + '</span>'; }).join(' ') + '</p>';
    hk.onclick = function () { used = true; hintBox.classList.remove('hid'); hk.disabled = true; };
    ho.onclick = function () {
      used = true; ho.disabled = true; game.innerHTML = ''; game.classList.remove('hid');
      var ord = chain.map(function (s, i) { return i; }), want = 0, list = h('div', 'ordl');
      do { ord = shuffled(ord); } while (chain.length > 1 && ord.every(function (v, i) { return v === i; }));
      game.appendChild(h('div', 'ml', 'Tap the points in the right order:')); game.appendChild(list);
      ord.forEach(function (i) {
        var b = h('button', 'b ordi', '<i></i>' + inl(chain[i]));
        b.onclick = function () {
          if (i !== want) { b.classList.add('wrong'); setTimeout(function () { b.classList.remove('wrong'); }, 500); return; }
          b.classList.remove('wrong'); b.classList.add('right'); b.disabled = true; b.querySelector('i').textContent = (want + 1) + '.'; list.insertBefore(b, list.children[want] || null); want++;
          if (want === chain.length) { var hd = h('button', 'b pri', 'Hide the points. Now type it from memory'); hd.onclick = function () { game.classList.add('hid'); game.innerHTML = ''; ho.disabled = false; box.focus(); }; game.appendChild(hd); }
        };
        list.appendChild(b);
      });
    };
    if (kws.length) tools.appendChild(hk); if (chain.length > 1) tools.appendChild(ho);
    row.appendChild(chk); row.appendChild(skip);
    el.appendChild(box); el.appendChild(wc); el.appendChild(tools); el.appendChild(hintBox); el.appendChild(game); el.appendChild(row); words();
    var ans = h('div', 'ans hid'), score = h('div', 'kwscore');
    function norm(s) { return String(s).toLowerCase().replace(/\$[^$]*\$/g, ' ').replace(/[^a-z0-9 ]+/g, ' '); }
    function has(text, kw) {
      var k = norm(kw).replace(/\s+/g, ' ').trim(), ws = k.split(' ').filter(function (w) { return w.length > 2; }), pairs = k.match(/\b[a-z] [a-z]{3,}/g) || [];
      if (!ws.length) return text.indexOf(k) >= 0;
      if (!pairs.every(function (pr) { return text.replace(/\s+/g, ' ').indexOf(pr.slice(0, 6)) >= 0; })) return false;   // "p-type" must not match "n-type"
      return ws.every(function (w) { return text.indexOf(w.slice(0, Math.max(4, w.length - 2))) >= 0; });
    }
    var ticks = chain.length ? tickList(chain, 'Tick the points you made:', function (n, of) { rr.suggest(n === of ? 2 : n * 2 >= of ? 1 : 0); }) : null;
    var rr = rateRow(key, { sid: sid, core: !!core, hinted: function () { return used; }, missed: function () { return ticks ? ticks.missed() : []; }, onRate: ctx.onRate, review: ctx.review });
    function finish(checked) {
      if (open) return; open = true; ans.classList.remove('hid'); row.remove(); tools.remove(); hintBox.classList.add('hid'); game.classList.add('hid');
      if (checked !== false && kws.length && box.value.trim()) {
        var tx = ' ' + norm(box.value) + ' ', n = 0;
        var chips = kws.map(function (w) { var ok = has(tx, w); if (ok) n++; return '<span class="' + (ok ? 'hit' : 'miss') + '">' + (ok ? '&#10003; ' : '&#10007; ') + inl(w) + '</span>'; }).join(' ');
        score.innerHTML = '<b>Key words you used: ' + n + ' of ' + kws.length + '</b><div class="kw">' + chips + '</div>'; if (kwl) kwl.remove();
      }
    }
    chk.onclick = function () { finish(true); }; skip.onclick = function () { used = true; finish(false); };
    ans.appendChild(score);
    if (c.model) ans.appendChild(h('div', 'model', '<div class="ml">Write it like this in the exam:</div>' + md(c.model)));
    if (ticks) ans.appendChild(ticks);
    var kwl = kws.length ? h('p', 'kw', '<b>Words the marker looks for:</b> ' + kws.map(function (w) { return '<span>' + inl(w) + '</span>'; }).join(' ')) : null;
    if (kwl) ans.appendChild(kwl);
    ans.appendChild(rr); el.appendChild(ans);
    return { el: el, all: function () { finish(true); }, shown: function () { return open; } };
  };
  R.eq = function (c) {
    var el = h('div');
    el.appendChild(h('div', 'given ' + (c.given ? 'yes' : 'no'), c.given ? 'On the exam formula sheet' : 'Not on the formula sheet: learn it'));
    el.appendChild(h('div', 'bigeq', tex(c.tex, true)));
    if (c.terms) el.appendChild(h('table', 'terms', c.terms.map(function (t) { return '<tr><td>' + tex(t[0]) + '</td><td>' + inl(t[1]) + '</td></tr>'; }).join('')));
    if (c.use) el.appendChild(h('div', 'key', '<b>Use it when:</b> ' + inl(c.use)));
    if (c.fig) el.appendChild(figBox(c.fig));
    if (c.note) el.appendChild(h('div', 'intro', md(c.note)));
    return { el: el };
  };
  R.tut = function (c) {
    var el = h('div'), steps = c.steps || [], cur = 0;
    el.appendChild(h('div', 'qtext', md(c.q)));
    if (c.fig) el.appendChild(figBox(c.fig));
    el.appendChild(h('p', 'paper', 'Try it on paper first. Then open one step at a time.'));
    var list = h('div', 'sol'), btn = h('button', 'b pri'), ans = h('div', 'final hid', '<div class="ml">Answer</div>' + md(c.ans));
    steps.forEach(function (s, i) {
      var st = h('div', 'step hid'); st.appendChild(h('div', 'n', String(i + 1)));
      var body = h('div'); body.appendChild(h('h4', '', inl(s.h))); if (s.b) body.appendChild(h('div', '', md(s.b))); if (s.fig) body.appendChild(figBox(s.fig));
      st.appendChild(body); list.appendChild(st);
    });
    function paint() {
      Array.prototype.forEach.call(list.children, function (s, i) { s.classList.toggle('hid', i >= cur); });
      ans.classList.toggle('hid', cur <= steps.length); btn.textContent = cur < steps.length ? 'Show step ' + (cur + 1) + ' of ' + steps.length : 'Show the answer';
      btn.classList.toggle('hid', cur > steps.length); bk.disabled = cur === 0;
    }
    function next() { if (cur <= steps.length) { cur++; paint(); return true; } return false; }
    function retreat() { if (cur > 0) { cur--; paint(); return true; } return false; }
    var bk = h('button', 'b', '&larr; Step back'), row = h('div', 'steprow'); row.appendChild(bk); row.appendChild(btn);
    btn.onclick = next; bk.onclick = retreat; el.appendChild(list); el.appendChild(row); el.appendChild(ans); paint();
    return { el: el, advance: next, retreat: retreat, all: function () { cur = steps.length + 1; paint(); } };
  };
  R.quick = function (c) {
    var el = h('div'), open = false;
    el.appendChild(h('div', 'qtext qf-q', md(c.q)));
    var yn = (String(c.a).match(/^\s*(yes|no)\b/i) || [])[1], picked = null;
    var btn = h('button', 'b pri', 'Show answer'), ans = h('div', 'qf-a hid', '<div class="qf-ans">' + inl(c.a) + '</div>' + (c.why ? md(c.why) : ''));
    var ynRow = h('div', 'steprow ynrow'), verdict = h('div', 'qf-verdict');
    var opts = yn ? ['Yes', 'No'] : null, right = yn;
    if (!yn && c.options) { right = c.options[0]; opts = c.options.slice(); for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = opts[i]; opts[i] = opts[j]; opts[j] = x; } ynRow.className = 'mcrow'; }
    if (opts) {
      opts.forEach(function (w) {
        var b = h('button', 'b ' + (yn ? 'yn' : 'mc'), yn ? w : inl(w)); b.setAttribute('data-v', w);
        b.onclick = function () { if (open) return; picked = { w: w, b: b }; open = true; paint(); };
        ynRow.appendChild(b);
      });
      el.appendChild(ynRow);
    } else el.appendChild(btn);
    ans.insertBefore(verdict, ans.firstChild); el.appendChild(ans);
    function paint() {
      ans.classList.toggle('hid', !open); btn.classList.toggle('hid', open);
      Array.prototype.forEach.call(ynRow.children, function (b) { b.classList.remove('right', 'wrong'); b.disabled = open; });
      verdict.innerHTML = '';
      if (open && opts) {
        Array.prototype.forEach.call(ynRow.children, function (b) { if (b.getAttribute('data-v').toLowerCase() === right.toLowerCase()) b.classList.add('right'); });
        if (picked) { var ok = picked.w.toLowerCase() === right.toLowerCase(); if (!ok) picked.b.classList.add('wrong'); verdict.innerHTML = ok ? '<b class="vok">&#10003; Right.</b>' : '<b class="vno">&#10007; Not quite.</b>'; }
      }
      if (!open) picked = null;
    }
    btn.onclick = function () { open = true; paint(); };
    return { el: el, advance: function () { if (!open) { open = true; paint(); return true; } return false; },
      retreat: function () { if (open) { open = false; paint(); return true; } return false; }, all: function () { open = true; paint(); } };
  };
  R.wrap = function (c, L) {
    var el = h('div'), subs = [];
    el.appendChild(h('div', 'intro', md(c.intro || 'Exam questions on this lesson. Try each one on paper before you open a step.')));
    (c.items || []).forEach(function (q, i) {
      var box = h('div', 'wq'), r = (q.t === 'quick' ? R.quick : R.tut)(q);
      var wh = h('div', 'wqh', '<span><b>' + (i + 1) + ' of ' + c.items.length + '</b> · ' + esc(q.ref || '') + '</span>');
      if (q.bmk) wh.appendChild(qBm(q.bmk, q.ref, q.q, L && L.id));
      box.appendChild(wh);
      box.appendChild(r.el); el.appendChild(box); subs.push(r);
    });
    return { el: el,
      advance: function () { for (var i = 0; i < subs.length; i++) if (subs[i].advance && subs[i].advance()) return true; return false; },
      retreat: function () { for (var i = subs.length - 1; i >= 0; i--) if (subs[i].retreat && subs[i].retreat()) return true; return false; },
      all: function () { subs.forEach(function (s) { if (s.all) s.all(); }); } };
  };
  R.recap = function (c) {
    var el = h('div');
    if (c.fig) el.appendChild(figBox(c.fig));
    el.appendChild(h('ul', 'recap', (c.points || []).map(function (p) { return '<li>' + inl(p) + '</li>'; }).join('')));
    if (c.next) el.appendChild(h('div', 'key', '<b>Carry this forward:</b> ' + inl(c.next)));
    return { el: el };
  };
  R.text = function (c) {
    var el = h('div'); if (c.body) el.appendChild(h('div', 'intro', md(c.body))); if (c.fig) el.appendChild(figBox(c.fig)); if (c.after) el.appendChild(h('div', 'intro', md(c.after)));
    return { el: el };
  };
  function ruleChip(n) {
    var rule = SSD.rules[n - 1], b = h('button', 'chipr', 'Rule ' + n);
    b.title = rule ? rule.title : ''; b.onclick = function () { showRule(n); };
    return b;
  }
  function showRule(n) {
    var rule = SSD.rules[n - 1]; if (!rule) return;
    var ov = h('div', 'ov'), box = h('div', 'ovbox');
    box.appendChild(h('div', 'kick', 'Rule ' + n)); box.appendChild(h('h3', '', inl(rule.title)));
    box.appendChild(figBox(rule.fig)); box.appendChild(h('div', '', md(rule.body)));
    var x = h('button', 'b', 'Close'); x.onclick = function () { ov.remove(); }; box.appendChild(x);
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    ov.appendChild(box); document.body.appendChild(ov);
  }

  /* ---------- + Notes: copy a card into "Notes as we go" ---------- */
  var SUB = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋','=':'₌','(':'₍',')':'₎','a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','o':'ₒ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ','A':'ₐ','B':'ʙ','C':'ᴄ','D':'ᴅ','E':'ₑ','F':'ꜰ','G':'ɢ','T':'ₜ','f':'ғ',' ':' ' };
  var SUP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','−':'⁻','=':'⁼','(':'⁽',')':'⁾','n':'ⁿ','i':'ⁱ','x':'ˣ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','k':'ᵏ','l':'ˡ','m':'ᵐ','o':'ᵒ','p':'ᵖ','r':'ʳ','s':'ˢ','t':'ᵗ','u':'ᵘ','v':'ᵛ','w':'ʷ','y':'ʸ','z':'ᶻ','A':'ᴬ','B':'ᴮ','D':'ᴰ','E':'ᴱ','G':'ᴳ','H':'ᴴ','I':'ᴵ','J':'ᴶ','K':'ᴷ','L':'ᴸ','M':'ᴹ','N':'ᴺ','O':'ᴼ','P':'ᴾ','R':'ᴿ','T':'ᵀ','U':'ᵁ','V':'ⱽ','W':'ᵂ',' ':' ' };
  function scr(t, map, mark) { var o = ''; for (var i = 0; i < t.length; i++) { if (!map[t[i]]) return mark === '_' ? t : mark + (t.length > 1 ? '(' + t + ')' : t); o += map[t[i]]; } return o; }
  function texPlain(t) {
    var W = { approx:'≈', times:'×', cdot:'·', ll:'≪', gg:'≫', le:'≤', ge:'≥', leq:'≤', geq:'≥', ne:'≠', neq:'≠', pm:'±', mp:'∓', infty:'∞', propto:'∝', to:'→', rightarrow:'→', Rightarrow:'⇒', leftarrow:'←', partial:'∂', nabla:'∇', int:'∫', sum:'Σ', Delta:'Δ', delta:'δ', alpha:'α', beta:'β', gamma:'γ', epsilon:'ε', varepsilon:'ε', mu:'μ', tau:'τ', phi:'φ', varphi:'φ', psi:'ψ', rho:'ρ', sigma:'σ', theta:'θ', lambda:'λ', chi:'χ', omega:'ω', Omega:'Ω', pi:'π', eta:'η', kappa:'κ', xi:'ξ', ldots:'…', dots:'…', cdots:'⋯', quad:'  ', qquad:'    ', degree:'°', circ:'°', prime:'′', sim:'~', equiv:'≡', ln:'ln', log:'log', exp:'exp', sinh:'sinh', cosh:'cosh', tanh:'tanh', sin:'sin', cos:'cos', max:'max', min:'min' };
    t = t.replace(/\\begin\{[^}]*\}|\\end\{[^}]*\}/g, '').replace(/\\\\(\[[^\]]*\])?/g, '\n');
    for (var k = 0; k < 6; k++) {
      t = t.replace(/_\{([^{}]*)\}/g, function (m, a) { return scr(a, SUB, '_'); }).replace(/\^\{([^{}]*)\}/g, function (m, a) { return scr(a, SUP, '^'); });
      t = t.replace(/\\(?:d|t)?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, function (m, a, b) { return (/^[\w.]+$/.test(a) ? a : '(' + a + ')') + '/' + (/^[\w.]+$/.test(b) ? b : '(' + b + ')'); })
           .replace(/\\sqrt\s*\{([^{}]*)\}/g, '√($1)')
           .replace(/\\(?:text|mathrm|mathit|mathbf|operatorname|textrm|rm|bf|it|boldsymbol|bar|overline|hat|vec|tilde)\s*\{([^{}]*)\}/g, '$1')
           .replace(/\\(?:left|right|big|Big|bigg|Bigg)\s*([()\[\]|.]|\\\{|\\\})/g, function (m, b) { return b === '.' ? '' : b.replace('\\', ''); });
    }
    t = t.replace(/\\([A-Za-z]+)/g, function (m, w) { return W[w] != null ? W[w] : ''; }).replace(/\\[,;:! ]/g, ' ').replace(/\\\\/g, '\n').replace(/&/g, '');
    for (k = 0; k < 4; k++) t = t.replace(/_\{([^{}]*)\}/g, function (m, a) { return scr(a, SUB, '_'); }).replace(/\^\{([^{}]*)\}/g, function (m, a) { return scr(a, SUP, '^'); });
    t = t.replace(/_([A-Za-z0-9])/g, function (m, a) { return scr(a, SUB, '_'); }).replace(/\^([A-Za-z0-9+\-])/g, function (m, a) { return scr(a, SUP, '^'); });
    return t.replace(/[{}]/g, '').replace(/ *- */g, function (m) { return m.length > 1 ? ' − ' : '-'; }).replace(/[ \t]+/g, ' ').trim();
  }
  function cardToText(wrap, heading) {
    var c = wrap.cloneNode(true);
    c.querySelectorAll('.katex-display, .katex').forEach(function (k) {
      var a = k.querySelector('annotation'); if (!a) return;
      var disp = k.classList.contains('katex-display') || (k.parentNode && k.parentNode.classList && k.parentNode.classList.contains('katex-display'));
      var sp = document.createElement(disp ? 'div' : 'span'); sp.textContent = texPlain(a.textContent);
      (k.parentNode && k.parentNode.classList && k.parentNode.classList.contains('katex-display') ? k.parentNode : k).replaceWith(sp);
    });
    c.querySelectorAll('.chead, button, textarea, input, canvas, svg, .hid, .rate, .rr, .steprow, .kwscore, .wc, .tools, .hint, .srcl, .drow, .pad, .order, .game').forEach(function (e) { e.remove(); });
    var box = h('div', 'notesgrab'); box.style.cssText = 'position:absolute;left:-9999px;top:0;width:640px'; box.appendChild(c); document.body.appendChild(box);
    var txt = box.innerText.replace(/ /g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim(); box.remove();
    return heading + '\n' + txt;
  }
  function addToNotes(text) {
    var cur = (mem.notes || '').replace(/\s+$/, '');
    mem.notes = (cur ? cur + '\n\n———\n\n' : '') + text + '\n'; save();
    var ta = document.querySelector('#notes textarea'); if (ta) { ta.value = mem.notes; ta.scrollTop = ta.scrollHeight; }
  }
  SSD.addToNotes = addToNotes; SSD.texPlain = texPlain;
  function shortLabel(t) {
    var label = String(t || '').replace(/\s+/g, ' ');
    if (label.length > 130) { label = label.slice(0, 130).replace(/\s+\S*$/, ''); if ((label.match(/\$/g) || []).length % 2) label = label.slice(0, label.lastIndexOf('$')).trim(); label += '…'; }
    return label;
  }
  function qBm(key, ref, q, from) {         // bookmark one exam question (past paper, Imperial or quick-fire), wherever it shows up
    mem.bm = mem.bm || {};
    var bm = h('button', 'bmb', '');
    var paint = function () { var on = !!mem.bm[key]; bm.classList.toggle('on', on); bm.innerHTML = on ? '&#128278; Bookmarked' : '&#128278; Bookmark'; bm.title = on ? 'Remove bookmark' : 'Bookmark this question'; };
    bm.onclick = function () { if (mem.bm[key]) delete mem.bm[key]; else mem.bm[key] = { q: 1, ref: ref || '', label: shortLabel(q), from: from || '', at: Date.now() }; save(); paint(); paintNav(); };
    paint(); return bm;
  }
  function renderCard(c, L, key, ctx) {
    var wrap = h('section', 'card t-' + c.t + (c.core ? ' core' : '')), head = h('div', 'chead'), kick = c.kick || (c.t === 'draw' && c.lines ? 'Derive it' : KICK[c.t]) || '';
    head.appendChild(h('span', 'kick' + (c.ref ? ' ref' : ''), c.ref ? esc(c.ref) + (c.t !== 'tut' ? ' · ' + kick : '') : kick));
    if (c.core) head.appendChild(h('span', 'corechip', 'Exam deck'));
    (c.rules || []).forEach(function (n) { head.appendChild(ruleChip(n)); });
    wrap.appendChild(head);
    var title = c.title || (c.t === 'goals' ? L.title : '');
    if (title) wrap.appendChild(h('h2', '', inl(title)));
    var r = (R[c.t] || R.text)(c, L, key, ctx);
    wrap.appendChild(r.el);
    if (c.src) wrap.appendChild(h('p', 'srcl', esc(c.src)));
    if (L && key && key.indexOf('#') > 0) {           // bookmark this lesson card
      mem.bm = mem.bm || {};
      var bm = h('button', 'bmb', ''), label = String(c.title || c.ref || c.prompt || c.q || KICK[c.t] || '').replace(/\s+/g, ' '); if (label.length > 130) { label = label.slice(0, 130).replace(/\s+\S*$/, ''); if ((label.match(/\$/g) || []).length % 2) label = label.slice(0, label.lastIndexOf('$')).trim(); label += '…'; }
      var paintBm = function () { var on = !!mem.bm[key]; bm.classList.toggle('on', on); bm.innerHTML = on ? '&#128278; Bookmarked' : '&#128278; Bookmark'; bm.title = on ? 'Remove bookmark (B)' : 'Bookmark this card (B)'; };
      bm.onclick = function () { if (mem.bm[key]) delete mem.bm[key]; else mem.bm[key] = { l: L.id, i: +key.split('#')[1], kind: KICK[c.t] || '', label: label, at: Date.now() }; save(); paintBm(); paintNav(); };
      paintBm(); head.appendChild(bm); r.bm = bm;
    }
    if (L) {                                          // + Notes: copy this card into "Notes as we go"
      var nt = h('button', 'ntb', '&#9998; + Notes'); nt.title = 'Copy this card, with its answer, into Notes as we go';
      nt.onclick = function () {
        if (r.all) r.all();
        setTimeout(function () {
          var hd = '▶ ' + (L.id ? 'Lesson ' + L.id + ' · ' : '') + String(c.ref || c.title || KICK[c.t] || '').replace(/\$([^$]*)\$/g, function (m, x) { return texPlain(x); });
          addToNotes(cardToText(wrap, hd));
          nt.innerHTML = '&#10003; In Notes'; nt.classList.add('on');
          setTimeout(function () { nt.innerHTML = '&#9998; + Notes'; nt.classList.remove('on'); }, 2000);
        }, 60);
      };
      if (r.bm) head.insertBefore(nt, r.bm); else head.appendChild(nt);
    }
    r.wrap = wrap; return r;
  }
  /* ---------- views ---------- */
  var main, navEl, cur = null;
  function setTitle(t) { document.title = (t ? t + ' · ' : '') + 'SSD Lock-In'; }
  function cardsOf(L) { return [{ t: 'goals' }].concat(L.cards || []); }
  function focusOn() { return !mem.prefs.fullLessons; }
  function cutSig(c) { return c.t + '|' + String(c.title || c.prompt || c.q || '').replace(/\s+/g, ' ').slice(0, 40); }
  function isCut(L, k) { var c = SSD.cut && SSD.cut[L.id], card = k > 0 && L.cards[k - 1]; return !!(focusOn() && c && card && !card.core && c.indexOf(cutSig(card)) >= 0); }

  function viewLesson(id, at) {
    var L = SSD.lessons[id]; if (!L) return viewHome();
    var all0 = cardsOf(L), vis = []; all0.forEach(function (c, k) { if (!isCut(L, k)) vis.push(k); });
    var cards = all0, j = at != null ? at : (mem.pos[id] || 0), i = 0;
    j = Math.max(0, Math.min(cards.length - 1, j)); while (j < cards.length - 1 && vis.indexOf(j) < 0) j++; i = Math.max(0, vis.indexOf(j));
    var S = SSD.stages[String(id).split('.')[0]] || {};
    setTitle(id + ' ' + L.title);
    main.innerHTML = ''; main.className = 'c' + (S.id || 1);
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">Stage ' + esc(S.id) + ' · ' + esc(S.title || '') + '</span><span>' + esc(id) + ' ' + inl(L.title) + '</span>'));
    var prog = h('div', 'prog'), slot = h('div'), foot = h('div', 'pager'); page.appendChild(prog); page.appendChild(slot); page.appendChild(foot);
    var back = h('button', 'b', '&larr; Back'), fwd = h('button', 'b pri', 'Next &rarr;'), count = h('span', 'count');
    foot.appendChild(back); foot.appendChild(count); foot.appendChild(fwd);
    var all = h('button', 'linkb', 'Show everything on this card'); page.appendChild(all);
    vis.forEach(function (ck, k) { var c = cards[ck], d = h('button', 'seg t-' + c.t); d.title = (KICK[c.t] || '') + (c.title ? ': ' + c.title.replace(/\$/g, '') : ''); d.onclick = function () { go(k); }; prog.appendChild(d); });
    var nCut = cards.length - vis.length;
    if (SSD.cut && SSD.cut[id]) {
      var ft = h('p', 'focust', focusOn() ? '&#127919; <b>Exam focus is on.</b> ' + nCut + ' extra card' + (nCut === 1 ? '' : 's') + ' that never come up in the papers ' + (nCut === 1 ? 'is' : 'are') + ' hidden. <button class="linkb">Show all ' + cards.length + ' cards</button>' : 'Showing every card. <button class="linkb">Turn Exam focus back on</button>');
      ft.querySelector('button').onclick = function () { mem.prefs.fullLessons = focusOn(); save(); viewLesson(id, vis[i]); paintNav(); };
      page.appendChild(ft);
    }
    var live;
    function go(k) {
      i = k; var ci = vis[i]; mem.pos[id] = ci; if (i === vis.length - 1) mem.done[id] = true; save();
      slot.innerHTML = ''; live = renderCard(cards[ci], L, id + '#' + ci); slot.appendChild(live.wrap);
      if (cards[ci].core && (cards[ci].t === 'draw' || cards[ci].t === 'say') && !srGet(sidOf(L, cards[ci]))) { srEnrol(sidOf(L, cards[ci])); paintDue(); }
      Array.prototype.forEach.call(prog.children, function (d, k2) { d.classList.toggle('on', k2 === i); d.classList.toggle('past', k2 < i); d.classList.toggle('bmk', !!(mem.bm && mem.bm[id + '#' + vis[k2]])); });
      if (live.bm) live.bm.addEventListener('click', function () { prog.children[i].classList.toggle('bmk', !!mem.bm[id + '#' + ci]); });
      count.textContent = (i + 1) + ' / ' + vis.length; back.disabled = false;
      var last = i === vis.length - 1, nx = nextLesson(id);
      fwd.innerHTML = last ? (nx ? 'Next lesson: ' + esc(nx.id) + ' &rarr;' : 'Back to the plan') : 'Next &rarr;';
      history.replaceState(null, '', '#/l/' + id + '/' + ci); window.scrollTo(0, 0); paintNav();
    }
    function next() {
      if (live && live.advance && live.advance()) return;
      if (i < vis.length - 1) go(i + 1); else { var nx = nextLesson(id); location.hash = nx ? '#/l/' + nx.id + '/0' : '#/'; }
    }
    function prev() { if (live && live.retreat && live.retreat()) return; if (i > 0) go(i - 1); }
    back.onclick = prev;
    fwd.onclick = next;
    all.onclick = function () { if (live && live.all) live.all(); };
    cur = { next: next, back: prev };
    go(i);
  }
  function nextLesson(id) { var a = allLessons(), k = a.map(function (l) { return l.id; }).indexOf(id); return a[k + 1]; }

  function viewStage(sid) {
    var S = SSD.stages[sid]; if (!S) return viewHome();
    setTitle('Stage ' + sid); cur = null; main.innerHTML = ''; main.className = 'c' + sid;
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">Stage ' + esc(sid) + ' of 4</span><span>' + esc(S.sub || '') + '</span>'));
    page.appendChild(h('h1', '', inl(S.title)));
    if (S.blurb) page.appendChild(h('div', 'intro', md(S.blurb)));
    if (S.fig) page.appendChild(figBox(S.fig));
    if (!lessonsOf(sid).length) page.appendChild(h('div', 'key', md('**Being built right now.** This stage arrives later today. Start with Stages 1 and 2: they are what this stage is made from.')));
    var list = h('div', 'llist');
    lessonsOf(sid).forEach(function (L) {
      var a = h('a', 'lrow' + (mem.done[L.id] ? ' done' : ''), '<span class="num">' + esc(L.id) + '</span><span class="lt">' + inl(L.title) + '<small>' + esc(L.tut || '') + '</small></span><span class="tm">' + (L.time ? L.time + ' min' : '') + '</span><span class="tick tk' + (mem.done[L.id] ? '' : ' off') + '" data-tk="' + esc(L.id) + '" title="' + (mem.done[L.id] ? 'Untick' : 'Tick as done') + '">&#10003;</span>');
      a.href = '#/l/' + L.id; list.appendChild(a);
    });
    page.appendChild(list);
  }

  function viewHome() {
    setTitle(''); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    var db = dueBanner(); if (db) page.appendChild(db);
    if (SSD.home) SSD.home(page, { h: h, md: md, inl: inl, figBox: figBox, mem: mem, lessonsOf: lessonsOf, allLessons: allLessons });
  }
  function viewRules() {
    setTitle('The rules'); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">The pattern</span><span>Every band diagram in this module</span>'));
    page.appendChild(h('h1', '', 'The ' + SSD.rules.length + ' rules'));
    if (SSD.rulesIntro) page.appendChild(h('div', 'intro', md(SSD.rulesIntro)));
    SSD.rules.forEach(function (rule, k) {
      var s = h('section', 'rule'); s.appendChild(h('div', 'kick', 'Rule ' + (k + 1))); s.appendChild(h('h2', '', inl(rule.title)));
      s.appendChild(figBox(rule.fig)); s.appendChild(h('div', '', md(rule.body))); page.appendChild(s);
    });
    if (SSD.rulesAfter) SSD.rulesAfter(page, { h: h, md: md, figBox: figBox });
  }
  function viewFormula() {
    setTitle('Formula sheet'); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    if (SSD.formula) SSD.formula(page, { h: h, md: md, inl: inl, tex: tex });
  }
  function viewTut() {
    setTitle('Tutorial questions'); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">Tutorial questions</span><span>Every question, and the lesson it lives in</span>'));
    page.appendChild(h('h1', '', 'Tutorial questions'));
    page.appendChild(h('div', 'intro', md('Every tutorial question is inside a lesson, right after the idea it needs.\n\nUse this page on Day 5: do each one again on paper, then open it to check.')));
    var by = {};
    allLessons().forEach(function (L) {
      cardsOf(L).forEach(function (c, k) {
        var m = c.ref && /Tutorial\s*(\d)\s*·\s*Q\s*(\d+)\s*(.*)$/.exec(c.ref); if (!m) return;
        (by[m[1]] = by[m[1]] || []).push({ q: +m[2], part: m[3] || '', L: L, k: k, c: c });
      });
    });
    Object.keys(by).sort().forEach(function (t) {
      page.appendChild(h('h3', '', 'Tutorial ' + t));
      var list = h('div', 'llist');
      by[t].sort(function (a, b) { return a.q - b.q || a.k - b.k; }).forEach(function (r) {
        var txt = String(r.c.q || r.c.prompt || '').replace(/\$\$?/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ');
        var a = h('a', 'lrow', '<span class="num">Q' + r.q + '</span><span class="lt">' + esc(txt.length > 110 ? txt.slice(0, 108) + '...' : txt) + '<small>' + esc(KICK[r.c.t] || '') + (r.part ? ' ' + esc(r.part) : '') + '</small></span><span class="tm">Lesson ' + esc(r.L.id) + '</span><span></span>');
        a.href = '#/l/' + r.L.id + '/' + r.k; list.appendChild(a);
      });
      page.appendChild(list);
    });
  }
  function viewBookmarks() {               // the bookmarked cards themselves, ready to study on this page
    setTitle('Bookmarks'); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">Bookmarks</span><span>Cards you saved to come back to</span>'));
    page.appendChild(h('h1', '', 'Bookmarks'));
    var every = Object.keys(mem.bm || {}).map(function (k) { var b = mem.bm[k]; b.key = k; return b; });
    var all = every.filter(function (b) { return !b.q; }), qs = every.filter(function (b) { return b.q; });
    if (!every.length) { page.appendChild(h('div', 'intro', md('Nothing saved yet. Press **🔖 Bookmark** on any lesson card or exam question (or the **B** key) to save it here.'))); return; }
    all.sort(function (a, b) { return parseFloat(a.l) - parseFloat(b.l) || String(a.l).length - String(b.l).length || a.i - b.i; });
    page.appendChild(h('div', 'intro', md('Every card you saved, in full. Study them right here: **Next step** opens each one bit by bit.\n\nPress **🔖 Bookmarked** on a card to remove it.')));
    var last = null, lives = [];
    all.forEach(function (b) {
      var L = SSD.lessons[b.l], c = L && cardsOf(L)[b.i]; if (!c) return;
      var S = String(b.l).split('.')[0];
      if (b.l !== last) { page.appendChild(h('h2', 'bmh c' + S, esc(b.l) + ' ' + inl(L.title))); last = b.l; }
      var box = h('div', 'bmcard c' + S), live = renderCard(c, L, b.key);
      var go = h('a', 'plesson', 'Lesson ' + esc(b.l) + ', card ' + (b.i + 1) + ' &rarr;'); go.href = '#/l/' + b.l + '/' + b.i; live.wrap.querySelector('.chead').appendChild(go);
      if (live.bm) live.bm.addEventListener('click', function () { box.classList.toggle('gone', !mem.bm[b.key]); paintNav(); });
      box.appendChild(live.wrap);
      if (live.advance) {
        var row = h('div', 'steprow'), nx = h('button', 'b pri', 'Next step &rarr;'), al = h('button', 'b', 'Show everything');
        nx.onclick = function () { if (!live.advance()) { nx.disabled = true; nx.textContent = 'All shown'; } };
        al.onclick = function () { if (live.all) live.all(); nx.disabled = true; nx.textContent = 'All shown'; };
        row.appendChild(nx); if (live.all) row.appendChild(al); box.appendChild(row);
      }
      page.appendChild(box); lives.push(live);
    });
    if (qs.length) {                       // single exam questions saved from wrap-ups and the Exam problems pages
      qs.sort(function (a, b) { return a.at - b.at; });
      page.appendChild(h('h2', 'bmh c1', 'Exam questions'));
      qs.forEach(function (b) {
        var kind = b.key.slice(0, 1), id = b.key.slice(2), box = h('div', 'bmcard c1'), w;
        if (kind === 'p') { var it = findPast(id); if (!it) return; w = pCard(it, '', null); }
        else {
          var c; try { c = embedCard(kind === 'x' ? { imp: id } : { quick: id }); } catch (e) { return; }
          var live = renderCard(c, null, b.key); w = live.wrap; var hd = w.querySelector('.chead');
          if (b.from) { var a = h('a', 'plesson', 'Lesson ' + esc(b.from) + ' &rarr;'); a.href = '#/l/' + b.from; hd.appendChild(a); }
          hd.appendChild(qBm(b.key, b.ref, c.q, b.from));
        }
        var btn = w.querySelector('.chead .bmb'); if (btn) btn.addEventListener('click', function () { box.classList.toggle('gone', !mem.bm[b.key]); });
        box.appendChild(w); page.appendChild(box);
      });
    }
  }
  function viewQuick(sid) {
    setTitle('Quick-fire'); cur = null; main.innerHTML = ''; main.className = 'c' + (sid || 1);
    var page = h('div', 'page'); main.appendChild(page);
    var stages = []; Object.keys(SSD.quicks).forEach(function (k) { var s = SSD.quicks[k].stage; if (stages.indexOf(s) < 0) stages.push(s); }); stages.sort();
    if (stages.indexOf(sid) < 0) sid = stages[0];
    page.appendChild(h('div', 'head', '<span class="sc">Quick-fire</span><span>Short past-paper and Imperial questions, shuffled</span>'));
    page.appendChild(h('h1', '', 'Quick-fire'));
    page.appendChild(h('div', 'intro', md('One short question at a time. Answer it **out loud or in your head**, then reveal.\n\nSpace or → reveals, then moves on. ← goes back.')));
    var opts = h('div', 'dopts');
    stages.forEach(function (s) { var b = h('a', 'b' + (s === sid ? ' on' : ''), 'Stage ' + s); b.href = '#/qf/' + s; opts.appendChild(b); });
    page.appendChild(opts);
    var deck = Object.keys(SSD.quicks).map(function (k) { return SSD.quicks[k]; }).filter(function (q) { return q.stage === sid; });
    for (var i = deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp; }
    var slot = h('div'), foot = h('div', 'pager'), back = h('button', 'b', '&larr; Back'), cnt = h('span', 'count'), fwd = h('button', 'b pri', 'Reveal');
    foot.appendChild(back); foot.appendChild(cnt); foot.appendChild(fwd); page.appendChild(slot); page.appendChild(foot);
    var k = 0, live;
    function show(n, open) {
      k = n; var q = deck[k]; slot.innerHTML = '';
      var c = renderCard({ t: 'quick', ref: q.ref + ' · Lesson ' + q.lesson, q: q.q, a: q.a, why: q.why, options: q.options }, null, 'qf:' + q.id); live = c;
      var a = h('a', 'plesson', 'Stuck? Lesson ' + esc(q.lesson)); a.href = '#/l/' + q.lesson; c.wrap.querySelector('.chead').appendChild(a);
      slot.appendChild(c.wrap); if (open) c.all(); paint();
    }
    function paint() { cnt.textContent = (k + 1) + ' / ' + deck.length; back.disabled = k === 0 && !live.wrap.querySelector('.qf-a:not(.hid)'); fwd.textContent = live.wrap.querySelector('.qf-a.hid') ? 'Reveal' : (k < deck.length - 1 ? 'Next →' : 'Shuffle again'); }
    function next() { if (live.advance()) { paint(); return; } if (k < deck.length - 1) show(k + 1); else viewQuick(sid); }
    function prev() { if (live.retreat()) { paint(); return; } if (k > 0) show(k - 1, true); }
    fwd.onclick = next; back.onclick = prev; cur = { next: next, back: prev };
    if (deck.length) show(0); else slot.appendChild(h('p', '', 'No questions yet for this stage.'));
  }
  function viewDrill() {
    setTitle('Drill'); main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">Drill</span><span>Mixed recall from every stage you pick</span>'));
    page.appendChild(h('h1', '', 'Drill'));
    page.appendChild(h('div', 'intro', md('Random cards from the stages you tick. This is the part that makes it stick.\n\nDo 10 minutes at the start of every study session, before anything new.')));
    var opts = h('div', 'dopts'), pick = { st: {}, redo: false, types: { draw: true, say: true, check: true, tut: false } };
    stageIds().forEach(function (s) {
      pick.st[s] = lessonsOf(s).some(function (L) { return mem.done[L.id]; }) || s === '1';
      var b = h('button', 'b' + (pick.st[s] ? ' on' : ''), 'Stage ' + s); b.onclick = function () { pick.st[s] = !pick.st[s]; b.classList.toggle('on', pick.st[s]); }; opts.appendChild(b);
    });
    [['draw', 'Draw'], ['say', 'Type it'], ['check', 'Quick checks'], ['tut', 'Tutorial questions']].forEach(function (t) {
      var b = h('button', 'b' + (pick.types[t[0]] ? ' on' : ''), t[1]); b.onclick = function () { pick.types[t[0]] = !pick.types[t[0]]; b.classList.toggle('on', pick.types[t[0]]); }; opts.appendChild(b);
    });
    var rb = h('button', 'b', 'Only my "redo later" cards'); rb.onclick = function () { pick.redo = !pick.redo; rb.classList.toggle('on', pick.redo); }; opts.appendChild(rb);
    page.appendChild(opts);
    var slot = h('div'), go = h('button', 'b pri', 'Give me a card'), info = h('p', 'srcl'); page.appendChild(go); page.appendChild(info); page.appendChild(slot);
    var live, seen = {};
    function deal() {
      var pool = [];
      allLessons().forEach(function (L) {
        if (!pick.st[String(L.id).split('.')[0]]) return;
        cardsOf(L).forEach(function (c, k) { var key = L.id + '#' + k; if (isCut(L, k)) return; if (pick.types[c.t] && (!pick.redo || mem.marks[key] === 'redo')) pool.push({ c: c, L: L, key: key }); });
      });
      var fresh = pool.filter(function (p) { return !seen[p.key]; }); if (!fresh.length) { seen = {}; fresh = pool; }
      slot.innerHTML = '';
      if (!fresh.length) { info.textContent = 'No cards match. Tick more stages or card types.'; live = null; return; }
      var p = fresh[Math.floor(Math.random() * fresh.length)]; seen[p.key] = 1;
      info.innerHTML = 'From lesson <a href="#/l/' + p.L.id + '">' + esc(p.L.id) + ' ' + inl(p.L.title) + '</a>. ' + fresh.length + ' cards left in this round.';
      live = renderCard(p.c, p.L, p.key); slot.appendChild(live.wrap); go.textContent = 'Next card';
    }
    go.onclick = deal;
    cur = { next: function () { if (live && live.advance && live.advance()) return; deal(); }, back: function () { if (live && live.retreat) live.retreat(); } };
  }

  /* ---------- Review: the spaced-repetition page ----------
     #/review            the deck and what is due
     #/review/go         every due card (#/review/go/draw or /say for one kind)
     #/review/all        every card in the deck once, weakest first (the day before the exam)
     #/review/card/<sid> one card */
  function srStatus(x) { var s = srGet(x.sid); return !s ? 'new' : s.due <= Date.now() ? 'due' : s.b >= 3 ? 'solid' : 'learn'; }
  function viewReview(mode, arg) {
    setTitle('Review'); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    if (mode === 'go' || mode === 'all' || mode === 'card') return reviewSession(page, mode, arg);
    if (mode === 'sheet') return reviewSheet(page);
    var core = deckCards().filter(function (x) { return x.c.core; }), mine = inDeck().filter(function (x) { return !x.c.core; }), all = core.concat(mine);
    var due = dueCards(), n = { new: 0, due: 0, learn: 0, solid: 0 }; all.forEach(function (x) { n[srStatus(x)]++; });
    page.appendChild(h('div', 'head', '<span class="sc">Review</span><span>The diagrams and written answers the exam asks for</span>'));
    page.appendChild(h('h1', '', 'Review'));
    page.appendChild(h('div', 'intro', md('Every **diagram** and **written answer** that the 2014 to 2018 papers asked for is a card here.\n\nA card comes back just before you would forget it: **10 minutes** after a miss, then the **next day**, then **2 days** later, then **4**.\n\nDo the due cards at the **start of every session**, before anything new.')));
    page.appendChild(h('div', 'rtiles', [['due', 'Due now', n.due], ['learn', 'Learning', n.learn], ['solid', 'Solid', n.solid], ['new', 'Not started', n.new]].map(function (t) { return '<div class="rt ' + t[0] + '"><b>' + t[2] + '</b><span>' + t[1] + '</span></div>'; }).join('')));
    var row = h('div', 'steprow');
    if (due.length) {
      var go = h('a', 'b pri', 'Start: ' + due.length + ' card' + (due.length > 1 ? 's' : '') + ', about ' + estMin(due) + ' min'); go.href = '#/review/go'; row.appendChild(go);
      [['draw', 'Diagrams only'], ['say', 'Written answers only']].forEach(function (k) { var d = dueCards(k[0]); if (d.length && d.length < due.length) { var a = h('a', 'b', k[1] + ' (' + d.length + ')'); a.href = '#/review/go/' + k[0]; row.appendChild(a); } });
    } else row.appendChild(h('span', 'rl', inDeck().length ? 'Nothing is due right now. Carry on with the lessons.' : 'Nothing here yet. Cards join the deck as you reach them in the lessons.'));
    if (inDeck().length) { var ev = h('a', 'b', 'Everything once (' + inDeck().length + ')'); ev.href = '#/review/all'; ev.title = 'Every card you have started, weakest first. For the day before the exam.'; row.appendChild(ev); }
    page.appendChild(row);
    page.appendChild(h('h3', '', 'The exam deck'));
    page.appendChild(h('p', 'srcl', core.filter(function (x) { return x.c.t === 'draw'; }).length + ' diagrams and ' + core.filter(function (x) { return x.c.t === 'say'; }).length + ' written answers. A card starts when you reach it in its lesson. "Missed it" or "Nearly" on any other lesson card adds that card too.'));
    var LAB = { new: 'not started', due: 'due now', learn: '', solid: '' };
    function rowOf(x) {
      var s = srGet(x.sid), stt = srStatus(x), nm = (x.c.core && x.c.core.name) || String(x.c.prompt || '').replace(/\*\*/g, '').replace(/\s+/g, ' ');
      if (!(x.c.core && x.c.core.name) && nm.length > 96) { nm = nm.slice(0, 96).replace(/\s+\S*$/, ''); if ((nm.match(/\$/g) || []).length % 2) nm = nm.slice(0, nm.lastIndexOf('$')).trim(); nm += '…'; }
      var a = h('a', 'lrow drow ' + stt, '<span class="num">' + (x.c.t === 'draw' ? (x.c.lines ? '&#8721;' : '&#9998;&#xFE0E;') : '&#9000;&#xFE0E;') + '</span><span class="lt">' + inl(nm) + '<small>' + (x.c.core && x.c.core.exam ? esc(x.c.core.exam.join(' · ')) + ' · ' : '') + 'Lesson ' + esc(x.L.id) + '</small></span><span class="tm">' + (stt === 'new' || stt === 'due' ? LAB[stt] : 'back ' + whenText(s.due)) + '</span><span class="dot"></span>');
      a.href = '#/review/card/' + x.sid; return a;
    }
    stageIds().forEach(function (sid) {
      var cs = core.filter(function (x) { return String(x.L.id).split('.')[0] === sid; }); if (!cs.length) return;
      var d = h('details', 'dstage c' + sid); d.open = cs.some(function (x) { return srGet(x.sid); }) || sid === '1';
      d.appendChild(h('summary', '', '<b>Stage ' + sid + ' · ' + esc(SSD.stages[sid].title) + '</b><em>' + cs.filter(function (x) { return srGet(x.sid); }).length + ' of ' + cs.length + ' started</em>'));
      var list = h('div', 'llist'); cs.forEach(function (x) { list.appendChild(rowOf(x)); }); d.appendChild(list); page.appendChild(d);
    });
    if (mine.length) { page.appendChild(h('h3', '', 'Cards you added')); var l2 = h('div', 'llist'); mine.forEach(function (x) { l2.appendChild(rowOf(x)); }); page.appendChild(l2); }
    var sh = h('p'), sa = h('a', 'b', 'All the diagrams and answers on one page'); sa.href = '#/review/sheet'; sh.appendChild(sa); page.appendChild(sh);
    page.appendChild(h('p', 'srcl', '&#9998;&#xFE0E; diagram &nbsp; &#9000;&#xFE0E; written answer &nbsp; &#8721; derivation on paper'));
  }
  function reviewSheet(page) {            // the whole exam deck on one page, answers showing: for a last look and for printing
    page.appendChild(h('div', 'head', '<span class="sc">Review</span><span>The whole exam deck on one page</span>'));
    page.appendChild(h('h1', '', 'Every diagram and answer'));
    page.appendChild(h('div', 'intro', md('The answers are **showing**. Use this page for a last look, or print it.\n\nIt does not replace the cards: you only learn a diagram by drawing it from memory.')));
    var back = h('a', 'b', '&larr; The deck'); back.href = '#/review'; page.appendChild(back);
    stageIds().forEach(function (sid) {
      var cs = deckCards().filter(function (x) { return x.c.core && String(x.L.id).split('.')[0] === sid; }); if (!cs.length) return;
      var sec = h('div', 'c' + sid); sec.appendChild(h('h2', 'shh', 'Stage ' + sid + ' · ' + esc(SSD.stages[sid].title)));
      cs.forEach(function (x) {
        var c = x.c, e = c.core, box = h('section', 'shc');
        box.appendChild(h('h3', '', inl(e.name || c.prompt)));
        box.appendChild(h('p', 'srcl', esc((e.exam || []).join(' · ')) + ' · <a href="#/review/card/' + x.sid + '">practise this card</a> · <a href="#/l/' + x.L.id + '">Lesson ' + esc(x.L.id) + '</a>'));
        box.appendChild(h('div', 'shq', md(e.q || c.prompt)));
        if (c.t === 'draw') {
          if (c.lines) box.appendChild(h('div', 'lines', md(c.lines)));
          else { var fb = figBox(c.fig); Array.prototype.forEach.call(fb.querySelectorAll('[data-s]'), function (g) { g.classList.remove('hid'); }); box.appendChild(fb); }
          var ord = c.order || e.order; if (ord && !c.lines) box.appendChild(h('div', 'hintbox', '<div class="ml">Draw it in this order:</div><ol>' + ord.map(function (t) { return '<li>' + inl(t) + '</li>'; }).join('') + '</ol>'));
          if (c.marks) box.appendChild(h('div', 'shm', '<div class="ml">What earns the marks:</div><ul>' + c.marks.map(function (t) { return '<li>' + inl(t) + '</li>'; }).join('') + '</ul>'));
        } else {
          if (c.model) box.appendChild(h('div', 'model', '<div class="ml">Write it like this in the exam:</div>' + md(c.model)));
          if (c.keywords) box.appendChild(h('p', 'kw', '<b>Words the marker looks for:</b> ' + c.keywords.map(function (w) { return '<span>' + inl(w) + '</span>'; }).join(' ')));
        }
        sec.appendChild(box);
      });
      page.appendChild(sec);
    });
  }
  function reviewSession(page, mode, arg) {
    var queue = mode === 'card' ? deckCards().filter(function (x) { return x.sid === arg; })
      : mode === 'all' ? inDeck().sort(function (a, b) { var A = srGet(a.sid), B = srGet(b.sid); return A.b - B.b || (A.last || 0) - (B.last || 0); }) : dueCards(arg === 'draw' || arg === 'say' ? arg : null);
    var total = queue.length, k = 0, again = [], round = 1, live = null, rated = false, seen = 0, got = 0;
    page.appendChild(h('div', 'head', '<span class="sc">Review</span><span>' + (mode === 'all' ? 'Everything once, weakest first' : mode === 'card' ? 'One card' : 'Due cards') + '</span>'));
    var info = h('div', 'rinfo'), slot = h('div'), foot = h('div', 'pager'), stop = h('a', 'b', mode === 'card' ? '&larr; The deck' : 'Stop'), cnt = h('span', 'count'), fwd = h('button', 'b pri', 'Next card &rarr;');
    stop.href = '#/review'; foot.appendChild(stop); foot.appendChild(cnt); foot.appendChild(fwd); page.appendChild(info); page.appendChild(slot); page.appendChild(foot);
    if (!total) { slot.appendChild(h('div', 'key', md(mode === 'card' ? 'That card is not in the deck.' : '**Nothing is due.** Carry on with the lessons.'))); fwd.remove(); return; }
    function show() {
      if (k >= queue.length) { if (again.length) { queue = again; again = []; k = 0; round++; } else return finish(); }
      var x = queue[k], s = srGet(x.sid); rated = false; slot.innerHTML = ''; fwd.disabled = true;
      var card = x.c.core && x.c.core.q ? Object.assign({}, x.c, { prompt: x.c.core.q }) : x.c;
      live = renderCard(card, x.L, null, { review: true, onRate: function (g) { if (!rated) { seen++; if (g === 2) got++; } rated = true; fwd.disabled = false; if (g === 0 && mode !== 'card' && again.indexOf(x) < 0) again.push(x); fwd.innerHTML = k < queue.length - 1 || again.length ? 'Next card &rarr;' : 'Finish'; } });
      var a = h('a', 'plesson', 'Lesson ' + esc(x.L.id) + ' &rarr;'); a.href = '#/l/' + x.L.id; live.wrap.querySelector('.chead').appendChild(a);
      slot.appendChild(live.wrap);
      info.innerHTML = (round > 1 ? '<b>Second try.</b> The ones you missed, again. ' : '') + (s && s.n ? 'You have done this card ' + s.n + ' time' + (s.n > 1 ? 's' : '') + '.' : 'First time in review.') + (s && s.b === 0 && s.n ? ' You missed it last time: <b>Study it first</b> if it has gone.' : '');
      cnt.textContent = (k + 1) + ' / ' + queue.length + (again.length ? ' (+' + again.length + ' to retry)' : ''); window.scrollTo(0, 0);
    }
    function finish() {
      slot.innerHTML = ''; info.innerHTML = ''; foot.remove(); cur = null; paintDue();
      var later = inDeck().filter(function (x) { return srGet(x.sid).due > Date.now(); }).sort(function (a, b) { return srGet(a.sid).due - srGet(b.sid).due; });
      slot.appendChild(h('h1', '', 'Done for now'));
      slot.appendChild(h('div', 'key', md('**' + seen + ' card' + (seen === 1 ? '' : 's') + ' reviewed.** ' + got + ' straight from memory.' + (later.length ? '\n\nNext card is back **' + whenText(srGet(later[0].sid).due) + '**.' : ''))));
      var r = h('div', 'steprow'), b1 = h('a', 'b pri', 'Back to the plan'), b2 = h('a', 'b', 'See the deck'); b1.href = '#/'; b2.href = '#/review'; r.appendChild(b1); r.appendChild(b2); slot.appendChild(r);
    }
    function next() { if (!rated) { var rb = slot.querySelector('.ratebox'); if (rb && rb.offsetParent) { rb.classList.add('nudge'); setTimeout(function () { rb.classList.remove('nudge'); }, 700); } return; } k++; show(); }
    fwd.onclick = next;
    cur = { next: function () { if (live && live.advance && live.advance()) return; next(); }, back: function () { } };
    show();
  }

  /* ---------- exam problems: past-paper questions sorted by stage and by question type ---------- */
  var YEARS = ['2018', '2017', '2016', '2015', '2014'];
  function psetIds() { return Object.keys(SSD.psets).sort(); }
  function pItems(S) { var a = []; S.types.forEach(function (t) { t.items.forEach(function (it) { a.push(it); }); }); return a; }
  function allItems() { var a = []; psetIds().forEach(function (k) { pItems(SSD.psets[k]).forEach(function (it) { a.push({ it: it, S: SSD.psets[k] }); }); }); return a; }
  function pDone(items) { return items.filter(function (it) { return mem.marks['p:' + it.id] === 'ok'; }).length; }
  function yearsOf(t) { var y = {}; t.items.forEach(function (it) { it.refs.forEach(function (r) { if (/^\d{4}/.test(r)) y[r.slice(0, 4)] = 1; }); }); return Object.keys(y).sort().reverse(); }
  function pCard(it, role, onRate) {
    var r = renderCard({ t: 'tut', ref: it.refs.join('  ·  ') + (it.marks ? '  ·  ' + it.marks + ' marks' : ''), q: it.q, fig: it.fig, steps: it.steps, ans: it.ans }, null, 'p:' + it.id), w = r.wrap;
    w.classList.add('pcard'); w.id = 'q-' + it.id;
    var head = w.querySelector('.chead');
    if (role) head.insertBefore(h('span', 'prole' + (role === 'Worked' ? ' w' : role === 'Extra' ? ' x' : ''), role), head.firstChild);
    if (it.lesson) { var a = h('a', 'plesson', 'Stuck? Lesson ' + esc(it.lesson)); a.href = '#/l/' + it.lesson; head.appendChild(a); }
    head.appendChild(qBm('p:' + it.id, (it.x ? 'Extra practice · ' : 'Past paper · ') + it.refs.join(' · '), it.q, it.lesson));
    if (it.trap) w.appendChild(h('div', 'ptrap' + (it.x ? ' x' : ''), '<b>' + (it.x ? 'Watch out' : 'The marker said') + '</b>' + md(it.trap)));   // an extra's tip stays hidden until its answer is open (css)
    var dk = deckFor(it);
    if (dk.length) w.appendChild(h('p', 'pdeck', '<b>In your Review deck:</b> ' + dk.map(function (x) { return '<a href="#/review/card/' + x.sid + '">' + inl(x.c.core.name) + '</a>'; }).join(' · ')));
    var rr = rateRow('p:' + it.id); Array.prototype.forEach.call(rr.querySelectorAll('button'), function (b) { b.addEventListener('click', function () { w.classList.toggle('isok', mem.marks['p:' + it.id] === 'ok'); w.classList.remove('isno'); paintNav(); if (onRate) onRate(); }); });
    w.classList.toggle('isok', mem.marks['p:' + it.id] === 'ok'); w.classList.toggle('isno', mem.marks['p:' + it.id] === 'no'); w.appendChild(rr);
    return w;
  }
  function stars(n) { return n >= 4 ? '&#9733;&#9733;&#9733;' : n === 3 ? '&#9733;&#9733;' : n === 2 ? '&#9733;' : 'rare'; }
  function shortName(t) { if (t.nav) return t.nav; var m = t.name.match(/^(.*?\?)\s|^(.*?):\s/); return m ? (m[1] || m[2]) : t.name; }
  function typeList() { var a = []; psetIds().forEach(function (k) { SSD.psets[k].types.forEach(function (t, i) { a.push({ k: k, t: t, n: k + '.' + (i + 1) }); }); }); return a; }
  var bootT = Date.now();
  function pJump(sel) { if (!sel) return; var go = function () { var el = document.querySelector(sel); if (el) el.scrollIntoView(); }; setTimeout(go, 0); if (Date.now() - bootT < 1500) setTimeout(go, 450); }
  // routes:  #/p  ·  #/p/<stage>  ·  #/p/<stage>/<type>  ·  #/p/<stage>/<type>/<question>  ·  #/p/<year>  ·  #/p/<year>/q2
  function viewProblems(id, sub, qid) {
    var S = SSD.psets[id], isYear = YEARS.indexOf(id) >= 0, key = id + '/' + (S ? sub : ''), old = main.querySelector('.page[data-p]');
    var target = S ? (qid ? '#q-' + qid : '') : (sub ? '#pq-' + sub.replace(/\D/g, '') : '');
    if (old && old.getAttribute('data-p') === key && ((S && sub) || isYear)) { pJump(target); return; }   // same page: keep the opened steps, only scroll
    cur = null; main.innerHTML = ''; var page = h('div', 'page'); page.setAttribute('data-p', key); main.appendChild(page);
    if (S && sub) {                                    // one question type: worked first, then your turn
      var ti = -1; S.types.forEach(function (x, i) { if (x.id === sub) ti = i; });
      if (ti < 0) { location.hash = '#/p/' + id; return; }
      var t = S.types[ti], ys = yearsOf(t), num = id + '.' + (ti + 1), cnt = h('span', '', '');
      setTitle(num + ' ' + shortName(t).replace(/\$/g, '')); main.className = 'c' + id;
      var upd = function () { cnt.textContent = pDone(t.items) + ' of ' + t.items.length + ' done'; paintNav(); };
      var hd = h('div', 'head', '<span class="sc"><a href="#/p/' + id + '">Exam problems · Stage ' + esc(id) + '</a></span>'); hd.appendChild(cnt); page.appendChild(hd);
      page.appendChild(h('h1', '', '<span class="num">' + num + '</span> ' + inl(t.name)));
      page.appendChild(h('p', 'pfreq', '<b>' + stars(ys.length) + '</b> In ' + ys.length + ' of 5 past papers (' + ys.join(', ') + ')'));
      page.appendChild(h('div', 'key', '<b>Spot it.</b> ' + inl(t.spot)));
      var d = h('details', 'ppat', '<summary>The pattern: the steps that never change</summary>'); d.open = true; d.appendChild(h('ol', '', t.steps.map(function (x) { return '<li>' + inl(x) + '</li>'; }).join(''))); page.appendChild(d);
      t.items.forEach(function (it, i) {
        if (it.x && !(i && t.items[i - 1].x)) page.appendChild(h('div', 'pxh', '<h2>Extra practice</h2>' + md('New questions in the style of the exam. They are **not** from a past paper.\n\nSame pattern, asked a different way. Do them on paper, alone.')));
        page.appendChild(pCard(it, it.x ? 'Extra' : t.items.length > 1 && i === 0 ? 'Worked' : 'Your turn', upd));
      });
      var all = typeList(), at = -1; all.forEach(function (x, i) { if (x.k === id && x.t.id === sub) at = i; });
      var pv = all[at - 1], nx = all[at + 1], foot = h('p', 'pfoot');
      if (pv) { var a1 = h('a', 'b', '&larr; ' + pv.n + ' ' + inl(shortName(pv.t))); a1.href = '#/p/' + pv.k + '/' + pv.t.id; foot.appendChild(a1); }
      var a2 = h('a', 'b pri', nx ? 'Next: ' + nx.n + ' ' + inl(shortName(nx.t)) + ' &rarr;' : 'Sit a full past paper &rarr;'); a2.href = nx ? '#/p/' + nx.k + '/' + nx.t.id : '#/p/2018'; foot.appendChild(a2); page.appendChild(foot);
      upd(); pJump(target); return;
    }
    if (S) {                                           // one stage: its question types, most common first
      setTitle('Exam problems · Stage ' + id); main.className = 'c' + id;
      var items = pItems(S);
      page.appendChild(h('div', 'head', '<span class="sc"><a href="#/p">Exam problems</a> · Stage ' + esc(id) + '</span><span>' + pDone(items) + ' of ' + items.length + ' done</span>'));
      page.appendChild(h('h1', '', inl(S.title)));
      page.appendChild(h('div', 'intro', md(S.intro)));
      page.appendChild(h('h3', '', S.types.length + ' question types. Pick one.'));
      var toc = h('div', 'llist');
      S.types.forEach(function (t, k) { var ys = yearsOf(t), n = t.items.length, dn = pDone(t.items), nx = t.items.filter(function (it) { return it.x; }).length, np = n - nx; var a = h('a', 'lrow', '<span class="num">' + id + '.' + (k + 1) + '</span><span class="lt">' + inl(t.name) + '<small>' + (np > 1 ? '1 worked + ' + (np - 1) + ' your turn' : '1 question') + (nx ? ' + ' + nx + ' extra' : '') + ' · ' + dn + ' of ' + n + ' done</small></span><span class="tm"><b class="pst3">' + stars(ys.length) + '</b> ' + ys.length + ' of 5 papers</span><span class="tick">' + (dn === n ? '&#10003;' : '') + '</span>'); a.href = '#/p/' + id + '/' + t.id; toc.appendChild(a); });
      page.appendChild(toc);
      var f = h('p', 'pfoot'), a0 = h('a', 'b pri', 'Start with ' + id + '.1 &rarr;'); a0.href = '#/p/' + id + '/' + S.types[0].id; f.appendChild(a0); page.appendChild(f);
      return;
    }
    if (YEARS.indexOf(id) >= 0) {                      // one whole paper, in paper order
      setTitle(id + ' paper'); main.className = 'c1';
      var mine = allItems().map(function (x) { var r = x.it.refs.filter(function (r) { return r.slice(0, 4) === id; })[0]; return r ? { it: x.it, ref: r } : null; }).filter(Boolean).sort(function (a, b) { return a.ref < b.ref ? -1 : 1; });
      page.appendChild(h('div', 'head', '<span class="sc">Past paper</span><span>3 questions · answer all</span>'));
      page.appendChild(h('h1', '', id + ' final paper'));
      page.appendChild(h('div', 'intro', md('**Sit it on paper first.** Two hours, formula sheet open, no notes. Q1 is 40% of the marks. Q2 and Q3 are 30% each.\n\nThen mark it here. Every part below is the same card as in the stage sets, so your ticks carry over.')));
      ['1', '2', '3'].forEach(function (qn) {
        var part = mine.filter(function (x) { return x.ref.indexOf(id + ' Q' + qn) === 0; }); if (!part.length) return;
        var hq = h('h2', 'pq', 'Question ' + qn + ' <small>' + (qn === '1' ? '40%' : '30%') + '</small>'); hq.id = 'pq-' + qn; page.appendChild(hq);
        part.forEach(function (x) { page.appendChild(pCard(x.it, '', paintNav)); });
      });
      pJump(target); return;
    }
    setTitle('Exam problems'); main.className = 'c1';   // index
    page.appendChild(h('div', 'head', '<span class="sc">Exam problems</span><span>5 past papers, sorted by what they ask</span>'));
    page.appendChild(h('h1', '', 'Exam problems'));
    page.appendChild(h('div', 'intro', md('This is where you **apply** each stage. Every question is a real final-exam question (2014 to 2018), sorted into question types. Cards marked **Extra** are new questions in the same style, for more practice.\n\nFor each type: follow the **worked** one, then do the **your turn** ones on paper before you open a step.')));
    page.appendChild(h('div', 'key', md('**What the five papers tell you.**\n\n- Three questions. You answer all three. A formula sheet and a constants page are printed on the paper.\n- **Q1 is 40%**: about ten short parts, taken from all four stages.\n- **Q2 and Q3 are 30% each**: long questions. The BJT was a long question in 4 of 5 papers. So was the MOSFET. The diode or basic semiconductors: 2 of 5.\n- Most marks are for **drawing** (band diagrams, carrier profiles, C-V and I-V curves) and for **short derivations**. The sums are short.')));
    page.appendChild(h('div', 'intro', md('**The course has changed since these papers.** Every question here maps to a lesson in this year\'s course, and each card links to it. If your lecturer said a topic was dropped, skip that card. Use the constants printed on **your** paper: these papers use $\\varepsilon_{Si} = 11$ and $\\varepsilon_{ox} = 4$.')));
    page.appendChild(h('h3', '', 'By stage'));
    var list = h('div', 'llist');
    psetIds().forEach(function (k) { var P = SSD.psets[k], its = pItems(P), a = h('a', 'lrow', '<span class="num">' + k + '</span><span class="lt">' + inl(P.title) + '<small>' + P.types.map(function (t) { return inl(t.name); }).join(' · ') + '</small></span><span class="tm">' + pDone(its) + ' of ' + its.length + ' done</span><span></span>'); a.href = '#/p/' + k; list.appendChild(a); });
    page.appendChild(list);
    page.appendChild(h('h3', '', 'Whole papers, for timed practice'));
    var pl = h('div', 'llist'), all = allItems();
    YEARS.forEach(function (y) { var n = all.filter(function (x) { return x.it.refs.some(function (r) { return r.slice(0, 4) === y; }); }).length; if (!n) return; var a = h('a', 'lrow', '<span class="num">' + y + '</span><span class="lt">Final paper ' + y + '<small>' + ({ '2018': 'Q2 semiconductors and the diode · Q3 BJT', '2017': 'Q2 BJT (pnp) · Q3 MOSFET (p-channel depletion)', '2016': 'Q2 BJT · Q3 MOSFET', '2015': 'Q2 MOSFET · Q3 BJT', '2014': 'Q2 the pn junction · Q3 MOSFET' }[y]) + '</small></span><span class="tm">' + n + ' cards</span><span></span>'); a.href = '#/p/' + y; pl.appendChild(a); });
    page.appendChild(pl);
  }

  /* ---------- nav ---------- */
  function paintNav() {
    var hash = location.hash, html = '<a class="brand" href="#/"><b>SSD Lock-In</b><span>EEEN20070 · 4 stages</span></a>';
    html += '<a class="nl' + (hash === '#/' || hash === '' ? ' on' : '') + '" href="#/">The plan</a><a class="nl' + (hash === '#/rules' ? ' on' : '') + '" href="#/rules">The ' + SSD.rules.length + ' rules</a><a class="nl rev' + (hash.indexOf('#/review') === 0 ? ' on' : '') + '" href="#/review">Review <i class="bmn hid"></i></a><a class="nl' + (hash === '#/drill' ? ' on' : '') + '" href="#/drill">Drill</a><a class="nl' + (hash.indexOf('#/qf') === 0 ? ' on' : '') + '" href="#/qf/1">Quick-fire</a><a class="nl' + (hash === '#/bm' ? ' on' : '') + '" href="#/bm">Bookmarks' + (Object.keys(mem.bm || {}).length ? ' <i class="bmn">' + Object.keys(mem.bm).length + '</i>' : '') + '</a><a class="nl' + (hash === '#/tut' ? ' on' : '') + '" href="#/tut">Tutorial questions</a><a class="nl' + (hash === '#/formula' ? ' on' : '') + '" href="#/formula">Formula sheet</a>';
    if (psetIds().length) {
      var hp = hash.replace(/^#\/?/, '').split('/');     // ['p', stage or year, type, question]
      html += '<details class="c1 pnav"' + (hp[0] === 'p' ? ' open' : '') + '><summary><span>Apply</span> Exam problems</summary><a class="ql ovw' + (hash === '#/p' ? ' on' : '') + '" href="#/p">How the exam works</a><div class="pleg"><b class="st">&#9733;&#9733;&#9733;</b> in 4 or 5 papers &nbsp;<b class="st">&#9733;&#9733;</b> 3 &nbsp;<b class="st">&#9733;</b> 2</div>';
      psetIds().forEach(function (k) {
        var P = SSD.psets[k], its = pItems(P), here = hp[0] === 'p' && hp[1] === k;
        html += '<div class="pstg c' + k + '"><a class="ql pst' + (here && !hp[2] ? ' on' : '') + '" href="#/p/' + k + '"><span class="num">' + k + '</span><span class="nm">' + inl(P.title.replace(' problems', '')) + '</span><i>' + pDone(its) + '/' + its.length + '</i></a>';
        P.types.forEach(function (t, j) {
          var act = here && hp[2] === t.id, n = t.items.length;
          html += '<a class="ql pty' + (act && !hp[3] ? ' on' : act ? ' cur' : '') + '" href="#/p/' + k + '/' + t.id + '"><span class="num">' + k + '.' + (j + 1) + '</span><span class="nm">' + inl(shortName(t)) + ' <b class="st">' + stars(yearsOf(t).length) + '</b></span><i>' + pDone(t.items) + '/' + n + '</i></a>';
          if (act) t.items.forEach(function (it, i) { var m = mem.marks['p:' + it.id]; html += '<a class="ql pqq' + (hp[3] === it.id ? ' on' : '') + (m === 'ok' ? ' mok' : m === 'no' ? ' mno' : '') + '" href="#/p/' + k + '/' + t.id + '/' + it.id + '"><span class="num">' + (m === 'ok' ? '&#10003;' : m === 'no' ? '&#10007;' : m === 'redo' ? '&#8635;' : '&#9675;') + '</span><span class="nm">' + (it.x ? 'Extra' : n > 1 && i === 0 ? 'Worked' : 'Your turn') + ' · ' + esc(it.refs[0]) + '</span><span class="qm"><b class="qtk' + (m === 'ok' ? ' on' : '') + '" data-qm="' + esc(it.id) + '" data-v="ok" title="Got it (click again to clear)">&#10003;</b><b class="qxk' + (m === 'no' ? ' on' : '') + '" data-qm="' + esc(it.id) + '" data-v="no" title="Not studied (click again to clear)">&#10007;</b></span></a>'; });
        });
        html += '</div>';
      });
      html += '<div class="plab">Whole papers, timed</div>';
      YEARS.forEach(function (y) {
        var on = hp[0] === 'p' && hp[1] === y;
        html += '<a class="ql' + (on && !hp[2] ? ' on' : on ? ' cur' : '') + '" href="#/p/' + y + '"><span class="num">&#9635;</span>' + y + ' paper</a>';
        if (on) ['1', '2', '3'].forEach(function (q) { html += '<a class="ql pqq' + (hp[2] === 'q' + q ? ' on' : '') + '" href="#/p/' + y + '/q' + q + '"><span class="num"></span><span class="nm">Question ' + q + ' · ' + (q === '1' ? '40%' : '30%') + '</span></a>'; });
      });
      html += '</details>';
    }
    stageIds().forEach(function (s) {
      if (String(s) === '3') { html += '<a class="nl c3 mpath" href="stage3.html"><span>Stage 3</span> The MOSFET: mastery path &rarr;</a>'; return; }
      var S = SSD.stages[s], ls = lessonsOf(s), open = hash.indexOf('#/l/' + s + '.') === 0 || hash === '#/s/' + s || hash === '#/qf/' + s;
      var dn = ls.filter(function (L) { return mem.done[L.id]; }).length;
      html += '<details class="c' + s + '"' + (open ? ' open' : '') + '><summary><span>Stage ' + s + '</span> ' + esc(S.title) + '<em>' + dn + '/' + ls.length + '</em></summary><a class="ql ovw' + (hash === '#/s/' + s ? ' on' : '') + '" href="#/s/' + s + '">Overview</a>';
      ls.forEach(function (L) {
        html += '<a class="ql' + (hash.indexOf('#/l/' + L.id + '/') === 0 || hash === '#/l/' + L.id ? ' on' : '') + '" href="#/l/' + L.id + '"><span class="num">' + esc(L.id) + '</span>' + inl(L.title) + '<i class="tk' + (mem.done[L.id] ? '' : ' off') + '" data-tk="' + esc(L.id) + '" title="' + (mem.done[L.id] ? 'Untick' : 'Tick as done') + '">&#10003;</i></a>';
      });
      var nq = Object.keys(SSD.quicks).filter(function (k) { return SSD.quicks[k].stage === String(s); }).length;
      if (nq) html += '<a class="ql' + (hash === '#/qf/' + s ? ' on' : '') + '" href="#/qf/' + s + '"><span class="num">&#9889;</span>Quick-fire<i>' + nq + '</i></a>';
      html += '</details>';
    });
    navEl.innerHTML = html;
    paintDue();
    var onEl = navEl.querySelector('.pnav .ql.on');
    if (onEl) { var r = onEl.getBoundingClientRect(), nr = navEl.getBoundingClientRect(); if (r.top < nr.top + 6 || r.bottom > nr.bottom - 6) navEl.scrollTop += r.top - nr.top - nr.height / 3; }
  }
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    if ((p[0] === 'l' && /^3\./.test(p[1] || '')) || (p[0] === 's' && p[1] === '3')) { location.href = 'stage3.html'; return; }   // Stage 3 lives in the mastery path
    document.querySelector('.app').classList.remove('navopen');
    if (p[0] === 'l') viewLesson(p[1], p[2] != null ? +p[2] : null);
    else if (p[0] === 's') viewStage(p[1]);
    else if (p[0] === 'rules') viewRules();
    else if (p[0] === 'formula') viewFormula();
    else if (p[0] === 'review') viewReview(p[1] || '', p[2] || '');
    else if (p[0] === 'drill') viewDrill();
    else if (p[0] === 'qf') viewQuick(p[1] || '1');
    else if (p[0] === 'bm') viewBookmarks();
    else if (p[0] === 'tut') viewTut();
    else if (p[0] === 'p') viewProblems(p[1] || '', p[2] || '', p[3] || '');
    else viewHome();
    paintNav(); if (p[0] !== 'l') window.scrollTo(0, 0);
  }
  function applyPrefs() {
    var b = document.body; b.classList.toggle('sans', mem.prefs.font === 'sans'); b.classList.toggle('big', !!mem.prefs.big); b.classList.toggle('cream', !!mem.prefs.cream);
  }
  function findPast(id) { var f = null; Object.keys(SSD.psets).forEach(function (k) { SSD.psets[k].types.forEach(function (t) { t.items.forEach(function (it) { if (it.id === id) f = it; }); }); }); return f; }
  function embedCard(x) {
    if (x.quick) { var q = SSD.quicks[x.quick]; if (!q) throw new Error('quick ' + x.quick); return { t: 'quick', ref: q.ref, q: q.q, a: q.a, why: q.why, options: q.options, bmk: 'k:' + x.quick }; }
    if (x.imp) { var m = SSD.extras[x.imp]; if (!m) throw new Error('extra ' + x.imp); return { t: 'tut', ref: m.ref, q: m.q, fig: m.fig, steps: m.steps, ans: m.ans, bmk: 'x:' + x.imp }; }
    var it = findPast(x.past); if (!it) throw new Error('past ' + x.past);
    return { t: 'tut', ref: 'Past paper · ' + it.refs.join(' · ') + (it.marks ? ' · ' + it.marks + ' marks' : ''), q: it.q, fig: it.fig, steps: it.steps,
      ans: it.ans + (it.trap ? '\n\n**The marker said:** ' + it.trap : ''), bmk: 'p:' + x.past };
  }
  function cardText(c) { return String(c.title || c.ref || c.prompt || c.q || ''); }
  function applyEmbeds() {
    SSD.embeds.forEach(function (e) {
      var L = SSD.lessons[e.id]; if (!L) return;
      e.spec.forEach(function (s) {
        if (s.wrap) {
          var w = { t: 'wrap', title: 'Wrap-up: exam questions on ' + L.id, items: s.wrap.map(embedCard) }, ri = L.cards.length;
          L.cards.forEach(function (c, i) { if (c.t === 'recap') ri = i; });
          L.cards.splice(ri, 0, w); return;
        }
        var at = -1; L.cards.forEach(function (c, i) { if (at < 0 && cardText(c).indexOf(s.after) === 0) at = i; });
        if (at < 0) { console.warn('embed: no card "' + s.after + '" in ' + L.id); return; }
        Array.prototype.splice.apply(L.cards, [at + 1, 0].concat(s.add.map(embedCard)));
      });
    });
  }
  SSD.start = function () {
    try { applyEmbeds(); } catch (err) { console.error('embed', err); }
    try { resolveDeck(); } catch (err) { console.error('deck', err); }
    setInterval(paintDue, 60000);
    main = document.querySelector('main'); navEl = document.querySelector('nav');
    document.addEventListener('click', function (e) {          // sidebar tick / cross on a past-paper question
      var q = e.target.closest && e.target.closest('[data-qm]'); if (!q) return;
      e.preventDefault(); e.stopPropagation();
      var id = q.getAttribute('data-qm'), key = 'p:' + id, v = q.getAttribute('data-v');
      if (mem.marks[key] === v) delete mem.marks[key]; else mem.marks[key] = v;
      save(); paintNav();
      var w = document.getElementById('q-' + id);
      if (w) {
        w.classList.toggle('isok', mem.marks[key] === 'ok'); w.classList.toggle('isno', mem.marks[key] === 'no');
        var bs = w.querySelectorAll('.rate button'); if (bs.length === 2) { bs[0].classList.toggle('on', mem.marks[key] === 'ok'); bs[1].classList.toggle('on', mem.marks[key] === 'redo'); }
      }
    }, true);
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-tk]'); if (!t) return;
      e.preventDefault(); e.stopPropagation();
      var id = t.getAttribute('data-tk');
      if (mem.done[id]) delete mem.done[id]; else mem.done[id] = true;
      save(); paintNav();
      if (/^#\/s\//.test(location.hash)) route();
    }, true);
    applyPrefs();
    document.getElementById('menu').onclick = function () { document.querySelector('.app').classList.toggle('navopen'); };
    document.getElementById('aa').onclick = function () { document.getElementById('prefs').classList.toggle('hid'); };
    [['pf-sans', 'font', 'sans'], ['pf-big', 'big', true], ['pf-cream', 'cream', true]].forEach(function (t) {
      var b = document.getElementById(t[0]); b.classList.toggle('on', mem.prefs[t[1]] === t[2]);
      b.onclick = function () { mem.prefs[t[1]] = mem.prefs[t[1]] === t[2] ? null : t[2]; b.classList.toggle('on', mem.prefs[t[1]] === t[2]); save(); applyPrefs(); };
    });
    var navt = document.getElementById('navt');
    function setNav(hide) { document.body.classList.toggle('navhide', hide); navt.innerHTML = hide ? '&#9776; Show sidebar' : '&laquo; Hide sidebar'; mem.prefs.navhide = hide; save(); }
    navt.onclick = function () { setNav(!document.body.classList.contains('navhide')); };
    document.addEventListener('keydown', function (e) { if (e.key === '[' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !e.metaKey && !e.ctrlKey && !e.altKey) setNav(!document.body.classList.contains('navhide')); });
    setNav(!!mem.prefs.navhide);
    var fs = document.getElementById('fside'), fsBody = fs.querySelector('.fsb'), built = false;
    function setFs(on) {
      if (on && !built && SSD.formula) { var pg = h('div', 'page'); SSD.formula(pg, { h: h, md: md, inl: inl, tex: tex }); fsBody.appendChild(pg); built = true; }
      fs.classList.toggle('hid', !on); document.body.classList.toggle('split', on);
      document.getElementById('fsb').classList.toggle('on', on); mem.prefs.fs = on; save();
    }
    document.getElementById('fsb').onclick = function () { setFs(fs.classList.contains('hid')); };
    document.getElementById('fsx').onclick = function () { setFs(false); };
    fs.querySelector('.fsfull').onclick = function () { setFs(false); };
    document.addEventListener('keydown', function (e) { if ((e.key === 'f' || e.key === 'F') && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !e.metaKey && !e.ctrlKey && !e.altKey) setFs(fs.classList.contains('hid')); });
    if (mem.prefs.fs) setFs(true);
    var nb = document.getElementById('notesb'), np = document.getElementById('notes'), ta = np.querySelector('textarea');
    if (!mem.seed1210) {
      mem.seed1210 = 1;
      if ((mem.notes || '').indexOf('law of mass action') < 0) addToNotes([
        'p = number of holes',
        'Nₐ = acceptors',
        'so p = Nₐ',
        'and n = Nᴅ (donors)',
        '',
        '———',
        '',
        '▶ Tutorial 1 · Q4 — law of mass action, p-type Si',
        'Mass action (know by heart):  n·p = nᵢ²',
        'Charge neutrality (know by heart):  p + Nᴅ = n + Nₐ',
        '',
        'p-type, so Nᴅ = 0:   p = n + Nₐ',
        'Put n = nᵢ²/p in:   p² − Nₐ·p − nᵢ² = 0',
        'p = ( Nₐ + √(Nₐ² + 4nᵢ²) ) / 2',
        '',
        'Shortcut when Nₐ ≫ nᵢ:   p ≈ Nₐ,   n = nᵢ²/Nₐ',
        'The shortcut NEEDS doping ≫ nᵢ. It fails for very light doping, or when heat makes nᵢ big.',
        '',
        '———',
        '',
        '▶ Past paper 2017 Q1(h) · quick-fire',
        'Nₐ = 10¹⁷ and Nᴅ = 10¹⁸ cm⁻³ in the same place. Is n = 1.1 × 10¹⁸ cm⁻³?',
        'No.  n ≈ Nᴅ − Nₐ = 9 × 10¹⁷ cm⁻³',
        'Donor electrons first fill the acceptor holes. You can never have more electrons than the donors you added.'
      ].join('\n'));
      save();
    }
    if (!mem.seed1210b) {
      mem.seed1210b = 1;
      if ((mem.notes || '').indexOf('Temperature changes the story') < 0) addToNotes([
        '▶ Temperature changes the story (n-type Si, Nᴅ = 10¹⁵ cm⁻³)',
        'Graph: free electrons n (log scale) against temperature T.',
        '',
        '1. Freeze-out (very cold, below ~100 K): donors keep their spare electron, so n < Nᴅ.',
        '2. Extrinsic (the wide flat middle, ~100 K to ~500 K): every donor is ionised, so n = Nᴅ. Room temperature (300 K) is here. This is where devices work.',
        '3. Intrinsic (very hot, above ~500 K): so many bonds break that nᵢ > Nᴅ. Now n ≈ nᵢ and the doping no longer matters.',
        '',
        'Draw it: steep rise → flat line at Nᴅ → curve up to join the nᵢ line.'
      ].join('\n'));
      save();
    }
    if (!mem.seed1210c) {
      mem.seed1210c = 1;
      if ((mem.notes || '').indexOf('σ is hiding on the formula sheet') < 0) addToNotes([
        '▶ σ is hiding on the formula sheet (resistance questions)',
        'σ = e(nμₙ + pμₚ) is NOT given. Get it from the current equation that is:',
        '',
        '1. Take Jₚ = eμₚp·ℰ − eDₚ·dp/dx',
        '2. Uniform bar, so no diffusion (dp/dx = 0):   J = eμₚp·ℰ',
        '3. Ohm\'s law is J = σ·ℰ. Whatever multiplies ℰ is σ:   σ = eμₚp',
        '4. ρ = 1/σ,   R = ρL/A   (L and A in cm, because σ is in (Ω·cm)⁻¹)',
        '',
        'n-type bar: use the Jₙ line instead, so σ = eμₙn.'
      ].join('\n'));
      save();
    }
    if (!mem.seed1210d) {
      mem.seed1210d = 1;
      if ((mem.notes || '').indexOf('Internal field from non-uniform doping') < 0) addToNotes([
        '▶ Past paper 2014 Q2(b) · Internal field from non-uniform doping',
        'N(x) = 10¹⁷ − 5×10¹⁸·x',
        '',
        '1. No current in equilibrium:   Jₙ = qμₙn·ℰ + qDₙ·dn/dx = 0',
        '2. Rearrange:   ℰ = −(Dₙ/μₙ)·(1/n)·dn/dx',
        '3. Einstein kills the material parameters:   Dₙ/μₙ = kT/q',
        '4. n ≈ N(x):   ℰ = −(kT/q)·(1/N)·dN/dx',
        '5. dN/dx = −5×10¹⁸  →  ℰ = (kT/q)·1/(0.02 − x)  V/cm   (≈ 1.3 V/cm at x = 0)',
        '',
        'Sketch: n = straight line falling to 0.   p = nᵢ²/n rises.   ℰ points +x (to the low-doped side), stronger as N falls.',
        'Why +x: electrons diffuse to +x, field must push them back. Force on e⁻ = −qℰ, so ℰ is +x.',
        'Where does it stop? Set N(x) = 0:   x = 10¹⁷ / 5×10¹⁸ = 0.02 cm.',
        '',
        '———',
        '',
        '▶ Band diagram',
        'Eᵥ = TOP edge of the valence band. At 0 K it is full of electrons (the bonding electrons). Full band = no current.',
        'Eᴄ = BOTTOM edge of the conduction band. Free electrons sit on or just above Eᴄ. Holes sit just below Eᵥ.',
        '',
        '———',
        '',
        '▶ n·p = nᵢ²  and the kT vs 2kT trap',
        'Multiply exponentials → ADD the powers:   eᵃ·eᵇ = eᵃ⁺ᵇ.  E_F cancels.',
        'n·p = nᵢ² = N_C·N_V·e^(−E_G/kT)        ← np or nᵢ² on the left: kT',
        'nᵢ = √(N_C·N_V)·e^(−E_G/2kT)           ← nᵢ alone on the left: 2kT',
        'Square root = power ½ = halve the exponent. Squaring doubles it back.',
        '',
        '———',
        '',
        '▶ Where is E_F? (doped Nᴅ)',
        'Formula sheet:   n = nᵢ·e^((E_F − Eᵢ)/kT)',
        'Put n = Nᴅ, divide by nᵢ, take ln, times kT:',
        'E_F − Eᵢ = kT·ln(Nᴅ/nᵢ)      (kT = 0.026 eV at 300 K)',
        'p-type: Eᵢ − E_F = kT·ln(Nₐ/nᵢ)'
      ].join('\n'));
      save();
    }
    if (!mem.seed1210e) {
      mem.seed1210e = 1;
      if ((mem.notes || '').indexOf('E_F from the conduction band (p-type)') < 0) addToNotes([
        '▶ Past paper 2014 Q1(b) · E_F from the conduction band (p-type, Nₐ = 10¹⁷)',
        '1. p ≈ Nₐ.   n = nᵢ²/Nₐ = 2.1×10³ cm⁻³',
        '2. Formula sheet:   n = N_C·e^(−(E_C − E_F)/kT)',
        '3. Rearrange:   E_C − E_F = kT·ln(N_C/n) = 0.026·ln(3.2×10¹⁹ / 2.1×10³) ≈ 0.97 eV',
        'Check: E_F − E_V = kT·ln(N_V/Nₐ) = 0.135 eV, and 1.12 − 0.135 ≈ 0.98 eV.',
        '',
        '———',
        '',
        '▶ Tutorial 1 Q16 · where does E_G come from?',
        'Not calculated. Look it up: E_G = 1.12 eV for Si (formula sheet constants, next to N_C and N_V).',
        'Stack from the top: E_vac → χ down to E_C → E_G down to E_V. Eᵢ is mid-gap: χ + E_G/2 below E_vac.'
      ].join('\n'));
      save();
    }
    ta.value = mem.notes || ''; ta.oninput = function () { mem.notes = ta.value; save(); };
    nb.onclick = function () { np.classList.toggle('hid'); if (!np.classList.contains('hid')) ta.focus(); };
    document.addEventListener('keydown', function (e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (!cur) return;
      if (e.key === ' ' && e.target.tagName === 'BUTTON') e.target.blur();
      if ((e.key === 'b' || e.key === 'B') && document.querySelector('main .bmb')) { e.preventDefault(); document.querySelector('main .bmb').click(); return; }
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); cur.next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); cur.back(); }
    });
    window.addEventListener('hashchange', route);
    route();
  };
  SSD.ruleChip = ruleChip;
})();
