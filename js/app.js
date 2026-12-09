/* SSD Lock-In app: registry, router, lesson player, card renderers. See AUTHORING.md. */
(function () {
  'use strict';
  var SSD = window.SSD = { stages: {}, lessons: {}, figs: {}, widgets: {}, rules: [], formula: null, home: null, psets: {} };
  SSD.pset = function (o) { SSD.psets[o.id] = o; };   // exam problems for one stage (content/p1.js to p4.js)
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

  /* ---------- self marking ---------- */
  function rateRow(key) {
    var row = h('div', 'rate');
    row.appendChild(h('span', 'rl', 'How did that go?'));
    [['ok', 'Got it'], ['redo', 'Redo later']].forEach(function (o) {
      var b = h('button', 'b' + (mem.marks[key] === o[0] ? ' on' : ''), o[1]);
      b.onclick = function () { mem.marks[key] = o[0]; save(); Array.prototype.forEach.call(row.querySelectorAll('button'), function (x) { x.classList.remove('on'); }); b.classList.add('on'); };
      row.appendChild(b);
    });
    return row;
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
  R.draw = function (c, L, key) {
    var el = h('div');
    el.appendChild(h('div', 'prompt', md(c.prompt)));
    if (c.given) el.appendChild(figBox(c.given));
    el.appendChild(h('p', 'paper', 'Draw it on paper now. No peeking.' + (c.hint ? ' <span class="hint">Stuck? ' + inl(c.hint) + '</span>' : '')));
    var btn = h('button', 'b pri', 'I have drawn it. Show the answer'), ans = h('div', 'ans hid');
    ans.appendChild(figBox(c.fig));
    if (c.marks) {
      var ul = h('ul', 'marks'); ans.appendChild(h('p', 'ml', 'Tick what your drawing has. Each tick is a mark in the exam:'));
      c.marks.forEach(function (m) { var li = h('li'); var lb = h('label'); var cb = h('input'); cb.type = 'checkbox'; lb.appendChild(cb); lb.appendChild(h('span', '', inl(m))); li.appendChild(lb); ul.appendChild(li); });
      ans.appendChild(ul);
    }
    if (c.trap) ans.appendChild(h('div', 'trap', '<b>Common slip:</b> ' + inl(c.trap)));
    ans.appendChild(rateRow(key));
    function show() { ans.classList.remove('hid'); btn.remove(); Array.prototype.forEach.call(ans.querySelectorAll('[data-s]'), function (g) { g.classList.remove('hid'); }); }
    btn.onclick = show; el.appendChild(btn); el.appendChild(ans);
    return { el: el, advance: function () { if (ans.classList.contains('hid')) { show(); return true; } return false; }, all: show };
  };
  R.say = function (c, L, key) {
    var el = h('div'), chain = c.chain || [], kws = c.keywords || [];
    el.appendChild(h('div', 'prompt', md(c.prompt)));
    if (c.fig) el.appendChild(figBox(c.fig));
    el.appendChild(h('p', 'paper', 'Type your answer like you would write it in the exam. Then check it.'));
    mem.typed = mem.typed || {};
    var box = h('textarea', 'typeit'); box.rows = 5; box.placeholder = 'Your answer…'; box.value = mem.typed[key] || '';
    box.oninput = function () { mem.typed[key] = box.value; save(); };
    var row = h('div', 'steprow'), chk = h('button', 'b pri', 'Check my answer'), skip = h('button', 'b', 'Just show me the answer');
    row.appendChild(chk); row.appendChild(skip); el.appendChild(box); el.appendChild(row);
    var ans = h('div', 'ans hid'), score = h('div', 'kwscore');
    function norm(s) { return String(s).toLowerCase().replace(/\$[^$]*\$/g, ' ').replace(/[^a-z0-9 ]+/g, ' '); }
    function has(text, kw) {
      var words = norm(kw).split(' ').filter(function (w) { return w.length > 2; });
      if (!words.length) return text.indexOf(norm(kw).trim()) >= 0;
      return words.every(function (w) { return text.indexOf(w.slice(0, Math.max(4, w.length - 2))) >= 0; });
    }
    function finish(checked) {
      ans.classList.remove('hid'); row.remove();
      if (checked && kws.length) {
        var tx = ' ' + norm(box.value) + ' ', n = 0;
        var chips = kws.map(function (w) { var ok = has(tx, w); if (ok) n++; return '<span class="' + (ok ? 'hit' : 'miss') + '">' + (ok ? '&#10003; ' : '&#10007; ') + inl(w) + '</span>'; }).join(' ');
        score.innerHTML = '<b>Key words you used: ' + n + ' of ' + kws.length + '</b><div class="kw">' + chips + '</div>';
      }
    }
    chk.onclick = function () { finish(true); }; skip.onclick = function () { finish(false); };
    ans.appendChild(score);
    if (c.model) ans.appendChild(h('div', 'model', '<div class="ml">Write it like this in the exam:</div>' + md(c.model)));
    if (chain.length) ans.appendChild(h('ol', 'chain', chain.map(function (s) { return '<li>' + inl(s) + '</li>'; }).join('')));
    if (kws.length) ans.appendChild(h('p', 'kw', '<b>Words the marker looks for:</b> ' + kws.map(function (w) { return '<span>' + inl(w) + '</span>'; }).join(' ')));
    ans.appendChild(rateRow(key)); el.appendChild(ans);
    return { el: el, all: finish };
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
  R.wrap = function (c) {
    var el = h('div'), subs = [];
    el.appendChild(h('div', 'intro', md(c.intro || 'Exam questions on this lesson. Try each one on paper before you open a step.')));
    (c.items || []).forEach(function (q, i) {
      var box = h('div', 'wq'), r = (q.t === 'quick' ? R.quick : R.tut)(q);
      box.appendChild(h('div', 'wqh', '<b>' + (i + 1) + ' of ' + c.items.length + '</b> · ' + esc(q.ref || '')));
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
  function renderCard(c, L, key) {
    var wrap = h('section', 'card t-' + c.t), head = h('div', 'chead');
    head.appendChild(h('span', 'kick' + (c.ref ? ' ref' : ''), c.ref ? esc(c.ref) + (c.t !== 'tut' ? ' · ' + (KICK[c.t] || '') : '') : (KICK[c.t] || '')));
    (c.rules || []).forEach(function (n) { head.appendChild(ruleChip(n)); });
    wrap.appendChild(head);
    var title = c.title || (c.t === 'goals' ? L.title : '');
    if (title) wrap.appendChild(h('h2', '', inl(title)));
    var r = (R[c.t] || R.text)(c, L, key);
    wrap.appendChild(r.el);
    if (c.src) wrap.appendChild(h('p', 'srcl', esc(c.src)));
    if (L && key && key.indexOf('#') > 0) {           // bookmark this lesson card
      mem.bm = mem.bm || {};
      var bm = h('button', 'bmb', ''), label = String(c.title || c.ref || c.prompt || c.q || KICK[c.t] || '').replace(/\s+/g, ' '); if (label.length > 130) { label = label.slice(0, 130).replace(/\s+\S*$/, ''); if ((label.match(/\$/g) || []).length % 2) label = label.slice(0, label.lastIndexOf('$')).trim(); label += '…'; }
      var paintBm = function () { var on = !!mem.bm[key]; bm.classList.toggle('on', on); bm.innerHTML = on ? '&#128278; Bookmarked' : '&#128278; Bookmark'; bm.title = on ? 'Remove bookmark (B)' : 'Bookmark this card (B)'; };
      bm.onclick = function () { if (mem.bm[key]) delete mem.bm[key]; else mem.bm[key] = { l: L.id, i: +key.split('#')[1], kind: KICK[c.t] || '', label: label, at: Date.now() }; save(); paintBm(); paintNav(); };
      paintBm(); head.appendChild(bm); r.bm = bm;
    }
    r.wrap = wrap; return r;
  }
  /* ---------- views ---------- */
  var main, navEl, cur = null;
  function setTitle(t) { document.title = (t ? t + ' · ' : '') + 'SSD Lock-In'; }
  function cardsOf(L) { return [{ t: 'goals' }].concat(L.cards || []); }

  function viewLesson(id, at) {
    var L = SSD.lessons[id]; if (!L) return viewHome();
    var cards = cardsOf(L), i = at != null ? at : (mem.pos[id] || 0); i = Math.max(0, Math.min(cards.length - 1, i));
    var S = SSD.stages[String(id).split('.')[0]] || {};
    setTitle(id + ' ' + L.title);
    main.innerHTML = ''; main.className = 'c' + (S.id || 1);
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">Stage ' + esc(S.id) + ' · ' + esc(S.title || '') + '</span><span>' + esc(id) + ' ' + inl(L.title) + '</span>'));
    var prog = h('div', 'prog'), slot = h('div'), foot = h('div', 'pager'); page.appendChild(prog); page.appendChild(slot); page.appendChild(foot);
    var back = h('button', 'b', '&larr; Back'), fwd = h('button', 'b pri', 'Next &rarr;'), count = h('span', 'count');
    foot.appendChild(back); foot.appendChild(count); foot.appendChild(fwd);
    var all = h('button', 'linkb', 'Show everything on this card'); page.appendChild(all);
    cards.forEach(function (c, k) { var d = h('button', 'seg t-' + c.t); d.title = (KICK[c.t] || '') + (c.title ? ': ' + c.title.replace(/\$/g, '') : ''); d.onclick = function () { go(k); }; prog.appendChild(d); });
    var live;
    function go(k) {
      i = k; mem.pos[id] = i; if (i === cards.length - 1) mem.done[id] = true; save();
      slot.innerHTML = ''; live = renderCard(cards[i], L, id + '#' + i); slot.appendChild(live.wrap);
      Array.prototype.forEach.call(prog.children, function (d, k2) { d.classList.toggle('on', k2 === i); d.classList.toggle('past', k2 < i); d.classList.toggle('bmk', !!(mem.bm && mem.bm[id + '#' + k2])); });
      if (live.bm) live.bm.addEventListener('click', function () { prog.children[i].classList.toggle('bmk', !!mem.bm[id + '#' + i]); });
      count.textContent = (i + 1) + ' / ' + cards.length; back.disabled = false;
      var last = i === cards.length - 1, nx = nextLesson(id);
      fwd.innerHTML = last ? (nx ? 'Next lesson: ' + esc(nx.id) + ' &rarr;' : 'Back to the plan') : 'Next &rarr;';
      history.replaceState(null, '', '#/l/' + id + '/' + i); window.scrollTo(0, 0); paintNav();
    }
    function next() {
      if (live && live.advance && live.advance()) return;
      if (i < cards.length - 1) go(i + 1); else { var nx = nextLesson(id); location.hash = nx ? '#/l/' + nx.id + '/0' : '#/'; }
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
      var a = h('a', 'lrow' + (mem.done[L.id] ? ' done' : ''), '<span class="num">' + esc(L.id) + '</span><span class="lt">' + inl(L.title) + '<small>' + esc(L.tut || '') + '</small></span><span class="tm">' + (L.time ? L.time + ' min' : '') + '</span><span class="tick">' + (mem.done[L.id] ? '&#10003;' : '') + '</span>');
      a.href = '#/l/' + L.id; list.appendChild(a);
    });
    page.appendChild(list);
  }

  function viewHome() {
    setTitle(''); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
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
  function viewBookmarks() {
    setTitle('Bookmarks'); cur = null; main.innerHTML = ''; main.className = 'c1';
    var page = h('div', 'page'); main.appendChild(page);
    page.appendChild(h('div', 'head', '<span class="sc">Bookmarks</span><span>Cards you saved to come back to</span>'));
    page.appendChild(h('h1', '', 'Bookmarks'));
    var all = Object.keys(mem.bm || {}).map(function (k) { var b = mem.bm[k]; b.key = k; return b; });
    if (!all.length) { page.appendChild(h('div', 'intro', md('Nothing saved yet. Press **🔖 Bookmark** on any lesson card (or the **B** key) to save it here.'))); return; }
    all.sort(function (a, b) { return parseFloat(a.l) - parseFloat(b.l) || String(a.l).length - String(b.l).length || a.i - b.i; });
    var list = h('div', 'llist'), last = null;
    all.forEach(function (b) {
      var L = SSD.lessons[b.l]; if (!L) return;
      if (b.l !== last) { list.appendChild(h('h3', 'bmh', esc(b.l) + ' ' + inl(L.title))); last = b.l; }
      var row = h('div', 'lrow bmrow'), a = h('a', 'lt', '<small>' + esc(b.kind) + ' · card ' + (b.i + 1) + '</small>' + inl(b.label)); a.href = '#/l/' + b.l + '/' + b.i;
      var x = h('button', 'b', 'Remove'); x.onclick = function () { delete mem.bm[b.key]; save(); viewBookmarks(); paintNav(); };
      row.appendChild(h('span', 'num', '&#128278;')); row.appendChild(a); row.appendChild(x); list.appendChild(row);
    });
    page.appendChild(list);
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
        cardsOf(L).forEach(function (c, k) { var key = L.id + '#' + k; if (pick.types[c.t] && (!pick.redo || mem.marks[key] === 'redo')) pool.push({ c: c, L: L, key: key }); });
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

  /* ---------- exam problems: past-paper questions sorted by stage and by question type ---------- */
  var YEARS = ['2018', '2017', '2016', '2015', '2014'];
  function psetIds() { return Object.keys(SSD.psets).sort(); }
  function pItems(S) { var a = []; S.types.forEach(function (t) { t.items.forEach(function (it) { a.push(it); }); }); return a; }
  function allItems() { var a = []; psetIds().forEach(function (k) { pItems(SSD.psets[k]).forEach(function (it) { a.push({ it: it, S: SSD.psets[k] }); }); }); return a; }
  function pDone(items) { return items.filter(function (it) { return mem.marks['p:' + it.id] === 'ok'; }).length; }
  function yearsOf(t) { var y = {}; t.items.forEach(function (it) { it.refs.forEach(function (r) { y[r.slice(0, 4)] = 1; }); }); return Object.keys(y).sort().reverse(); }
  function pCard(it, role, onRate) {
    var r = renderCard({ t: 'tut', ref: it.refs.join('  ·  ') + (it.marks ? '  ·  ' + it.marks + ' marks' : ''), q: it.q, fig: it.fig, steps: it.steps, ans: it.ans }, null, 'p:' + it.id), w = r.wrap;
    w.classList.add('pcard'); w.id = 'q-' + it.id;
    var head = w.querySelector('.chead');
    if (role) head.insertBefore(h('span', 'prole' + (role === 'Worked' ? ' w' : ''), role), head.firstChild);
    if (it.lesson) { var a = h('a', 'plesson', 'Stuck? Lesson ' + esc(it.lesson)); a.href = '#/l/' + it.lesson; head.appendChild(a); }
    if (it.trap) w.appendChild(h('div', 'ptrap', '<b>The marker said</b>' + md(it.trap)));
    var rr = rateRow('p:' + it.id); Array.prototype.forEach.call(rr.querySelectorAll('button'), function (b) { b.addEventListener('click', function () { w.classList.toggle('isok', mem.marks['p:' + it.id] === 'ok'); if (onRate) onRate(); }); });
    w.classList.toggle('isok', mem.marks['p:' + it.id] === 'ok'); w.appendChild(rr);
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
      t.items.forEach(function (it, i) { page.appendChild(pCard(it, t.items.length > 1 && i === 0 ? 'Worked' : 'Your turn', upd)); });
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
      S.types.forEach(function (t, k) { var ys = yearsOf(t), n = t.items.length, dn = pDone(t.items); var a = h('a', 'lrow', '<span class="num">' + id + '.' + (k + 1) + '</span><span class="lt">' + inl(t.name) + '<small>' + (n > 1 ? '1 worked + ' + (n - 1) + ' your turn' : '1 question') + ' · ' + dn + ' of ' + n + ' done</small></span><span class="tm"><b class="pst3">' + stars(ys.length) + '</b> ' + ys.length + ' of 5 papers</span><span class="tick">' + (dn === n ? '&#10003;' : '') + '</span>'); a.href = '#/p/' + id + '/' + t.id; toc.appendChild(a); });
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
    page.appendChild(h('div', 'intro', md('This is where you **apply** each stage. Every question is a real final-exam question (2014 to 2018), sorted into question types.\n\nFor each type: follow the **worked** one, then do the **your turn** ones on paper before you open a step.')));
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
    html += '<a class="nl' + (hash === '#/' || hash === '' ? ' on' : '') + '" href="#/">The plan</a><a class="nl' + (hash === '#/rules' ? ' on' : '') + '" href="#/rules">The ' + SSD.rules.length + ' rules</a><a class="nl' + (hash === '#/drill' ? ' on' : '') + '" href="#/drill">Drill</a><a class="nl' + (hash.indexOf('#/qf') === 0 ? ' on' : '') + '" href="#/qf/1">Quick-fire</a><a class="nl' + (hash === '#/bm' ? ' on' : '') + '" href="#/bm">Bookmarks' + (Object.keys(mem.bm || {}).length ? ' <i class="bmn">' + Object.keys(mem.bm).length + '</i>' : '') + '</a><a class="nl' + (hash === '#/tut' ? ' on' : '') + '" href="#/tut">Tutorial questions</a><a class="nl' + (hash === '#/formula' ? ' on' : '') + '" href="#/formula">Formula sheet</a>';
    if (psetIds().length) {
      var hp = hash.replace(/^#\/?/, '').split('/');     // ['p', stage or year, type, question]
      html += '<details class="c1 pnav"' + (hp[0] === 'p' ? ' open' : '') + '><summary><span>Apply</span> Exam problems</summary><a class="ql ovw' + (hash === '#/p' ? ' on' : '') + '" href="#/p">How the exam works</a><div class="pleg"><b class="st">&#9733;&#9733;&#9733;</b> in 4 or 5 papers &nbsp;<b class="st">&#9733;&#9733;</b> 3 &nbsp;<b class="st">&#9733;</b> 2</div>';
      psetIds().forEach(function (k) {
        var P = SSD.psets[k], its = pItems(P), here = hp[0] === 'p' && hp[1] === k;
        html += '<div class="pstg c' + k + '"><a class="ql pst' + (here && !hp[2] ? ' on' : '') + '" href="#/p/' + k + '"><span class="num">' + k + '</span><span class="nm">' + inl(P.title.replace(' problems', '')) + '</span><i>' + pDone(its) + '/' + its.length + '</i></a>';
        P.types.forEach(function (t, j) {
          var act = here && hp[2] === t.id, n = t.items.length;
          html += '<a class="ql pty' + (act && !hp[3] ? ' on' : act ? ' cur' : '') + '" href="#/p/' + k + '/' + t.id + '"><span class="num">' + k + '.' + (j + 1) + '</span><span class="nm">' + inl(shortName(t)) + ' <b class="st">' + stars(yearsOf(t).length) + '</b></span><i>' + pDone(t.items) + '/' + n + '</i></a>';
          if (act) t.items.forEach(function (it, i) { var m = mem.marks['p:' + it.id]; html += '<a class="ql pqq' + (hp[3] === it.id ? ' on' : '') + '" href="#/p/' + k + '/' + t.id + '/' + it.id + '"><span class="num">' + (m === 'ok' ? '&#10003;' : m === 'redo' ? '&#8635;' : '&#9675;') + '</span><span class="nm">' + (n > 1 && i === 0 ? 'Worked' : 'Your turn') + ' · ' + esc(it.refs[0]) + '</span></a>'; });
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
      var S = SSD.stages[s], ls = lessonsOf(s), open = hash.indexOf('#/l/' + s + '.') === 0 || hash === '#/s/' + s || hash === '#/qf/' + s;
      var dn = ls.filter(function (L) { return mem.done[L.id]; }).length;
      html += '<details class="c' + s + '"' + (open ? ' open' : '') + '><summary><span>Stage ' + s + '</span> ' + esc(S.title) + '<em>' + dn + '/' + ls.length + '</em></summary><a class="ql ovw' + (hash === '#/s/' + s ? ' on' : '') + '" href="#/s/' + s + '">Overview</a>';
      ls.forEach(function (L) {
        html += '<a class="ql' + (hash.indexOf('#/l/' + L.id + '/') === 0 || hash === '#/l/' + L.id ? ' on' : '') + '" href="#/l/' + L.id + '"><span class="num">' + esc(L.id) + '</span>' + inl(L.title) + (mem.done[L.id] ? '<i>&#10003;</i>' : '') + '</a>';
      });
      var nq = Object.keys(SSD.quicks).filter(function (k) { return SSD.quicks[k].stage === String(s); }).length;
      if (nq) html += '<a class="ql' + (hash === '#/qf/' + s ? ' on' : '') + '" href="#/qf/' + s + '"><span class="num">&#9889;</span>Quick-fire<i>' + nq + '</i></a>';
      html += '</details>';
    });
    navEl.innerHTML = html;
    var onEl = navEl.querySelector('.pnav .ql.on');
    if (onEl) { var r = onEl.getBoundingClientRect(), nr = navEl.getBoundingClientRect(); if (r.top < nr.top + 6 || r.bottom > nr.bottom - 6) navEl.scrollTop += r.top - nr.top - nr.height / 3; }
  }
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    document.querySelector('.app').classList.remove('navopen');
    if (p[0] === 'l') viewLesson(p[1], p[2] != null ? +p[2] : null);
    else if (p[0] === 's') viewStage(p[1]);
    else if (p[0] === 'rules') viewRules();
    else if (p[0] === 'formula') viewFormula();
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
    if (x.quick) { var q = SSD.quicks[x.quick]; if (!q) throw new Error('quick ' + x.quick); return { t: 'quick', ref: q.ref, q: q.q, a: q.a, why: q.why, options: q.options }; }
    if (x.imp) { var m = SSD.extras[x.imp]; if (!m) throw new Error('extra ' + x.imp); return { t: 'tut', ref: m.ref, q: m.q, fig: m.fig, steps: m.steps, ans: m.ans }; }
    var it = findPast(x.past); if (!it) throw new Error('past ' + x.past);
    return { t: 'tut', ref: 'Past paper · ' + it.refs.join(' · ') + (it.marks ? ' · ' + it.marks + ' marks' : ''), q: it.q, fig: it.fig, steps: it.steps,
      ans: it.ans + (it.trap ? '\n\n**The marker said:** ' + it.trap : '') };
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
    main = document.querySelector('main'); navEl = document.querySelector('nav');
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
