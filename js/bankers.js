/* MOSFET Bankers: click-through spaced repetition for Stage 3.
   Engine + figure kit. Cards live in content/bankers3.js (BK.deck / BK.card). */
(function () {
  var BK = window.BK = { decks: [], cards: [], byId: {} };
  BK.deck = function (d) { BK.decks.push(d); };
  BK.card = function (c) {
    if (BK.byId[c.id]) throw new Error('duplicate card id ' + c.id);
    BK.byId[c.id] = c; BK.cards.push(c);
  };

  /* ------------------------------------------------------------ text */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tex(s, disp) {
    try { return katex.renderToString(s, { displayMode: !!disp, throwOnError: false }); }
    catch (e) { return esc(s); }
  }
  function inl(s) {
    var open = false; s = String(s).replace(/"/g, function () { open = !open; return open ? '\u201c' : '\u201d'; });
    var out = '', parts = String(s).split(/(\$\$[^$]+\$\$|\$[^$]+\$)/);
    parts.forEach(function (p) {
      if (/^\$\$/.test(p)) out += '<div class="bk-eq">' + tex(p.slice(2, -2), true) + '</div>';
      else if (/^\$/.test(p)) out += tex(p.slice(1, -1), false);
      else out += esc(p).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    });
    return out;
  }
  function md(s) {
    return String(s).split(/\n\n+/).map(function (blk) {
      var lines = blk.split('\n');
      if (lines.every(function (l) { return /^- /.test(l); }))
        return '<ul>' + lines.map(function (l) { return '<li>' + inl(l.slice(2)) + '</li>'; }).join('') + '</ul>';
      return '<p>' + inl(lines.join(' ')) + '</p>';
    }).join('');
  }
  BK.md = md; BK.inl = inl;

  /* ------------------------------------------------------------ figure kit */
  var INK = '#141414', EL = '#1f4fbf', HO = '#c62828', MUTE = '#777';
  /* label with real subscripts: "V_{GS}" or "n^{+}" */
  function lab(x, y, s, o) {
    o = o || {};
    var out = '', re = /([_^])\{([^}]*)\}/g, last = 0, m;
    while ((m = re.exec(s))) {
      out += esc(s.slice(last, m.index));
      var dy = m[1] === '_' ? 4 : -6;
      out += '<tspan dy="' + dy + '" font-size="72%">' + esc(m[2]) + '</tspan><tspan dy="' + (-dy) + '">&#8203;</tspan>';
      last = re.lastIndex;
    }
    out += esc(s.slice(last));
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" fill="' + (o.c || INK) + '"' +
      (o.i ? ' font-style="italic"' : '') + (o.b ? ' font-weight="700"' : '') + (o.s ? ' font-size="' + o.s + '"' : '') + '>' + out + '</text>';
  }
  function line(x1, y1, x2, y2, o) {
    o = o || {};
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (o.c || INK) + '" stroke-width="' + (o.w || 1.6) + '"' +
      (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + (o.arrow ? ' marker-end="url(#bkar' + (o.c === EL ? 'b' : o.c === HO ? 'r' : '') + ')"' : '') + '/>';
  }
  function path(d, o) {
    o = o || {};
    return '<path d="' + d + '" fill="' + (o.f || 'none') + '" stroke="' + (o.c || INK) + '" stroke-width="' + (o.w || 1.8) + '"' + (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + '/>';
  }
  function svg(w, h, body) {
    function mk(id, c) { return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + c + '"/></marker>'; }
    return '<svg class="bk-fig" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" xmlns="http://www.w3.org/2000/svg" font-size="14"><defs>' +
      mk('bkar', INK) + mk('bkarb', EL) + mk('bkarr', HO) + '</defs>' + body + '</svg>';
  }
  var F = BK.F = {};

  /* Cross section. o: p (p-channel), ch: none|uniform|taper|pinch, dep: 'drain'|'source'|'even', vg, vd, nolab */
  F.xsec = function (o) {
    o = o || {};
    var sd = o.p ? 'p^{+}' : 'n^{+}', sub = o.p ? 'n' : 'p', cc = o.p ? HO : EL, b = '';
    b += '<rect x="40" y="80" width="280" height="100" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>';
    if (o.dep) {
      var ws = o.dep === 'source' ? 20 : 9, wd = o.dep === 'drain' ? 20 : 9;
      b += path('M40,' + (115 + ws) + ' L' + (110 + ws) + ',' + (115 + ws) + ' L' + (110 + ws) + ',96 L' + (250 - wd) + ',96 L' + (250 - wd) + ',' + (115 + wd) + ' L320,' + (115 + wd),
        { d: '5 4', c: MUTE, w: 1.4 });
      b += lab(180, 110, 'depletion region', { s: 11.5, c: MUTE });
    }
    b += '<rect x="40" y="80" width="70" height="35" fill="#f1f1f1" stroke="' + INK + '" stroke-width="1.6"/>';
    b += '<rect x="250" y="80" width="70" height="35" fill="#f1f1f1" stroke="' + INK + '" stroke-width="1.6"/>';
    b += '<rect x="110" y="66" width="140" height="14" fill="#d9d9d9" stroke="' + INK + '" stroke-width="1.2"/>';
    b += '<rect x="110" y="52" width="140" height="14" fill="' + INK + '"/>';
    if (o.ch === 'uniform') b += '<polygon points="110,80 250,80 250,88 110,88" fill="' + cc + '" opacity=".75"/>';
    if (o.ch === 'taper') b += '<polygon points="110,80 250,80 250,83 110,91" fill="' + cc + '" opacity=".75"/>';
    if (o.ch === 'pinch') b += '<polygon points="110,80 228,80 110,91" fill="' + cc + '" opacity=".75"/>';
    if (!o.nolab) { b += lab(75, 103, sd); b += lab(285, 103, sd); b += lab(180, 150, sub + '-Si substrate'); }
    b += line(75, 80, 75, 40) + line(180, 52, 180, 30) + line(285, 80, 285, 40) + line(180, 180, 180, 196);
    b += lab(75, 34, 'S', { b: 1 }) + lab(180, 24, 'G', { b: 1 }) + lab(285, 34, 'D', { b: 1 }) + lab(195, 199, 'B', { b: 1, a: 'start' });
    if (o.vg) b += lab(200, 24, o.vg, { a: 'start', s: 12.5 });
    if (o.vd) b += lab(297, 34, o.vd, { a: 'start', s: 12.5 });
    if (o.vs) b += lab(63, 34, o.vs, { a: 'end', s: 12.5 });
    return svg(380, 206, b);
  };

  /* Band diagram, gate -> oxide -> p-Si. o.b = bend at surface in px (+ = down), o.v = gate E_F shift in px (+ = down = positive V_G) */
  F.gb = function (o) {
    o = o || {};
    var bnd = o.b || 0, v = o.v || 0, d = v - bnd, x0 = 150, w = 78, Ec = 80, EF = 130, Ev = 142, off = 38, b = '';
    function curve(y0) {
      var p = 'M' + x0 + ',' + (y0 + bnd);
      for (var i = 1; i <= 16; i++) { var t = i / 16; p += ' L' + (x0 + w * t).toFixed(1) + ',' + (y0 + bnd * (1 - t) * (1 - t)).toFixed(1); }
      return p + ' L330,' + y0;
    }
    b += line(100, 20, 100, 250, { d: '2 4', c: '#bbb', w: 1 }) + line(150, 20, 150, 250, { d: '2 4', c: '#bbb', w: 1 });
    b += lab(62, 16, 'gate', { s: 12.5, c: MUTE }) + lab(125, 16, 'oxide', { s: 12.5, c: MUTE }) + lab(245, 16, 'p-Si', { s: 12.5, c: MUTE });
    b += path(curve(Ec)) + path(curve(Ev));
    b += line(x0, EF, 330, EF, { d: '6 4', w: 1.3 });
    b += lab(336, Ec + 4, 'E_{C}', { a: 'start' }) + lab(336, EF + 2, 'E_{F}', { a: 'start' }) + lab(336, Ev + 12, 'E_{V}', { a: 'start' });
    /* oxide bands */
    var cs = Ec + bnd - off, vs = Ev + bnd + off;
    b += path('M100,' + (cs + d) + ' L150,' + cs) + path('M100,' + (vs + d) + ' L150,' + vs);
    b += line(150, cs, 150, Ec + bnd, { w: 1.2 }) + line(150, vs, 150, Ev + bnd, { w: 1.2 });
    /* gate Fermi level */
    b += line(28, EF + v, 100, EF + v, { w: 2 }) + lab(24, EF + v + 4, 'E_{Fm}', { a: 'end', s: 12.5 });
    b += line(100, cs + d, 100, EF + v, { w: 1.2 }) + line(100, vs + d, 100, EF + v, { w: 1.2 });
    if (o.showV && v) {
      b += line(50, EF, 50, EF + v, { arrow: 1, w: 1.2 }) + line(34, EF, 100, EF, { d: '3 3', w: 1, c: MUTE });
      b += lab(56, EF + v / 2 + 4, o.showV, { a: 'start', s: 12.5 });
    }
    if (o.car) for (var i = 0; i < 4; i++) {
      var t = (4 + i * 7) / w, yb = (o.car === 'e' ? Ec : Ev) + bnd * (1 - t) * (1 - t);
      b += '<circle cx="' + (x0 + 4 + i * 7) + '" cy="' + (yb + (o.car === 'e' ? -5 : 5)).toFixed(1) + '" r="2.6" fill="' + (o.car === 'e' ? EL : '#fff') + '" stroke="' + (o.car === 'e' ? EL : HO) + '" stroke-width="1.4"/>';
    }
    if (o.field) {
      var l2r = o.field === 'toSemi';
      b += line(l2r ? 108 : 205, 40, l2r ? 205 : 108, 40, { arrow: 1, c: MUTE }) + lab(215, 44, 'field', { a: 'start', s: 12, c: MUTE });
    }
    return svg(380, 262, b);
  };

  /* Output characteristic. o: clm, p (third quadrant), ab (label regions A,B), mark (dashed at saturation), family */
  F.iv = function (o) {
    o = o || {};
    var b = '', ox = o.p ? 300 : 50, oy = o.p ? 52 : 180, sx = o.p ? -1 : 1, sy = o.p ? -1 : 1;
    function X(u) { return ox + sx * u; } function Y(u) { return oy - sy * u; }
    if (o.p) {
      b += line(30, oy, 335, oy, { arrow: 1, w: 1.3 }) + line(ox, 212, ox, 14, { arrow: 1, w: 1.3 });
      b += lab(337, oy + 18, 'V_{DS}', { a: 'end' }) + lab(ox - 8, 24, 'I_{DS}', { a: 'end' }) + lab(ox + 6, oy - 6, '0', { a: 'start', s: 12, c: MUTE });
    } else {
      b += line(X(-10), oy, X(260), oy, { arrow: 1, w: 1.3 }) + line(ox, Y(-10), ox, Y(150), { arrow: 1, w: 1.3 });
      b += lab(X(262), oy + 18, 'V_{DS}', { a: 'end' }) + lab(ox - 8, Y(150) + 4, 'I_{DS}', { a: 'end' });
    }
    var list = o.family ? [[60, 40], [95, 80], [125, 125]] : [[90, 105]];
    list.forEach(function (c, k) {
      var xs = c[0], ys = c[1], p = 'M' + X(0) + ',' + Y(0);
      for (var i = 1; i <= 20; i++) { var t = i / 20; p += ' L' + X(xs * t).toFixed(1) + ',' + Y(ys * (2 * t - t * t)).toFixed(1); }
      p += ' L' + X(250) + ',' + Y(ys + (o.clm ? (250 - xs) * 0.11 : 0)).toFixed(1);
      b += path(p, { w: 2 });
      if (o.family) b += lab(X(254), Y(ys) + 4, 'V_{GS' + (k + 1) + '}', { a: o.p ? 'end' : 'start', s: 12 });
      if (o.mark && !o.family) {
        b += line(X(xs), oy, X(xs), Y(ys), { d: '4 4', w: 1.1, c: MUTE }) + line(ox, Y(ys), X(xs), Y(ys), { d: '4 4', w: 1.1, c: MUTE });
        if (o.mark !== true) b += lab(X(xs), oy + (o.p ? -8 : 18), o.mark, { s: 12.5 });
      }
      if (o.ab && !o.family) { b += lab(X(xs * 0.45), Y(ys + 22), 'A', { b: 1, s: 17, c: EL }); b += lab(X(xs + 80), Y(ys + 16), 'B', { b: 1, s: 17, c: EL }); b += line(X(xs), oy, X(xs), Y(140), { d: '4 4', w: 1.1, c: MUTE }); }
    });
    if (o.family) { var q = 'M' + X(0) + ',' + Y(0); [[60, 40], [95, 80], [125, 125], [140, 150]].forEach(function (c) { q += ' L' + X(c[0]) + ',' + Y(c[1]); }); b += path(q, { d: '5 4', w: 1.1, c: MUTE }); }
    return svg(360, 220, b);
  };

  /* Transfer characteristic I_DS vs V_GS. o.vth: +1 or -1 (side of the axis), o.p: p-channel (curve goes left and down), o.lin */
  F.tr = function (o) {
    o = o || {};
    var b = '', ox = 170, oy = o.p ? 60 : 160, vx = ox + (o.vth > 0 ? 45 : -45), dir = o.p ? -1 : 1;
    b += line(30, oy, 320, oy, { arrow: 1, w: 1.3 }) + line(ox, 205, ox, 22, { arrow: 1, w: 1.3 });
    b += lab(322, oy + (o.p ? -12 : 18), 'V_{GS}', { a: 'end' }) + lab(ox + 8, 30, 'I_{DS}', { a: 'start' });
    var p = 'M' + vx + ',' + oy;
    for (var i = 1; i <= 20; i++) { var t = i / 20, u = 95 * t; p += ' L' + (vx + dir * u).toFixed(1) + ',' + (oy - dir * (o.lin ? 110 * t : 120 * t * t)).toFixed(1); }
    b += path(p, { w: 2 });
    b += line(vx, oy - 5, vx, oy + 5, { w: 1.4 });
    if (!o.nolab) b += lab(vx, oy + (o.p ? -10 : 20), 'V_{th}', { s: 13 });
    b += lab(ox - 6, oy + (o.p ? -6 : 16), '0', { a: 'end', s: 12, c: MUTE });
    return svg(350, 220, b);
  };

  /* C-V curve. o.sub: 'p' (high on the left) or 'n' (high on the right). o.x1,o.x2: where the fall starts and ends (px from origin). o.t1,o.t2 labels */
  F.cv = function (o) {
    o = o || {};
    var b = '', ox = 170, oy = 180, hi = 60, lo = 135, x1 = ox + (o.x1 === undefined ? 0 : o.x1), x2 = ox + (o.x2 === undefined ? 60 : o.x2);
    b += line(25, oy, 325, oy, { arrow: 1, w: 1.3 }) + line(ox, 195, ox, 25, { arrow: 1, w: 1.3 });
    b += lab(327, oy + 18, 'V_{GS}', { a: 'end' }) + lab(ox + 8, 30, 'C', { a: 'start', i: 1 });
    var L = Math.min(x1, x2), R = Math.max(x1, x2), yl = o.sub === 'n' ? lo : hi, yr = o.sub === 'n' ? hi : lo;
    b += path('M35,' + yl + ' L' + L + ',' + yl + ' C' + (L + (R - L) * 0.5) + ',' + yl + ' ' + (L + (R - L) * 0.5) + ',' + yr + ' ' + R + ',' + yr + ' L310,' + yr, { w: 2 });
    if (!o.nolab) {
      b += lab(o.sub === 'n' ? 312 : 33, hi - 8, 'C_{max}', { a: o.sub === 'n' ? 'end' : 'start', s: 13 });
      b += lab(o.sub === 'n' ? 33 : 312, lo - 8, 'C_{min}', { a: o.sub === 'n' ? 'start' : 'end', s: 13 });
    }
    if (o.t1) { b += line(x1, oy - 5, x1, oy + 5, { w: 1.4 }) + lab(x1, oy + 20, o.t1, { s: 13 }) + line(x1, oy, x1, o.sub === 'n' ? (x1 < x2 ? lo : hi) : (x1 < x2 ? hi : lo), { d: '3 4', w: 1, c: MUTE }); }
    if (o.t2) { b += line(x2, oy - 5, x2, oy + 5, { w: 1.4 }) + lab(x2, oy + 20, o.t2, { s: 13 }) + line(x2, oy, x2, o.sub === 'n' ? (x2 > x1 ? hi : lo) : (x2 > x1 ? lo : hi), { d: '3 4', w: 1, c: MUTE }); }
    b += lab(ox - 6, oy + 16, '0', { a: 'end', s: 12, c: MUTE });
    return svg(350, 215, b);
  };

  /* Band diagram source -> channel -> drain of an nMOS. o.h barrier height px, o.vd drain shift px */
  F.sd = function (o) {
    o = o || {};
    var h = o.h === undefined ? 55 : o.h, vd = o.vd || 0, b = '', y0 = 105;
    function band(off) {
      var a = y0 + off, t = y0 + off - h, e = y0 + off + vd;
      return 'M30,' + a + ' L95,' + a + ' C115,' + a + ' 110,' + t + ' 130,' + t + ' L220,' + (t + vd * 0.25) + ' C240,' + (t + vd * 0.25) + ' 235,' + e + ' 255,' + e + ' L325,' + e;
    }
    b += path(band(0)) + path(band(62));
    b += line(30, y0 - 8, 100, y0 - 8, { d: '6 4', w: 1.3 }) + line(250, y0 - 8 + vd, 325, y0 - 8 + vd, { d: '6 4', w: 1.3 });
    b += lab(62, 22, 'source n^{+}', { s: 12.5, c: MUTE }) + lab(175, 22, 'channel (p)', { s: 12.5, c: MUTE }) + lab(290, 22, 'drain n^{+}', { s: 12.5, c: MUTE });
    b += lab(331, y0 + vd + 4, 'E_{C}', { a: 'start' }) + lab(331, y0 + 62 + vd + 6, 'E_{V}', { a: 'start' }) + lab(26, y0 - 4, 'E_{F}', { a: 'end', s: 12.5 });
    if (o.barrier && h > 6) { b += line(100, y0, 190, y0, { d: '3 3', w: 1, c: EL }) + line(175, y0, 175, y0 - h + 1, { arrow: 1, w: 1.1, c: EL }) + (h > 30 ? lab(169, y0 - h / 2 + 4, 'barrier', { a: 'end', s: 12, c: EL }) : lab(181, y0 + 14, 'barrier', { a: 'start', s: 12, c: EL })); }
    if (o.dots) for (var i = 0; i < 4; i++) b += '<circle cx="' + (45 + i * 13) + '" cy="' + (y0 - 5) + '" r="3.2" fill="' + EL + '"/>';
    return svg(370, 60 + 150 + Math.max(0, vd), b);
  };

  /* g_m,sat against V_GS: a straight line (tutorial 3 Q8) */
  F.gml = function () {
    var b = '', ox = 50, oy = 170;
    b += line(ox, oy, 320, oy, { arrow: 1, w: 1.3 }) + line(ox, oy, ox, 22, { arrow: 1, w: 1.3 });
    b += lab(322, oy + 30, 'V_{GS} (V)', { a: 'end' }) + lab(ox + 8, 28, 'g_{m}^{sat} (S)', { a: 'start' });
    for (var i = 1; i <= 4; i++) { b += line(ox + i * 60, oy - 4, ox + i * 60, oy + 4, { w: 1.1 }) + lab(ox + i * 60, oy + 18, String(i), { s: 12 }); }
    [0.5, 1].forEach(function (g) { b += line(ox - 4, oy - g * 120, ox + 4, oy - g * 120, { w: 1.1 }) + lab(ox - 8, oy - g * 120 + 4, String(g), { a: 'end', s: 12 }); });
    b += path('M' + (ox + 60) + ',' + oy + ' L' + (ox + 180) + ',' + (oy - 120), { w: 2 });
    b += line(ox + 180, oy, ox + 180, oy - 120, { d: '3 4', w: 1, c: MUTE }) + line(ox, oy - 120, ox + 180, oy - 120, { d: '3 4', w: 1, c: MUTE });
    return svg(350, 205, b);
  };

  /* ------------------------------------------------------------ memory (spaced repetition) */
  var KEY = 'ssd-bankers-v1', DAY = 864e5, GAP = [0, 1, 2, 4, 7];
  var mem = {};
  try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { mem = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* private mode: keep in memory */ } }
  function st(id) { return mem[id]; }
  function graded(c) { return c.t !== 'info'; }
  function isDue(c, now) { var s = st(c.id); return s && s.due <= now; }
  function isNew(c) { return !st(c.id); }
  function deckCards(did) { return BK.cards.filter(function (c) { return c.d === did; }); }
  function stats(cards) {
    var now = Date.now(), r = { n: 0, fresh: 0, due: 0, ok: 0, weak: 0 };
    cards.forEach(function (c) {
      if (!graded(c)) return; r.n++;
      var s = st(c.id);
      if (!s) r.fresh++; else { if (s.due <= now) r.due++; if (s.b >= 1 && s.due > now) r.ok++; if (s.w > 0 && s.b <= 1) r.weak++; }
    });
    return r;
  }

  /* ------------------------------------------------------------ session */
  var main, S = null;
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* mode: 'learn' (due + new, in teaching order) | 'cram' (everything, shuffled) | 'weak' */
  function build(did, mode) {
    var now = Date.now(), pool = did ? deckCards(did) : BK.cards, q = [];
    if (mode === 'cram') q = shuffle(pool.filter(graded));
    else if (mode === 'weak') q = shuffle(pool.filter(function (c) { var s = st(c.id); return graded(c) && s && s.w > 0 && s.b <= 1; }));
    else {
      var due = shuffle(pool.filter(function (c) { return graded(c) && isDue(c, now); }));
      var fresh = [], seenIntro = {};
      pool.forEach(function (c) {
        if (c.t === 'info') { seenIntro[c.d] = c; return; }
        if (isNew(c)) { if (seenIntro[c.d]) { fresh.push(seenIntro[c.d]); seenIntro[c.d] = null; } fresh.push(c); }
      });
      q = due.concat(fresh);
    }
    return q;
  }
  function start(did, mode) {
    var q = build(did, mode);
    if (!q.length) { home('Nothing to do there right now. Try **Cram** to go through every card again.'); return; }
    S = { q: q, i: 0, total: q.filter(graded).length, right: 0, wrong: 0, missed: {}, firstTry: {}, did: did, mode: mode };
    show();
  }

  function rate(c, ok) {
    var now = Date.now(), s = mem[c.id] || (mem[c.id] = { b: 0, due: now, n: 0, w: 0 });
    s.n++;
    if (ok) {
      if (S.missed[c.id]) { s.b = 1; s.due = now + DAY; }          /* missed earlier this session, now right: back tomorrow */
      else if (S.mode === 'learn' || s.due <= now) { s.b = Math.min(s.b + 1, 4); s.due = now + GAP[s.b] * DAY; }
      if (S.firstTry[c.id] === undefined) { S.firstTry[c.id] = true; S.right++; }
    } else {
      s.w++; s.b = 0; s.due = now;
      if (S.firstTry[c.id] === undefined) { S.firstTry[c.id] = false; S.wrong++; }
      S.missed[c.id] = true;
      S.q.splice(Math.min(S.i + 4, S.q.length), 0, c);                /* comes back 3 cards later */
    }
    save();
  }

  function figOf(f) { return typeof f === 'function' ? f() : f; }

  function show() {
    window.scrollTo(0, 0);
    if (S.i >= S.q.length) return done();
    var c = S.q[S.i], deck = BK.decks.filter(function (d) { return d.id === c.d; })[0];
    main.innerHTML = '';
    var doneN = Object.keys(S.firstTry).length;
    var top = h('div', 'bk-top');
    top.appendChild(h('a', 'bk-x', '&larr; Decks')).href = '#';
    top.appendChild(h('div', 'bk-prog', '<i style="width:' + (100 * doneN / Math.max(1, S.total)) + '%"></i>'));
    top.appendChild(h('span', 'bk-count', doneN + ' / ' + S.total + (S.wrong ? ' &nbsp;<b class="bad">' + S.wrong + ' missed</b>' : '')));
    main.appendChild(top);
    top.firstChild.onclick = function (e) { e.preventDefault(); S = null; home(); };

    var card = h('div', 'bk-card');
    card.appendChild(h('div', 'bk-tag', '<span class="sc">' + esc(deck.name) + '</span>' + (S.missed[c.id] ? '<span class="again">again</span>' : '') + (c.src ? '<span class="src">' + esc(c.src) + '</span>' : '')));
    main.appendChild(card);

    if (c.t === 'info') {
      card.appendChild(h('h2', '', 'The pattern'));
      card.appendChild(h('div', 'bk-info', md(c.q)));
      if (c.fig) card.appendChild(h('div', 'bk-figw', figOf(c.fig)));
      var go = h('button', 'b pri', 'Got it, start the cards &rarr;'); card.appendChild(h('p')).appendChild(go);
      go.onclick = next; S.key = function (k) { if (k === 'Enter' || k === ' ') next(); };
      return;
    }

    card.appendChild(h('div', 'bk-q', md(c.q)));
    if (c.fig) card.appendChild(h('div', 'bk-figw', figOf(c.fig)));
    var multi = c.t === 'pick', ans = multi ? c.a : [c.a];
    BK._cur = c;
    var order = c.o.map(function (_, i) { return i; });
    if (c.t !== 'yn' && !c.keep) order = shuffle(order);
    var hasFig = c.o.some(function (o) { return typeof o === 'object'; });
    var box = h('div', 'bk-opts' + (hasFig ? ' figs' : '')), btns = [], picked = {}, locked = false;
    if (multi) card.appendChild(h('div', 'bk-hint', 'Tick <b>every</b> one you would write down, then press Check.'));
    order.forEach(function (oi, k) {
      var o = c.o[oi], isObj = typeof o === 'object';
      var bt = h('button', 'bk-opt', '<kbd>' + (c.t === 'yn' ? (oi === 0 ? 'Y' : 'N') : (k + 1)) + '</kbd><span>' + (isObj ? figOf(o.fig) + (o.t ? '<em>' + inl(o.t) + '</em>' : '') : inl(o)) + '</span>');
      bt.onclick = function () {
        if (locked) return;
        if (multi) { picked[oi] = !picked[oi]; bt.classList.toggle('sel', !!picked[oi]); }
        else reveal([oi]);
      };
      bt.dataset.oi = oi; btns.push({ el: bt, oi: oi }); box.appendChild(bt);
    });
    card.appendChild(box);
    var foot = h('div', 'bk-foot'); card.appendChild(foot);
    if (multi) { var chk = h('button', 'b pri', 'Check'); foot.appendChild(chk); chk.onclick = function () { reveal(Object.keys(picked).filter(function (k) { return picked[k]; }).map(Number)); }; }

    function reveal(sel) {
      if (locked) return; locked = true;
      var ok = sel.length === ans.length && sel.every(function (x) { return ans.indexOf(x) >= 0; });
      btns.forEach(function (b) {
        var isA = ans.indexOf(b.oi) >= 0, isS = sel.indexOf(b.oi) >= 0;
        b.el.classList.remove('sel');
        if (isA) b.el.classList.add(isS || !multi ? 'right' : 'missed');
        else if (isS) b.el.classList.add('wrong');
        b.el.disabled = true;
      });
      rate(c, ok);
      foot.innerHTML = '';
      var v = h('div', 'bk-why ' + (ok ? 'ok' : 'no'));
      v.innerHTML = '<div class="verdict">' + (ok ? 'Correct.' : (multi ? 'Not quite. Green = should be ticked.' : 'Not this time.') + ' This card comes back in a few cards.') + '</div>' + md(c.why || '');
      if (c.figA) v.appendChild(h('div', 'bk-figw', figOf(c.figA)));
      foot.appendChild(v);
      var nx = h('button', 'b pri', 'Next &rarr;'); foot.appendChild(h('p')).appendChild(nx); nx.onclick = next;
      S.key = function (k) { if (k === 'Enter' || k === ' ' || k === 'ArrowRight') next(); };
      nx.focus({ preventScroll: true });
      v.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    S.key = function (k) {
      if (c.t === 'yn') { if (/^y$/i.test(k)) btns[0].el.click(); if (/^n$/i.test(k)) btns[1].el.click(); return; }
      var n = parseInt(k, 10);
      if (n >= 1 && n <= btns.length) btns[n - 1].el.click();
      if (multi && k === 'Enter') reveal(Object.keys(picked).filter(function (x) { return picked[x]; }).map(Number));
    };
  }
  function next() { S.i++; show(); }

  function done() {
    var missed = Object.keys(S.missed).map(function (id) { return BK.byId[id]; });
    main.innerHTML = '';
    var c = h('div', 'bk-card');
    c.appendChild(h('h2', '', 'Session done'));
    c.appendChild(h('p', 'bk-score', '<b>' + S.right + '</b> of ' + S.total + ' right first time.'));
    if (missed.length) {
      c.appendChild(h('p', '', 'These ' + missed.length + ' tripped you up. They are due again straight away, so the next session starts with them.'));
      var ul = h('ul', 'bk-missed');
      missed.forEach(function (m) { ul.appendChild(h('li', '', inl(m.q.split('\n\n')[0]) + ' <span class="ans">' + answerText(m) + '</span>')); });
      c.appendChild(ul);
    } else c.appendChild(h('p', '', 'Clean sheet. Cards you got right come back tomorrow, then after 2, 4 and 7 days.'));
    var p = h('p'), again = h('button', 'b pri', missed.length ? 'Redo the missed ones now' : 'Back to the decks'), back = h('button', 'b', 'Decks');
    p.appendChild(again); if (missed.length) p.appendChild(back); c.appendChild(p); main.appendChild(c);
    var did = S.did;
    again.onclick = function () { if (missed.length) start(did, 'learn'); else home(); };
    back.onclick = function () { home(); };
    S.key = function (k) { if (k === 'Enter') again.click(); };
  }

  function answerText(c) {
    var ans = c.t === 'pick' ? c.a : [c.a];
    return ans.map(function (i) { var o = c.o[i]; return typeof o === 'object' ? (o.t ? inl(o.t) : 'the figure shown') : inl(o); }).join(' &nbsp;+&nbsp; ');
  }

  /* ------------------------------------------------------------ home + sheet */
  function home(msg) {
    S = null; window.scrollTo(0, 0);
    main.innerHTML = '';
    var all = stats(BK.cards);
    var c = h('div', 'bk-card');
    c.appendChild(h('div', 'bk-tag', '<span class="sc">Stage 3 &middot; the MOSFET</span>'));
    c.appendChild(h('h1', '', 'MOSFET bankers'));
    c.appendChild(h('div', 'bk-lead', md('Click an answer, read one line, move on. Every card is something the **2014 to 2018 finals**, **Tutorial 3** or the **Chapter 3 slides** asked or stated.\n\nMiss a card and it comes back three cards later. Get it right and it comes back tomorrow, then after 2, 4 and 7 days.')));
    if (msg) c.appendChild(h('div', 'bk-msg', md(msg)));
    var row = h('p', 'bk-row');
    var go = h('button', 'b pri', all.due + all.fresh ? 'Start: ' + (all.due ? all.due + ' due' : '') + (all.due && all.fresh ? ' + ' : '') + (all.fresh ? all.fresh + ' new' : '') : 'All caught up');
    go.onclick = function () { start(null, 'learn'); }; row.appendChild(go);
    var cr = h('button', 'b', 'Cram all ' + all.n + ' (shuffled)'); cr.onclick = function () { start(null, 'cram'); }; row.appendChild(cr);
    if (all.weak) { var wk = h('button', 'b', 'Weak cards (' + all.weak + ')'); wk.onclick = function () { start(null, 'weak'); }; row.appendChild(wk); }
    c.appendChild(row);
    c.appendChild(h('div', 'bk-meter', '<i style="width:' + (100 * (all.n - all.fresh) / all.n) + '%"></i>'));
    c.appendChild(h('div', 'bk-small', (all.n - all.fresh) + ' of ' + all.n + ' cards seen &middot; ' + all.ok + ' holding &middot; ' + all.due + ' due now'));

    var tb = h('div', 'bk-decks');
    BK.decks.forEach(function (d, k) {
      var s = stats(deckCards(d.id)), r = h('div', 'bk-deck');
      r.appendChild(h('div', 'dn', '<b>' + (k + 1) + '. ' + esc(d.name) + '</b><span>' + inl(d.sub || '') + '</span>'));
      r.appendChild(h('div', 'dm', '<div class="bk-meter"><i style="width:' + (100 * (s.n - s.fresh) / s.n) + '%"></i></div><span>' + s.n + ' cards' + (s.due ? ' &middot; <b>' + s.due + ' due</b>' : '') + (s.fresh ? ' &middot; ' + s.fresh + ' new' : '') + '</span>'));
      var a = h('div', 'da'), b1 = h('button', 'b', s.due + s.fresh ? 'Learn' : 'Done'), b2 = h('button', 'b', 'Cram');
      b1.onclick = function () { start(d.id, 'learn'); }; b2.onclick = function () { start(d.id, 'cram'); };
      a.appendChild(b1); a.appendChild(b2); r.appendChild(a); tb.appendChild(r);
    });
    c.appendChild(tb);
    var lk = h('p', 'bk-small');
    var sh = h('a', '', 'All cards with answers on one page'); sh.href = '#sheet';
    var rs = h('a', '', 'Reset my progress'); rs.href = '#';
    rs.onclick = function (e) { e.preventDefault(); if (rs.dataset.sure) { mem = {}; save(); home(); } else { rs.dataset.sure = 1; rs.textContent = 'Click again to wipe all progress'; } };
    lk.appendChild(sh); lk.appendChild(document.createTextNode('  ·  ')); lk.appendChild(rs);
    lk.appendChild(document.createTextNode('  ·  Keys: 1 to 5 pick, Y / N, Enter for next'));
    c.appendChild(lk);
    main.appendChild(c);
  }

  function sheet() {
    S = null; main.innerHTML = '';
    var c = h('div', 'bk-card sheet');
    var bk = h('a', 'bk-x', '&larr; Decks'); bk.href = '#'; c.appendChild(bk);
    c.appendChild(h('h1', '', 'Every card, with its answer'));
    BK.decks.forEach(function (d, k) {
      c.appendChild(h('h2', '', (k + 1) + '. ' + esc(d.name)));
      deckCards(d.id).forEach(function (x) {
        if (x.t === 'info') { c.appendChild(h('div', 'bk-info', md(x.q))); return; }
        var r = h('div', 'bk-srow');
        r.appendChild(h('div', 'sq', md(x.q) + (x.fig ? '<div class="bk-figw">' + figOf(x.fig) + '</div>' : '')));
        var ans = x.t === 'pick' ? x.a : [x.a], a = '';
        ans.forEach(function (i) { var o = x.o[i]; a += '<div class="sa">' + (typeof o === 'object' ? figOf(o.fig) + (o.t ? inl(o.t) : '') : inl(o)) + '</div>'; });
        r.appendChild(h('div', 'sr', a + '<div class="sw">' + md(x.why || '') + '</div>' + (x.src ? '<span class="src">' + esc(x.src) + '</span>' : '')));
        c.appendChild(r);
      });
    });
    main.appendChild(c); window.scrollTo(0, 0);
  }

  function route() { if (location.hash === '#sheet') sheet(); else if (!S) home(); }
  BK.start = function () {
    main = document.getElementById('bk-main');
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (S && S.key) { if (e.key === ' ') e.preventDefault(); S.key(e.key); }
    });
    window.addEventListener('hashchange', route);
    route();
  };
  BK._test = { build: build, stats: stats, mem: function () { return mem; } };
})();
