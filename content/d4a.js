/* Stage 4, first half: figures and widgets for lessons 4.1 to 4.4.
   The BJT: what it is, why two junctions make a transistor, band diagrams in the four modes, minority carrier profiles.
   Message of the stage: nothing new, two Stage 2 diodes sharing a thin base. */
(function () {
  var F = SSD.figs, Wd = SSD.widgets;
  var kT = K.kT, ni = K.ni;

  /* ================= helpers ================= */
  function fillOf(t) { return t === 'n' ? 'f-n' : t === 'p' ? 'f-p' : 'f-i'; }
  // strip the outer <svg> of a kit figure so it can be placed inside another figure
  function inner(svg) { return svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
  function at(x, y, svg) { return '<g transform="translate(' + x + ',' + y + ')">' + inner(svg) + '</g>'; }
  function dot(x, y) { return K.circ(x, y, 3.6, 'h-k'); }

  /* a row of doped layers (the device drawn the way the slides draw it).
     o:{x,y,w,h, t:['n','p','n'], nm:['n^+','p','n'], fr:[..], dep:[[left,right],..] | false, nmY}
     returns {s, xs:[edges], mid:[centre of each neutral layer], y, h, yb, dep} */
  function bar(o) {
    var t = o.t, n = t.length, fr = o.fr || (n === 3 ? [1, 0.5, 1] : [1, 1]), tot = 0, xs = [o.x], h = o.h || 56, s = '', i;
    fr.forEach(function (f) { tot += f; });
    for (i = 0; i < n; i++) xs.push(xs[i] + o.w * fr[i] / tot);
    for (i = 0; i < n; i++) s += K.rect(xs[i], o.y, xs[i + 1] - xs[i], h, fillOf(t[i]));
    var dep = o.dep === false ? [] : (o.dep || (n === 3 ? [[5, 9], [9, 16]] : [[12, 12]]));
    dep.forEach(function (d, j) {
      if (d[0] + d[1]) s += K.rect(xs[j + 1] - d[0], o.y, d[0] + d[1], h, 'f-wh') + K.rect(xs[j + 1] - d[0], o.y, d[0] + d[1], h, 'f-dep') + K.rect(xs[j + 1] - d[0], o.y, d[0] + d[1], h, 'f-dep');
    });
    s += K.rect(o.x, o.y, o.w, h, 'k');
    for (i = 1; i < n; i++) s += K.line(xs[i], o.y, xs[i], o.y + h, 'th');
    var mid = [], ed = [];
    for (i = 0; i < n; i++) {
      var a = xs[i] + (i > 0 && dep[i - 1] ? dep[i - 1][1] : 0), b = xs[i + 1] - (i < n - 1 && dep[i] ? dep[i][0] : 0);
      mid.push((a + b) / 2); ed.push([a, b]);
    }
    if (o.nm) for (i = 0; i < n; i++) s += K.text(mid[i], o.y + (o.nmY || h / 2 + 6), o.nm[i], { a: 'middle', c: 'tb lg' });
    return { s: s, xs: xs, mid: mid, ed: ed, y: o.y, h: h, yb: o.y + h, ym: o.y + h / 2, dep: dep, x0: o.x, x1: o.x + o.w };
  }

  // battery in a horizontal wire at height y.  Long thin plate = +, short thick plate = −.
  function batt(x, y, plusLeft, label) {
    var L = plusLeft ? x - 4 : x + 4, S = plusLeft ? x + 4 : x - 4, s = '';
    s += K.line(L, y - 13, L, y + 13, 'k') + K.line(S, y - 7, S, y + 7, 'kk');
    s += K.text(L + (plusLeft ? -11 : 11), y - 6, '+', { a: 'middle', c: 'tb' }) + K.text(S + (plusLeft ? 11 : -11), y - 6, '−', { a: 'middle', c: 'tb' });
    if (label) s += K.text(x, y - 24, label, { a: 'middle', c: 'tpu tb' });
    return s;
  }
  // a current arrow sitting on a wire.  dir: 'r','l','u','d'
  function cur(x, y, dir, label, o) {
    o = o || {}; var d = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] }[dir], s = K.arrow(x - 11 * d[0], y - 11 * d[1], x + 11 * d[0], y + 11 * d[1], 'k', 8);
    if (label) s += d[1] === 0 ? K.text(x, y + (o.below ? 22 : -11), label, { a: 'middle', c: 'tb' }) : K.text(x + (o.left ? -9 : 9), y + 5, label, { a: o.left ? 'end' : 'start', c: 'tb' });
    return s;
  }

  /* a three-layer transistor with its two batteries: the common-base circuit of the slides.
     o:{type:'npn'|'pnp', x,y,w,h, rail, fr, dep, bE:'f'|'r', bC:'f'|'r', lead, vE:'V_{EB}', vC:'V_{BC}'}
     returns {bar, wires, batE, batC, B, xB, xl, xr, rail, x1, x2, cur(name)} */
  function cb(o) {
    var npn = o.type === 'npn', t = npn ? ['n', 'p', 'n'] : ['p', 'n', 'p'], nm = npn ? ['n^+', 'p', 'n'] : ['p^+', 'n', 'p'];
    var B = bar({ x: o.x, y: o.y, w: o.w, h: o.h, t: t, nm: o.nm === false ? null : nm, fr: o.fr, dep: o.dep, nmY: o.nmY });
    var rail = o.rail, lead = o.lead || 36, xl = o.x - lead, xr = o.x + o.w + lead, ym = B.ym, xB = B.mid[1];
    var x1 = (xl + xB) / 2, x2 = (xB + xr) / 2, R = { B: B, xB: xB, xl: xl, xr: xr, rail: rail, x1: x1, x2: x2, npn: npn };
    R.bar = B.s;
    R.wireE = K.path('M' + o.x + ' ' + ym + 'H' + xl + 'V' + rail + 'H' + (x1 - 4), 'k') + K.line(x1 + 4, rail, xB, rail, 'k');
    R.wireC = K.path('M' + (o.x + o.w) + ' ' + ym + 'H' + xr + 'V' + rail + 'H' + (x2 + 4), 'k') + K.line(x2 - 4, rail, xB, rail, 'k');
    R.wireB = K.line(xB, o.y, xB, rail, 'k') + dot(xB, rail);
    var bE = o.bE || 'f', bC = o.bC || 'r';
    R.batE = batt(x1, rail, npn ? bE === 'r' : bE === 'f', o.vE === undefined ? 'V_{EB}' : o.vE);
    R.batC = batt(x2, rail, npn ? bC === 'f' : bC === 'r', o.vC === undefined ? 'V_{BC}' : o.vC);
    // conventional currents in forward active mode
    var xa = (x1 + xB) / 2 + 4, xc = (xB + x2) / 2 - 4, yb = (o.y + rail) / 2 + 4;
    R.iE = cur(xa, rail, npn ? 'r' : 'l', 'I_E', { below: true });
    R.iC = cur(xc, rail, npn ? 'r' : 'l', 'I_C', { below: true });
    R.iB = cur(xB, yb, npn ? 'd' : 'u', 'I_B');
    return R;
  }

  // circuit symbol.  (x,y) is the middle of the base bar.  Arrow on the emitter: out for npn, in for pnp.
  function sym(x, y, type, o) {
    o = o || {}; var npn = type === 'npn', s = '';
    s += K.line(x - 36, y, x, y, 'k') + K.line(x, y - 21, x, y + 21, 'kk');
    s += K.path('M' + x + ' ' + (y - 9) + 'L' + (x + 28) + ' ' + (y - 29) + 'V' + (y - 54), 'k');
    s += K.line(x + 28, y + 29, x + 28, y + 54, 'k');
    s += npn ? K.arrow(x, y + 9, x + 28, y + 29, 'k', 8) : K.arrow(x + 28, y + 29, x + 1.5, y + 10, 'k', 8);
    if (o.labels !== false) s += K.text(x - 42, y + 5, 'B', { a: 'end', c: 'tb' }) + K.text(x + 36, y - 40, 'C', { c: 'tb' }) + K.text(x + 36, y + 50, 'E', { c: 'tb' });
    return s;
  }

  // the same transistor as a vertical stack (collector on top), drawn to match the symbol beside it
  function vstack(x, y, type, o) {
    o = o || {}; var npn = type === 'npn', w = 64, hC = 42, hB = 22, hE = 42, s = '';
    var tc = npn ? 'f-n' : 'f-p', tb = npn ? 'f-p' : 'f-n';
    s += K.rect(x, y, w, hC, tc) + K.rect(x, y + hC, w, hB, tb) + K.rect(x, y + hC + hB, w, hE, tc) + K.rect(x, y, w, hC + hB + hE, 'k');
    s += K.line(x, y + hC, x + w, y + hC, 'th') + K.line(x, y + hC + hB, x + w, y + hC + hB, 'th');
    s += K.text(x + w / 2, y + hC / 2 + 6, npn ? 'n' : 'p', { a: 'middle', c: 'tb lg' }) + K.text(x + w / 2, y + hC + hB / 2 + 6, npn ? 'p' : 'n', { a: 'middle', c: 'tb lg' }) + K.text(x + w / 2, y + hC + hB + hE / 2 + 6, npn ? 'n^+' : 'p^+', { a: 'middle', c: 'tb lg' });
    s += K.line(x + w / 2, y, x + w / 2, y - 26, 'k') + K.line(x + w / 2, y + hC + hB + hE, x + w / 2, y + hC + hB + hE + 26, 'k') + K.line(x, y + hC + hB / 2, x - 30, y + hC + hB / 2, 'k');
    s += K.text(x + w / 2 + 9, y - 12, 'C', { c: 'tb' }) + K.text(x + w / 2 + 9, y + hC + hB + hE + 22, 'E', { c: 'tb' }) + K.text(x - 36, y + hC + hB / 2 + 5, 'B', { a: 'end', c: 'tb' });
    return { s: s, yB: y + hC + hB / 2, yC: y, yE: y + hC + hB + hE, w: w };
  }

  /* ================= 4.1 The BJT: what it is ================= */

  F.s4a_name = function () {
    var W = 640, H = 252, s = '', cols = [[112, 'Bipolar'], [320, 'Junction'], [528, 'Transistor']];
    cols.forEach(function (c, k) {
      s += K.g(k + 1, K.rect(c[0] - 78, 20, 156, 40, 'f-w') + K.text(c[0], 47, c[1], { a: 'middle', c: 'tb lg' }) + K.arrow(c[0], 62, c[0], 92, 'og', 6));
    });
    s += K.g(1, K.el(86, 112) + K.text(96, 117, 'and') + K.ho(134, 112) + K.text(112, 142, 'both carriers matter:\nelectrons and holes', { a: 'middle' }));
    s += K.g(2, K.rect(280, 100, 38, 24, 'f-p') + K.rect(318, 100, 14, 24, 'f-n') + K.rect(332, 100, 38, 24, 'f-p') + K.rect(280, 100, 90, 24, 'th') + K.line(318, 100, 318, 124, 'th') + K.line(332, 100, 332, 124, 'th') +
      K.text(320, 146, 'made of two\npn junctions', { a: 'middle' }));
    s += K.g(3, '<g transform="translate(531,130) scale(0.62)">' + sym(0, 0, 'npn', { labels: false }) + '</g>');
    s += K.g(3, K.text(528, 190, '3 contacts: one controls the\ncurrent between the other two', { a: 'middle' }));
    s += K.g(4, K.text(W / 2, 240, 'The control is a current into the middle contact: the base.', { a: 'middle', c: 'nt' }));
    return K.svg(W, H, s, { label: 'What the words bipolar junction transistor mean' });
  };

  F.s4a_layers = function () {
    var W = 640, H = 318, s = '';
    var B = bar({ x: 120, y: 118, w: 400, h: 72, t: ['n', 'p', 'n'], nm: ['n^+', 'p', 'n'], fr: [1, 0.42, 1.25], dep: false });
    s += K.g(1, K.text(W / 2, 20, 'An npn transistor', { a: 'middle', c: 'tb' }) + B.s);
    s += K.g(2, K.text(W / 2, 50, 'two pn junctions, each one from Stage 2', { a: 'middle', c: 'nt' }) +
      K.note(B.xs[1] - 26, 84, 'emitter-base junction', { a: 'end', to: [B.xs[1], 114], from: [B.xs[1] - 22, 88] }) +
      K.note(B.xs[2] + 26, 84, 'base-collector junction', { to: [B.xs[2], 114], from: [B.xs[2] + 22, 88] }));
    var nm = [['E', 'emitter', 'sends carriers out'], ['B', 'base', 'the control'], ['C', 'collector', 'collects them']];
    var g3 = '';
    nm.forEach(function (m, k) {
      var x = B.mid[k];
      g3 += K.line(x, 190, x, 214, 'k') + K.circ(x, 218, 4, 'f-w') + K.text(x, 242, m[0] + ': ' + m[1], { a: 'middle', c: 'tb' }) + K.text(x, 260, m[2], { a: 'middle', c: 'tm sm' });
    });
    s += K.g(3, g3);
    s += K.g(4, K.text(B.mid[0], 286, 'heavily doped (n^+)', { a: 'middle', c: 'tpu' }) + K.text(B.mid[2], 286, 'lightly doped', { a: 'middle', c: 'tpu' }) +
      K.text(B.mid[1], 308, 'lightly doped and THIN', { a: 'middle', c: 'tpu tb' }) + K.line(B.mid[1], 292, B.mid[1], 268, 'pu'));
    return K.svg(W, H, s, { label: 'The three layers, two junctions and three contacts of an npn transistor' });
  };

  F.s4a_types = function () {
    var W = 640, H = 300, s = '';
    [['npn', 40, 1], ['pnp', 360, 3]].forEach(function (c) {
      var x = c[1], V = vstack(x + 50, 84, c[0]);
      s += K.g(c[2], K.text(x + 120, 24, c[0], { a: 'middle', c: 'tb lg' }) + V.s);
      s += K.g(c[2] + 1, sym(x + 190, V.yB, c[0]));
    });
    s += K.g(2, K.note(318, 262, 'arrow points OUT', { a: 'end', to: [252, 183], from: [262, 248] }));
    s += K.g(4, K.note(628, 262, 'arrow points IN', { a: 'end', to: [570, 180], from: [582, 248] }));
    s += K.g(3, K.text(W / 2, 54, 'swap every letter', { a: 'middle', c: 'nt' }) + K.arrow(278, 62, 362, 62, 'og', 6));
    s += K.g(4, K.text(W / 2, 292, 'The arrow is always on the emitter. It points from p to n: the way current flows.', { a: 'middle', c: 'tm sm' }));
    return K.svg(W, H, s, { label: 'npn and pnp transistors with their circuit symbols' });
  };

  // one symbol alone, for a quick check
  F.s4a_symQ = function (o) {
    o = o || {};
    return K.svg(200, 150, sym(90, 76, o.type || 'pnp', { labels: false }), { label: 'A transistor symbol' });
  };

  F.s4a_planar = function (o) {
    o = o || {};
    var W = 640, H = 336, s = '', ys = 110, x0 = 176, x1 = 632, yb = 290;
    var base = 'M226 ' + ys + 'V196Q226 222 252 222H494Q520 222 520 196V' + ys + 'Z', emit = 'M262 ' + ys + 'V166Q262 186 282 186H394Q414 186 414 166V' + ys + 'Z';
    s += K.g(1, K.rect(x0, ys, x1 - x0, yb - ys, 'f-n') + K.rect(x0, ys, x1 - x0, yb - ys, 'k') + K.text(576, 250, 'n', { a: 'middle', c: 'tb lg' }) + K.text(576, 270, 'collector', { a: 'middle', c: 'sm' }));
    s += K.g(2, K.path(base, 'f-wh') + K.path(base, 'f-p') + K.path(base, 'k') + K.text(468, 160, 'p', { a: 'middle', c: 'tb lg' }) + K.text(468, 180, 'base', { a: 'middle', c: 'sm' }));
    s += K.g(3, K.path(emit, 'f-wh') + K.path(emit, 'f-n') + K.path(emit, 'k') + K.text(338, 144, 'n^+', { a: 'middle', c: 'tb lg' }) + K.text(338, 164, 'emitter', { a: 'middle', c: 'sm' }));
    var con = '';
    [[338, 'E'], [468, 'B'], [576, 'C']].forEach(function (c) {
      con += K.rect(c[0] - 22, ys - 12, 44, 12, 'f-metal') + K.rect(c[0] - 22, ys - 12, 44, 12, 'th') + K.line(c[0], ys - 12, c[0], ys - 44, 'k') + K.circ(c[0], ys - 48, 4, 'f-w') + K.text(c[0], ys - 60, c[1], { a: 'middle', c: 'tb lg' });
    });
    s += K.g(4, con + K.note(6, 62, 'all 3 metal contacts\nare on the top', { to: [314, ys - 7], from: [150, 70] }));
    s += K.g(5, K.rect(270, ys + 6, 36, 168, 'og') + K.note(6, 228, 'the transistor is\nthis column, top\nto bottom: n^+, p, n', { to: [268, 250], from: [146, 240] }) +
      K.darrow(396, 187, 396, 221, 'pu') + K.text(404, 210, 'W', { c: 'tpu tb' }) + K.note(W - 8, 326, 'the base is thin under the emitter: width W', { a: 'end', to: [399, 216], from: [420, 312] }));
    return K.svg(W, H, s, { label: 'Cross-section of a planar npn transistor' });
  };

  /* MOSFET beside BJT: same n-p-n layers, different control. */
  function mosPanel() {
    var W = 330, H = 330, s = '', y = 132, yb = 206;
    s += K.text(W / 2, 24, 'MOSFET', { a: 'middle', c: 'tb lg' });
    var g1 = K.rect(24, y, 282, yb - y, 'f-p') + K.rect(24, y, 84, 44, 'f-n') + K.rect(222, y, 84, 44, 'f-n') + K.rect(24, y, 282, yb - y, 'k') + K.path('M108 ' + y + 'V' + (y + 44) + 'H24', 'th') + K.path('M222 ' + y + 'V' + (y + 44) + 'H306', 'th');
    g1 += K.text(66, y + 28, 'n^+', { a: 'middle', c: 'tb lg' }) + K.text(264, y + 28, 'n^+', { a: 'middle', c: 'tb lg' }) + K.text(165, yb - 12, 'p', { a: 'middle', c: 'tb lg' });
    g1 += K.rect(100, y - 14, 130, 14, 'f-ox') + K.rect(100, y - 14, 130, 14, 'th') + K.rect(106, y - 32, 118, 18, 'f-metal') + K.rect(106, y - 32, 118, 18, 'th');
    [[60, 'S', y - 12], [165, 'G', y - 32], [270, 'D', y - 12]].forEach(function (c) {
      if (c[1] !== 'G') g1 += K.rect(c[0] - 18, y - 12, 36, 12, 'f-metal') + K.rect(c[0] - 18, y - 12, 36, 12, 'th');
      g1 += K.line(c[0], c[2], c[0], 62, 'k') + K.text(c[0], 54, c[1], { a: 'middle', c: 'tb lg' });
    });
    s += K.g(1, g1);
    var g2 = K.note(278, 98, 'oxide', { to: [226, y - 7], from: [282, 102] });
    [128, 165, 202].forEach(function (x) { g2 += K.arrow(x, y - 12, x, y + 9, 'gn', 5); });
    [118, 138, 158, 178, 198, 214].forEach(function (x) { g2 += K.el(x, y + 16, 3.6); });
    g2 += K.arrow(120, y + 30, 212, y + 30, 'bl', 6);
    g2 += K.text(16, 240, 'Control:', { c: 'tb' }) + K.text(92, 240, 'gate voltage, through a field') +
      K.text(16, 264, 'Gate:', { c: 'tb' }) + K.text(92, 264, 'insulated, no current goes in') +
      K.text(16, 288, 'Carriers:', { c: 'tb' }) + K.text(92, 288, 'majority carriers') +
      K.text(16, 312, 'They move by:', { c: 'tb' }) + K.text(128, 312, 'drift', { c: 'tbl tb' });
    s += K.g(2, g2);
    return K.svg(W, H, s, { label: 'MOSFET cross-section: insulated gate, drift of majority carriers' });
  }
  function bjtPanel() {
    var W = 330, H = 330, s = '', y = 132, yb = 206;
    s += K.text(W / 2, 24, 'BJT', { a: 'middle', c: 'tb lg' });
    var g1 = K.rect(24, y, 110, yb - y, 'f-n') + K.rect(134, y, 62, yb - y, 'f-p') + K.rect(196, y, 110, yb - y, 'f-n') + K.rect(24, y, 282, yb - y, 'k') + K.line(134, y, 134, yb, 'th') + K.line(196, y, 196, yb, 'th');
    g1 += K.text(79, yb - 12, 'n^+', { a: 'middle', c: 'tb lg' }) + K.text(165, yb - 12, 'p', { a: 'middle', c: 'tb lg' }) + K.text(251, yb - 12, 'n', { a: 'middle', c: 'tb lg' });
    [[79, 'E'], [165, 'B'], [251, 'C']].forEach(function (c) {
      g1 += K.rect(c[0] - 18, y - 12, 36, 12, 'f-metal') + K.rect(c[0] - 18, y - 12, 36, 12, 'th') + K.line(c[0], y - 12, c[0], 62, 'k') + K.text(c[0], 54, c[1], { a: 'middle', c: 'tb lg' });
    });
    s += K.g(1, g1);
    var g3 = K.note(258, 82, 'ohmic\ncontact', { to: [185, y - 7], from: [262, 104] });
    g3 += K.arrow(165, 70, 165, 108, 'k', 7) + K.text(156, 94, 'I_B', { a: 'end', c: 'tb' });
    [[142, 14], [150, 26], [160, 16], [172, 24], [184, 18]].forEach(function (p) { g3 += K.el(p[0], y + p[1], 3.6); });
    g3 += K.arrow(138, y + 40, 194, y + 40, 'bl', 6);
    g3 += K.text(16, 240, 'Control:', { c: 'tb' }) + K.text(92, 240, 'base current') +
      K.text(16, 264, 'Base:', { c: 'tb' }) + K.text(92, 264, 'ohmic contact, current goes in') +
      K.text(16, 288, 'Carriers:', { c: 'tb' }) + K.text(92, 288, 'minority carriers in the base') +
      K.text(16, 312, 'They move by:', { c: 'tb' }) + K.text(128, 312, 'diffusion', { c: 'tbl tb' });
    s += K.g(3, g3);
    return K.svg(W, H, s, { label: 'BJT drawn the same way: ohmic base contact, diffusion of minority carriers' });
  }
  // one SVG with two translated halves, so the see-card steps work across both
  F.s4a_vsMos = function () { return K.svg(676, 330, at(0, 0, mosPanel()) + at(346, 0, bjtPanel()) + K.line(338, 10, 338, 320, 'gd'), { label: 'MOSFET and BJT side by side' }); };

  // reader exercise: the two layer structures, with nothing given away
  F.s4a_layerCompare = function (o) {
    o = o || {};
    var W = 640, H = o.ans ? 268 : 226, s = '';
    var A = bar({ x: 120, y: 44, w: 400, h: 50, t: ['n', 'p', 'n'], nm: ['n^+', 'p', 'n^+'], fr: [1, 1.5, 1], dep: false });
    var Bq = bar({ x: 120, y: 150, w: 400, h: 50, t: ['n', 'p', 'n'], nm: ['n^+', 'p', 'n'], fr: [1, 0.36, 1.6], dep: false });
    s += K.text(120, 32, 'nMOS, no bias: source, channel region, drain', { c: 'tb' }) + A.s;
    s += K.text(A.mid[0], 112, 'source', { a: 'middle', c: 'sm tm' }) + K.text(A.mid[1], 112, 'under the gate', { a: 'middle', c: 'sm tm' }) + K.text(A.mid[2], 112, 'drain', { a: 'middle', c: 'sm tm' });
    s += K.text(120, 140, 'npn BJT: emitter, base, collector', { c: 'tb' }) + Bq.s;
    s += K.text(Bq.mid[0], 218, 'emitter', { a: 'middle', c: 'sm tm' }) + K.text(Bq.mid[1], 218, 'base', { a: 'middle', c: 'sm tm' }) + K.text(Bq.mid[2], 218, 'collector', { a: 'middle', c: 'sm tm' });
    if (o.ans) {
      s += K.note(Bq.mid[1], 250, '1: the middle layer is thin', { a: 'middle' }) + K.note(W - 8, 250, '2: the two ends are doped differently', { a: 'end' });
    }
    return K.svg(W, H, s, { label: 'Layer structure of an nMOS from source to drain, and of an npn BJT' });
  };

  /* forward active, common base (slide 3 layout).  o.type npn | pnp */
  F.s4a_on = function (o) {
    o = o || {};
    var type = o.type || 'npn', npn = type === 'npn', W = 640, H = 300, s = '';
    var C = cb({ type: type, x: 150, y: 150, w: 340, h: 64, rail: 78, fr: [1, 0.5, 1.1] }), B = C.B;
    s += K.g(1, K.text(W / 2, 20, (npn ? 'npn' : 'pnp') + ' transistor, switched ON', { a: 'middle', c: 'tb' }) + C.bar + C.wireB +
      K.text(B.mid[0], 236, 'E: emitter', { a: 'middle' }) + K.text(B.mid[1], 236, 'B: base', { a: 'middle' }) + K.text(B.mid[2], 236, 'C: collector', { a: 'middle' }));
    s += K.g(2, C.wireE + C.batE + K.text(C.x1, 118, 'forward', { a: 'middle', c: 'nt' }) + K.text(C.x1, 134, 'biased', { a: 'middle', c: 'nt' }));
    s += K.g(3, C.wireC + C.batC + K.text(C.x2, 118, 'reverse', { a: 'middle', c: 'nt' }) + K.text(C.x2, 134, 'biased', { a: 'middle', c: 'nt' }));
    s += K.g(4, C.iE + C.iC + C.iB + K.text(W / 2, 276, 'I_E = I_C + I_B', { a: 'middle', c: 'tb lg' }) + K.text(W / 2, 294, 'what goes in must come out', { a: 'middle', c: 'tm sm' }));
    return K.svg(W, H, s, { label: 'A ' + type + ' transistor in forward active mode with its two batteries and three currents' });
  };

  /* Tutorial 4 Q1: npn in forward active mode, principal electron and hole currents (official answer layout). */
  F.s4a_q1 = function (o) {
    o = o || {};
    var W = 640, H = 300, s = '', y = 104, h = 104;
    var B = bar({ x: 190, y: y, w: 280, h: h, t: ['n', 'p', 'n'], fr: [1, 0.55, 1.15], dep: false });
    var g1 = B.s + K.text(B.xs[0] + 16, y + 22, 'n^+', { c: 'tb lg' }) + K.text(B.mid[1], y + 22, 'p', { a: 'middle', c: 'tb lg' }) + K.text(B.xs[3] - 12, y + 22, 'n', { a: 'end', c: 'tb lg' });
    g1 += K.text(B.mid[0], y - 10, 'E', { a: 'middle', c: 'tb' }) + K.text(B.mid[1], y - 10, 'B', { a: 'middle', c: 'tb' }) + K.text(B.mid[2], y - 10, 'C', { a: 'middle', c: 'tb' });
    g1 += K.text(W / 2, 20, 'npn, forward active: EB junction forward biased, BC junction reverse biased', { a: 'middle', c: 'sm tm' });
    s += K.g(1, g1);
    // electrons move emitter -> collector
    var ye = y + 42, g2 = '';
    [B.xs[0] + 34, B.mid[1] - 8, B.xs[2] + 36].forEach(function (x) { g2 += K.el(x, ye); });
    g2 += K.path('M' + (B.xs[0] + 44) + ' ' + ye + 'H' + (B.xs[3] - 40), 'bld') + K.arrow(B.xs[3] - 44, ye, B.xs[3] - 26, ye, 'bl', 6);
    g2 += K.note(W - 6, 54, 'electrons MOVE this way:\ninjected, then collected', { a: 'end', to: [B.xs[2] + 62, ye - 5], from: [W - 120, 78] });
    s += K.g(2, g2);
    // electron current: opposite to the motion
    var yc = y + 66;
    s += K.g(3, K.arrow(B.xs[3] - 26, yc, B.xs[0] + 30, yc, 'bl', 8) + K.note(8, 54, 'electron CURRENT:\nthe opposite way', { to: [B.xs[0] + 56, yc - 5], from: [84, 78] }));
    // holes: base -> emitter, current the same way
    var yh = y + 88;
    s += K.g(4, K.ho(B.mid[1] + 6, yh) + K.arrow(B.mid[1] - 4, yh, B.xs[1] - 30, yh, 'rd', 7) +
      K.note(8, 262, 'hole current: holes escaping\nout of the base (small)', { to: [B.xs[1] - 14, yh + 6], from: [150, 246] }));
    // terminal currents
    var ym = y + h / 2, g5 = '';
    g5 += K.line(B.xs[0], ym, B.xs[0] - 70, ym, 'k') + K.arrow(B.xs[0] - 24, ym, B.xs[0] - 50, ym, 'k', 8) + K.text(B.xs[0] - 40, ym - 12, 'I_E', { a: 'middle', c: 'tb' });
    g5 += K.line(B.xs[3], ym, B.xs[3] + 70, ym, 'k') + K.arrow(B.xs[3] + 50, ym, B.xs[3] + 24, ym, 'k', 8) + K.text(B.xs[3] + 40, ym - 12, 'I_C', { a: 'middle', c: 'tb' });
    g5 += K.line(B.mid[1], y + h, B.mid[1], y + h + 62, 'k') + K.arrow(B.mid[1], y + h + 50, B.mid[1], y + h + 22, 'k', 8) + K.text(B.mid[1] + 10, y + h + 44, 'I_B', { c: 'tb' });
    g5 += K.text(W - 8, 262, 'I_E = I_C + I_B', { a: 'end', c: 'tb' });
    s += K.g(5, g5);
    return K.svg(W, H, s, { label: 'npn transistor in forward active mode with the electron current, hole current and terminal currents' });
  };

  /* carriers or currents: tap to see that an electron current arrow is opposite to the way electrons move */
  Wd.s4a_flow = function (host) {
    K.widget(host, {
      controls: [
        { id: 'type', type: 'choice', label: 'Transistor', options: [['npn', 'npn'], ['pnp', 'pnp']], value: 'npn' },
        { id: 'view', type: 'choice', label: 'Show', options: [['move', 'how the carriers move'], ['cur', 'the currents']], value: 'move' }
      ],
      draw: function (st) {
        var npn = st.type === 'npn', W = 640, H = 296, s = '';
        var C = cb({ type: st.type, x: 150, y: 138, w: 340, h: 96, rail: 66, fr: [1, 0.5, 1.1], nmY: 22 }), B = C.B;
        s += C.bar + C.wireB + C.wireE + C.wireC + C.batE + C.batC;
        s += K.text(B.mid[0], 256, 'emitter', { a: 'middle', c: 'sm tm' }) + K.text(B.mid[1], 256, 'base', { a: 'middle', c: 'sm tm' }) + K.text(B.mid[2], 256, 'collector', { a: 'middle', c: 'sm tm' });
        var y1 = B.y + 50, y2 = B.y + 78, main = npn ? 'bl' : 'rd', back = npn ? 'rd' : 'bl', xa = B.xs[0] + 18, xb = B.xs[3] - 18;
        var mk = npn ? K.el : K.ho, bk = npn ? K.ho : K.el, mt = npn ? 'tbl' : 'trd', btx = npn ? 'trd' : 'tbl', mn = npn ? 'electrons' : 'holes', bn = npn ? 'holes' : 'electrons';
        if (st.view === 'move') {
          [xa + 8, B.mid[1] - 10, B.xs[2] + 26].forEach(function (x) { s += mk(x, y1 - 13); });
          s += K.arrow(xa + 18, y1, xb, y1, main, 8);
          s += bk(B.mid[1] + 8, y2) + K.arrow(B.mid[1] - 2, y2, B.xs[1] - 34, y2, back, 6);
          s += K.text(W / 2, 284, mn + ' move from emitter to collector. A few ' + bn + ' move from base to emitter.', { a: 'middle', c: 'sm' });
        } else {
          // conventional current: with the holes, against the electrons
          if (npn) s += K.arrow(xb, y1, xa, y1, 'bl', 8) + K.arrow(B.mid[1] + 8, y2, B.xs[1] - 34, y2, 'rd', 6);
          else s += K.arrow(xa, y1, xb, y1, 'rd', 8) + K.arrow(B.xs[1] - 34, y2, B.mid[1] + 8, y2, 'bl', 6);
          s += C.iE + C.iC + C.iB;
          s += K.text(W / 2, 284, (npn ? 'electron' : 'hole') + ' current (big) and ' + (npn ? 'hole' : 'electron') + ' current (small), drawn as current arrows', { a: 'middle', c: 'sm' });
        }
        return K.svg(W, H, s, { label: 'Carrier motion and current directions in a transistor in forward active mode' });
      },
      readout: function (st) {
        var npn = st.type === 'npn';
        if (st.view === 'move') return npn ? 'npn: the main carriers are **electrons**. They go emitter to base to collector.' : 'pnp: the main carriers are **holes**. They go emitter to base to collector.';
        return npn ? 'Electrons are negative, so the electron **current** arrow points **against** their motion: collector to emitter. Hole current points **with** the holes.'
          : 'Holes are positive, so the hole **current** arrow points **with** their motion: emitter to collector. Every arrow is the npn arrow turned round.';
      }
    });
  };


  /* ================= 4.3 Band diagrams and the four modes ================= */

  /* Band diagram of a BJT with the base grounded (common base).
     o: {type:'npn'|'pnp', fE: forward bias on the EB junction (V, + = forward), fC: same for BC,
         w, h, shifts: show eV shifts from the base E_F (default true when biased), flows: carrier arrows (default true),
         trace: number the path of one carrier (see-card steps 1..5), recipe: see-card steps for the recipe, mini: small, no labels} */
  function bjtBand(o) {
    o = o || {};
    var npn = (o.type || 'npn') === 'npn', fE = o.fE || 0, fC = o.fC || 0, sg = npn ? -1 : 1, mini = !!o.mini;
    var tE = npn ? 'n' : 'p', tB = npn ? 'p' : 'n';
    var regs = [
      { type: tE, N: 1e18, name: mini ? tE + '^+' : tE + '^+ emitter', V: sg * fE, efName: mini ? ' ' : 'E_{FE}' },
      { type: tB, N: 1e16, name: mini ? tB : tB + ' base', frac: 0.62, V: 0, efName: mini ? ' ' : 'E_{FB} fixed' },
      { type: tE, N: 1e15, name: mini ? tE : tE + ' collector', V: sg * fC, efName: mini ? ' ' : 'E_{FC}' }
    ];
    var R = o.recipe, Tr = o.trace;
    var st = R ? { names: 1, ef: 2, bands: 3, carriers: 4, depl: 3 } : {};
    var biased = Math.abs(fE) > 0.01 || Math.abs(fC) > 0.01;
    return K.stack({ w: o.w || 640, h: o.h || 380, regions: regs, top: mini ? 34 : 54, padL: mini ? 14 : 62, padR: mini ? 14 : 70,
      show: { ei: false, labels: !mini, carriers: false, barrier: false }, s: st, ppe: o.ppe, label: (npn ? 'npn' : 'pnp') + ' band diagram, base grounded' }, function (B, G) {
      var s = '', xs = G.xs, J = G.J, rg = G.regs, band = npn ? G.ec : G.ev, off = npn ? -13 : 13;
      var bE = band(xs[0] + 4), bB = band((xs[1] + xs[2]) / 2), bC = band(xs[3] - 4);
      var xEB = xs[1], xBC = xs[2], j1 = J[0], j2 = J[1];
      var yE = B.Y(bE) + off, yB = B.Y(bB) + off, yC = B.Y(bC) + off;
      var mc = npn ? 'bl' : 'rd', mt = npn ? 'tbl' : 'trd';
      // majority carriers, placed by hand so they never sit on the eV arrows
      if (!Tr && !mini) {
        var cE = npn ? B.els : B.hos, cB = npn ? B.hos : B.els, fE2 = npn ? G.ec : G.ev, fB2 = npn ? G.ev : G.ec, dots = '';
        var eL = Math.abs(fE) > 0.03 ? xs[0] + 64 : xs[0] + 8, nE = Math.abs(fE) > 0.03 ? 4 : 6;
        dots += cE(fE2, eL, xEB - j1.wl - 52, nE) + cB(fB2, xEB + j1.wr + 6, xBC - j2.wl - 6, 2);
        if (Math.abs(fC) < 0.03) dots += cE(fE2, xs[3] - 44, xs[3] - 4, 2);
        s += R ? K.g(R.carriers || 4, dots) : dots;
      }
      // eV shifts measured from the base E_F
      var showSh = o.shifts !== undefined ? o.shifts : biased;
      if (showSh) {
        var g = '';
        g += K.line(G.x0, B.Y(0), G.x1, B.Y(0), 'gd');
        var lE = npn ? 'eV_{BE}' : 'eV_{EB}', lC = 'eV_{BC}';
        if (Math.abs(rg[0]._ef) > 0.03) g += B.gap(mini ? xEB - j1.wl - 10 : G.x0 + 52, 0, rg[0]._ef, mini ? '' : lE, { side: 'l' });
        if (Math.abs(rg[2]._ef) > 0.03) g += B.gap(mini ? xBC + j2.wr + 10 : G.x1 - 52, 0, rg[2]._ef, mini ? '' : lC, { side: 'r' });
        s += R ? K.g(R.shift || 2, g) : g;
      }
      if (o.flows === false) return s;
      var fwdE = fE > 0.15, fwdC = fC > 0.15, f = '';
      var xa = xEB - j1.wl - (mini ? 18 : 40), xb = xEB + j1.wr + (mini ? 8 : 14), xc = xBC - j2.wl - (mini ? 8 : 14), xd = xBC + j2.wr + (mini ? 18 : 40);
      // a carrier path that follows the band, with a head at the end
      function follow(xf, xt, cls) {
        var d = '', n = 24, i, x, dir = xt > xf ? 1 : -1, xe = xt - dir * 9;
        for (i = 0; i <= n; i++) { x = xf + (xe - xf) * i / n; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (B.Y(band(x)) + off).toFixed(1); }
        return K.path(d, cls) + K.arrow(xe, B.Y(band(xe)) + off, xt, B.Y(band(xt)) + off, cls, 7);
      }
      if (fwdE && !Tr) {
        f += follow(xa, xb, mc) + follow(xb + 4, xc - 4, mc);
        if (!fwdC) f += follow(xc, xd, mc);
        if (!mini) f += K.text((xb + xc) / 2, yB + (npn ? -8 : 20), 'diffusion', { a: 'middle', c: mt + ' sm' });
      }
      if (fwdC && !Tr) {
        f += follow(xd, xc, mc);
        if (!fwdE) f += follow(xc - 4, xb + 4, mc) + follow(xb, xa, mc);
        if (fwdE && !mini) f += K.note((xb + xc) / 2, npn ? G.H - 30 : 62, 'injected from both sides:\nthe base is flooded', { a: 'middle' });
      }
      // the small back-injection of the base majority carriers into the emitter
      if (fwdE && !mini && !Tr) {
        var bb = npn ? G.ev : G.ec, ob = -off, yb1 = B.Y(bb((xs[1] + xs[2]) / 2)) + ob, ye1 = B.Y(bb(xs[0] + 4)) + ob;
        f += K.arrow(xb, yb1, xa + 16, ye1, npn ? 'rd' : 'bl', 5) + K.text(xa + 10, ye1 + (npn ? 20 : -9), npn ? 'a few holes' : 'a few electrons', { a: 'end', c: (npn ? 'trd' : 'tbl') + ' sm' });
      }
      if (!fwdE && !fwdC && !mini && biased && !Tr) f += K.note((xs[1] + xs[2]) / 2, npn ? G.H - 30 : 62, 'both barriers high:\nnothing injected', { a: 'middle' });
      s += R ? K.g(R.flows || 5, f) : f;
      // trace one carrier through the transistor in 5 steps
      if (Tr) {
        var mk = npn ? K.el : K.ho, t = '';
        var px = [xs[0] + 60, xEB + 6, xBC - j2.wl - 4, xBC + j2.wr * 0.45, xs[3] - 50];
        px.forEach(function (x, k) {
          var y = B.Y(band(x)) + off, piece = '';
          if (k) piece += follow(px[k - 1] + 8, x - 6, mc + 'd');
          piece += mk(x, y, 6) + K.circ(x + (k === 3 ? 20 : 0), y + (npn ? -22 : 22) + (k === 3 ? 10 : 0), 10, 'f-w') +
            K.text(x + (k === 3 ? 20 : 0), y + (npn ? -17 : 27) + (k === 3 ? 10 : 0), String(k + 1), { a: 'middle', c: 'nt tb' });
          t += K.g(k + 1, piece);
        });
        s += t;
      }
      return s;
    });
  }
  F.s4a_band = function (o) { return bjtBand(o || {}); };

  // the four modes as a 2 by 2 table of small band diagrams
  F.s4a_modes = function (o) {
    o = o || {};
    var type = o.type || 'npn', W = 680, H = 584, s = '', cw = 290, ch = 210, gx = [86, 386], gy = [44, 312];
    var cells = [[0, 0, 0.6, -1.0, 'FORWARD ACTIVE', 'ON: the amplifier', 1], [1, 0, -0.6, -1.0, 'CUT-OFF', 'OFF: both junctions blocked', 2],
      [0, 1, 0.6, 0.4, 'SATURATION', 'ON: fully on, a closed switch', 3], [1, 1, -0.6, 0.4, 'REVERSE ACTIVE', 'ON, but poor: E and C swapped', 4]];
    s += K.text(gx[0] + cw / 2, 26, 'EB forward', { a: 'middle', c: 'tb' }) + K.text(gx[1] + cw / 2, 26, 'EB reverse', { a: 'middle', c: 'tb' });
    s += K.text(70, gy[0] + ch / 2 - 4, 'BC', { a: 'end', c: 'tb' }) + K.text(70, gy[0] + ch / 2 + 14, 'reverse', { a: 'end', c: 'tb' });
    s += K.text(70, gy[1] + ch / 2 - 4, 'BC', { a: 'end', c: 'tb' }) + K.text(70, gy[1] + ch / 2 + 14, 'forward', { a: 'end', c: 'tb' });
    cells.forEach(function (c) {
      var x = gx[c[0]], y = gy[c[1]], g = '';
      g += K.rect(x, y, cw, ch + 40, 'th');
      g += K.text(x + cw / 2, y + 20, c[4], { a: 'middle', c: 'tb' });
      g += K.text(x + cw / 2, y + ch + 28, c[5], { a: 'middle', c: 'sm tm' });
      if (o.diagrams !== false) g += at(x + 4, y + 22, bjtBand({ type: type, fE: c[2], fC: c[3], w: cw - 8, h: ch - 22, mini: true, ppe: 54 }));
      s += o.steps ? K.g(c[6], g) : g;
    });
    return K.svg(W, H, s, { label: 'The four modes of a ' + type + ' transistor as a table of band diagrams' });
  };

  // widget: two junction biases, npn or pnp
  Wd.s4a_modes = function (host) {
    function fm(v) { return (v > 0 ? '+' : '') + v.toFixed(2) + ' V ' + (v > 0.15 ? 'forward' : v < -0.05 ? 'reverse' : 'about zero'); }
    K.widget(host, {
      controls: [
        { id: 'type', type: 'choice', label: 'Transistor', options: [['npn', 'npn'], ['pnp', 'pnp']], value: 'npn' },
        { id: 'fE', type: 'range', label: 'Emitter-base junction', min: -1, max: 0.7, step: 0.05, value: 0.6, fmt: fm },
        { id: 'fC', type: 'range', label: 'Base-collector junction', min: -1.5, max: 0.5, step: 0.05, value: -1, fmt: fm }
      ],
      draw: function (st) { return bjtBand({ type: st.type, fE: st.fE, fC: st.fC, h: 400, ppe: 85 }); },
      readout: function (st) {
        var e = st.fE > 0.15, c = st.fC > 0.15, npn = st.type === 'npn', m = npn ? 'electrons' : 'holes';
        if (e && !c) return '**Forward active.** The EB barrier is low, so the emitter injects ' + m + ' into the base. They diffuse across and the high BC step sweeps them into the collector. A big $I_C$.';
        if (!e && !c) return '**Cut-off.** Both barriers are high. Nothing is injected. Only a tiny leakage flows: the transistor is **off**.';
        if (e && c) return '**Saturation.** Both barriers are low. ' + (npn ? 'Electrons' : 'Holes') + ' are injected into the base from **both** sides. The base is flooded: the transistor is fully on.';
        return '**Reverse active.** The collector injects and the emitter collects. It works, but badly: the collector is lightly doped, so the gain is small.';
      }
    });
  };


  /* ================= 4.4 Minority carrier profiles ================= */

  /* Minority carrier profile of an n+pn transistor (common base).  Heights are schematic:
     h = log10(1 + c/70), so equilibrium levels stay visible next to injected ones.
     o: {fE, fC (forward bias of each junction, V), NDE, NAB, NDC, steps:true, cur:true (slope notes), w, h, title} */
  function minor(o) {
    o = o || {};
    var fE = o.fE || 0, fC = o.fC || 0, NDE = o.NDE || 1e18, NAB = o.NAB || 1e16, NDC = o.NDC || 1e16;
    var W = o.w || 640, H = o.h || 360, x0 = o.mini ? 60 : 84, x1 = W - 70, yb = H - 52, top = 58, hmax = yb - top - 26, s = '';
    var pE0 = ni * ni / NDE, nB0 = ni * ni / NAB, pC0 = ni * ni / NDC;
    var pE = pE0 * Math.exp(fE / kT), nB1 = nB0 * Math.exp(fE / kT), nB2 = nB0 * Math.exp(fC / kT), pC = pC0 * Math.exp(fC / kT);
    function hY(c) { return yb - hmax * Math.log(1 + c / 70) / Math.log(1 + 1.04e16 / 70); }
    var tot = x1 - x0, wE = tot * 0.33, wD1 = 16, wB = tot * 0.22, wD2 = 24, xa = x0, xb = xa + wE, xc = xb + wD1, xd = xc + wB, xe = xd + wD2, xf = x1;
    function S(k, str) { return o.steps ? K.g(k, str) : str; }
    // regions, axes, equilibrium levels
    var g1 = '';
    g1 += K.rect(xa, 26, xb - xa, 22, 'f-n') + K.rect(xb, 26, xc - xb, 22, 'f-dep') + K.rect(xc, 26, xd - xc, 22, 'f-p') + K.rect(xd, 26, xe - xd, 22, 'f-dep') + K.rect(xe, 26, xf - xe, 22, 'f-n');
    var mini = !!o.mini;
    g1 += K.text((xa + xb) / 2, 42, mini ? 'n^+' : 'n^+ emitter', { a: 'middle', c: 'tb' }) + K.text((xc + xd) / 2, 42, mini ? 'p' : 'p base', { a: 'middle', c: 'tb' }) + K.text((xe + xf) / 2, 42, mini ? 'n' : 'n collector', { a: 'middle', c: 'tb' });
    g1 += K.rect(xb, 52, xc - xb, yb - 52, 'f-dep') + K.rect(xd, 52, xe - xd, yb - 52, 'f-dep');
    [xa, xb, xc, xd, xe, xf].forEach(function (x) { g1 += K.line(x, 52, x, yb, 'gd'); });
    g1 += K.arrow(xa - 14, yb, xf + 22, yb, 'k') + K.text(xf + 22, yb + 20, 'x', { a: 'end', c: 'tb' });
    g1 += K.arrow(xa - 14, yb + 4, xa - 14, 50, 'k');
    g1 += K.text(xa - 8, yb + 20, '−x_E', { a: 'middle', c: 'sm' }) + K.text(xc, yb + 20, '0', { a: 'middle', c: 'sm' }) + K.text(xd, yb + 20, 'W_B', { a: 'middle', c: 'sm' }) + K.text(xf, yb + 20, 'x_C', { a: 'middle', c: 'sm' });
    if (!mini) g1 += K.text(xa, yb + 40, 'contact', { a: 'middle', c: 'sm tm' }) + K.text(xf, yb + 40, 'contact', { a: 'middle', c: 'sm tm' });
    g1 += mini ? K.text(16, 18, o.title, { c: 'tb' }) : K.text(16, 18, 'minority carrier concentration (heights not to scale)', { c: 'sm tm' });
    if (o.head) g1 += K.text(W - 8, 18, o.head, { a: 'end', c: 'tb' });
    g1 += K.line(xa, hY(pE0), xb, hY(pE0), 'gd') + K.line(xc, hY(nB0), xd, hY(nB0), 'gd') + K.line(xe, hY(pC0), xf, hY(pC0), 'gd');
    g1 += K.text(xa - 20, hY(pE0) + 5, 'p_{E0}', { a: 'end', c: 'trd' }) + K.text(xc + 5, hY(nB0) - 6, 'n_{B0}', { c: 'tbl' }) + K.text(xf + 6, hY(pC0) + 5, 'p_{C0}', { c: 'trd' });
    s += S(1, g1);
    // edge values set by the junction voltages (Rule 6)
    function edgeLab(x, c, name, anchor) { if (mini && name.indexOf("''") > 0) return ''; var y = hY(c), cl = mini ? 'tb sm' : 'tb';
      if (y > yb - 10) return K.text(x + (anchor === 'end' ? -10 : 4), yb + 20, name, { a: anchor, c: cl });
      return K.text(x, y - 8, name, { a: anchor, c: cl }); }
    var pr = fE > 0.03 ? "'" : fE < -0.03 ? "''" : '', qr = fC > 0.03 ? "'" : fC < -0.03 ? "''" : '';
    var g2 = K.circ(xb, hY(pE), 4, 'h-rd') + K.circ(xc, hY(nB1), 4, 'h-bl') + (pr ? edgeLab(xb - 4, pE, 'p' + pr + '_E', 'end') + edgeLab(xc + 6, nB1, 'n' + pr + '_B', 'start') : '');
    var g3 = K.circ(xd, hY(nB2), 4, 'h-bl') + K.circ(xe, hY(pC), 4, 'h-rd') + (qr ? edgeLab(xd - 4, nB2, 'n' + qr + '_B', 'end') + edgeLab(xe + 6, pC, 'p' + qr + '_C', 'start') : '');
    s += S(2, g2) + S(3, g3);
    // contacts hold equilibrium, short regions give straight lines (Rule 7)
    var g4 = K.circ(xa, hY(pE0), 4, 'h-rd') + K.circ(xf, hY(pC0), 4, 'h-rd');
    var g5 = K.line(xa, hY(pE0), xb, hY(pE), 'rd') + K.line(xc, hY(nB1), xd, hY(nB2), 'bl') + K.line(xe, hY(pC), xf, hY(pC0), 'rd');
    s += S(4, g4) + S(5, g5);
    if (o.cur) {
      var g6 = '';
      if (fE > 0.1 && fC < 0.1) {
        g6 += K.note((xc + xd) / 2 + 26, top + 8, 'steep: big electron\ndiffusion current = I_C', { a: 'start', to: [(xc + xd) / 2 + 4, (hY(nB1) + hY(nB2)) / 2 - 2], from: [(xc + xd) / 2 + 30, top + 30] });
        g6 += K.note(xa + 8, top + 30, 'gentle: hole current\ninto the emitter = I_B', { to: [(xa + xb) / 2, (hY(pE0) + hY(pE)) / 2 - 4], from: [xa + 60, top + 52] });
        g6 += K.note(xf - 4, yb - 74, 'almost flat:\ntiny leakage', { a: 'end', to: [(xe + xf) / 2, (hY(pC) + hY(pC0)) / 2 - 3], from: [xf - 40, yb - 52] });
      }
      s += S(6, g6);
    }
    return K.svg(W, H, s, { label: o.title || 'Minority carrier concentration through an n+pn transistor' });
  }
  F.s4a_minor = function (o) { return minor(o || {}); };

  // the four modes as profiles, small, 2 by 2 (same layout as the band table)
  F.s4a_minorModes = function () {
    var A = [[0.6, -1, 'Forward active'], [-0.6, -1, 'Cut-off'], [0.6, 0.45, 'Saturation'], [-0.6, 0.6, 'Reverse active']];
    return K.pair.apply(null, A.map(function (a) {
      return minor({ fE: a[0], fC: a[1], w: 360, h: 260, mini: true, title: a[2] });
    }));
  };

  Wd.s4a_minor = function (host) {
    function fm(v) { return (v > 0 ? '+' : '') + v.toFixed(2) + ' V'; }
    K.widget(host, {
      controls: [
        { id: 'fE', type: 'range', label: '$V_{BE}$ (EB junction)', min: -0.6, max: 0.7, step: 0.05, value: 0.6, fmt: fm },
        { id: 'fC', type: 'range', label: '$V_{BC}$ (BC junction)', min: -1, max: 0.6, step: 0.05, value: -1, fmt: fm }
      ],
      draw: function (st) { return minor({ fE: st.fE, fC: st.fC, h: 340 }); },
      readout: function (st) {
        var nB0 = ni * ni / 1e16, a = nB0 * Math.exp(st.fE / kT), b = nB0 * Math.exp(st.fC / kT);
        var e = st.fE > 0.15, c = st.fC > 0.15, mode = e && !c ? 'Forward active' : !e && !c ? 'Cut-off' : e && c ? 'Saturation' : 'Reverse active';
        function v(c) { return c < 1 ? '\\approx 0' : '= ' + K.sci(c); }
        return '**' + mode + '.** Base edges: $n_B(0) ' + v(a) + '$ and $n_B(W_B) ' + v(b) + '\\ \\text{cm}^{-3}$ (equilibrium $n_{B0} = ' + K.sci(nB0) + '$). ' +
          (e && !c ? 'Steep base line: a big electron current to the collector.' : !e && !c ? 'Base line almost flat at zero: almost no current.' : e && c ? 'Both edges high: the base line flattens, so the slope (and $I_C$) drops.' : 'The base line slopes the other way: the current runs backwards.');
      }
    });
  };


  // Tutorial 4 Q5 answer: active mode and cut-off, one above the other
  F.s4a_q5 = function () {
    return minor({ fE: 0.6, fC: -1, h: 330, head: 'Active mode' }) + minor({ fE: -0.6, fC: -1, h: 300, head: 'Cut-off' });
  };

  // common-emitter output curves with the modes marked (slide 16)
  F.s4a_curves = function () {
    var P = K.plot({ x: 90, y: 40, w: 440, h: 220, xr: [0, 10], yr: [0, 5.4], xl: 'V_{CE}', yl: 'I_C', zero: false });
    [1, 2, 3, 4].forEach(function (k) {
      P.curve(function (v) { return k * (1 - Math.exp(-v / 0.35)) * (1 + v / 60); }, 0, 10, 'kk');
      P.text(10.2, k * (1 + 10 / 60) - 0.1, 'I_B = ' + k + '0 µA', { c: 'sm' });
    });
    P.curve(function (v) { return 0.06; }, 0, 10, 'k');
    P.area(function (v) { return v < 0.9 ? 5.2 : 0; }, 0, 0.9, 'f-dep');
    P.add(K.note(P.X(1.2), P.Y(5.1), 'saturation: BC forward too', { a: 'start', to: [P.X(0.45), P.Y(4.7)], from: [P.X(1.15), P.Y(5.05)] }));
    P.add(K.note(P.X(5), P.Y(2.55), 'forward active: flat, I_C set by I_B', { a: 'middle' }));
    P.add(K.note(P.X(6.4), P.Y(0) + 40, 'cut-off: I_B = 0, only leakage', { a: 'start', to: [P.X(7), P.Y(0.1)], from: [P.X(7), P.Y(0) + 26] }));
    return K.svg(640, 320, P.out(), { label: 'Common emitter output curves of an npn transistor with saturation, forward active and cut-off marked' });
  };


  /* ================= 4.2 Why two junctions make a transistor ================= */

  // a reverse biased np diode (the base-collector diode of slides 4 to 6) with its I-V curve.
  // o: {light: show light and extra minority carriers, steps}
  F.s4a_rev = function (o) {
    o = o || {};
    var W = 640, H = 300, s = '', L = !!o.light;
    function S(k, str) { return o.steps ? K.g(k, str) : str; }
    var B = bar({ x: 40, y: 140, w: 290, h: 70, t: ['n', 'p'], nm: ['n', 'p'], fr: [1, 1], dep: [[22, 22]], nmY: 24 });
    var g1 = B.s + K.path('M40 175H20V80H' + (185 - 4), 'k') + K.path('M' + (185 + 4) + ' 80H350V175H330', 'k') + batt(185, 80, true, 'V (reverse)');
    g1 += K.text(20, 64, '+ on n: reverse bias', { c: 'sm tm' });
    s += S(1, g1);
    // minority carriers next to the depletion region, swept across by the field
    var xj = B.xs[1], g2 = '';
    g2 += K.ho(xj - 40, 178) + K.arrow(xj - 30, 178, xj + 30, 178, 'rd', 6) + K.el(xj + 40, 196) + K.arrow(xj + 30, 196, xj - 30, 196, 'bl', 6);
    g2 += K.note(40, 246, 'few minority carriers near the edges:\nthe field sweeps them across', { to: [xj - 42, 200], from: [110, 236] });
    s += S(2, g2);
    // I-V plot
    var P = K.plot({ x: 420, y: 46, w: 190, h: 200, xr: [-1, 0.5], yr: [-1, 1], yl: 'I' });
    P.add(K.text(P.X(0.5) + 20, P.Y(0) + 20, 'V', { a: 'end', c: 'tb' }));
    P.curve(function (v) { return Math.min(1.1, 0.02 * (Math.exp(v / 0.09) - 1)); }, -1, 0.5, 'kk');
    var g3 = K.note(P.X(-1) - 10, P.Y(0.62), 'reverse: small, flat:\nI_0 does not grow\nwith V', { to: [P.X(-0.6), P.Y(0) - 4], from: [P.X(-0.65), P.Y(0.28)] });
    if (L) {
      var g4 = '', levels = [0.25, 0.5, 0.75];
      levels.forEach(function (lv) { P.curve(function (v) { return Math.min(1.1, 0.02 * (Math.exp(v / 0.09) - 1)) - lv; }, -1, 0.5, 'bl'); });
      g4 += K.note(P.X(-1) - 10, P.Y(-1) + 22, 'more light: |I_0| bigger', { to: [P.X(-0.7), P.Y(-0.75) + 4], from: [P.X(-0.72), P.Y(-1) + 10] });
      // light rays and generated pairs
      [xj - 60, xj - 8, xj + 44].forEach(function (x) { g4 += K.path('M' + (x - 12) + ' 100L' + (x - 4) + ' 110L' + (x - 12) + ' 120L' + (x - 4) + ' 130', 'og') + K.arrow(x - 4, 130, x, 138, 'og', 5); });
      g4 += K.text(xj - 70, 104, 'light', { a: 'end', c: 'nt' });
      [[xj - 52, 158], [xj - 64, 200], [xj - 34, 202]].forEach(function (q) { g4 += K.ho(q[0], q[1]); });
      [[xj + 56, 160], [xj + 50, 178], [xj + 66, 202]].forEach(function (q) { g4 += K.el(q[0], q[1]); });
      s += S(1, P.out()) + S(2, g3) + S(3, g4);
    } else s += S(3, P.out() + g3);
    return K.svg(W, H, s, { label: 'A reverse biased np diode and its I-V curve' + (L ? ', with light adding minority carriers' : '') });
  };

  // forward biased p+n junction: a hole injector (slide 7)
  F.s4a_injector = function (o) {
    o = o || {};
    var W = 640, H = 290, s = '';
    function S(k, str) { return o.steps ? K.g(k, str) : str; }
    var B = bar({ x: 80, y: 110, w: 360, h: 100, t: ['p', 'n'], nm: ['p^+', 'n'], fr: [1, 1], dep: [[10, 26]], nmY: 24 });
    var g1 = B.s + K.path('M80 160H56V64H' + (260 - 4), 'k') + K.path('M' + (260 + 4) + ' 64H464V160H440', 'k') + batt(260, 64, true, 'V (forward)');
    g1 += K.text(B.mid[0], 232, 'heavily doped', { a: 'middle', c: 'tpu' }) + K.text(B.mid[1], 232, 'lightly doped', { a: 'middle', c: 'tpu' });
    s += S(1, g1);
    var xj = B.xs[1], g2 = '';
    [146, 160, 174, 188].forEach(function (y, k) { g2 += K.ho(xj - 60 - (k % 2) * 16, y) + K.arrow(xj - 48 - (k % 2) * 16, y, xj + 70, y, 'rd', 6); });
    g2 += K.note(478, 138, 'many holes\ninjected into\nthe n side', { to: [xj + 76, 160], from: [474, 150] });
    s += S(2, g2);
    var g3 = K.el(xj + 64, 202) + K.arrow(xj + 54, 202, xj - 30, 202, 'bl', 5) + K.note(478, 204, 'a few electrons\ngo back', { to: [xj + 72, 202], from: [474, 206] });
    s += S(3, g3);
    s += S(4, K.text(260, 262, 'I_p ≫ I_n, so the diode current is almost all holes', { a: 'middle', c: 'tb' }) +
      K.text(260, 284, 'A forward biased p^+n junction is a HOLE INJECTOR', { a: 'middle', c: 'nt' }));
    return K.svg(W, H, s, { label: 'A forward biased p+n junction injects mostly holes' });
  };

  /* the step-through of slide 8: a reverse biased np collector diode, then a p+n injector beside it */
  F.s4a_combine = function (o) {
    o = o || {};
    var W = 640, H = 340, s = '';
    function S(k, str) { return o.steps ? K.g(k, str) : str; }
    var C = cb({ type: 'pnp', x: 110, y: 150, w: 330, h: 80, rail: 80, fr: [1, 0.55, 1.1], dep: [[6, 12], [12, 22]], nmY: 22 }), B = C.B;
    // step 1: the collector diode alone
    s += S(1, C.bar + C.wireB + C.wireC + C.batC + K.text(C.x2, 122, 'reverse', { a: 'middle', c: 'nt' }));
    s += S(1, K.text(B.mid[0], 254, 'E', { a: 'middle', c: 'tb' }) + K.text(B.mid[1], 254, 'B', { a: 'middle', c: 'tb' }) + K.text(B.mid[2], 254, 'C', { a: 'middle', c: 'tb' }));
    // meter of I_C
    var mx = 586, my0 = 300, mh = 200, g1m = K.text(mx, my0 + 20, 'I_C', { a: 'middle', c: 'tb' }) + K.rect(mx - 14, my0 - mh, 28, mh, 'th') + K.rect(mx - 14, my0 - 6, 28, 6, 'f-rd') + K.note(mx - 22, my0 - 14, 'I_0: tiny', { a: 'end' });
    s += S(1, g1m);
    // step 2: add the emitter and forward bias it
    s += S(2, C.wireE + C.batE + K.text(C.x1, 122, 'forward', { a: 'middle', c: 'nt' }));
    var y1 = B.y + 30, g2 = '';
    [0, 1, 2].forEach(function (k) { g2 += K.ho(B.xs[0] + 30 + 22 * k, y1 + (k % 2) * 16); });
    g2 += K.arrow(B.xs[1] - 46, y1 + 8, B.xs[1] + 22, y1 + 8, 'rd', 7) + K.note(8, 296, 'injected holes become\nminority carriers in the base', { to: [B.xs[1] + 10, y1 + 20], from: [150, 286] });
    s += S(2, g2);
    // step 3: they diffuse across the thin base and are collected
    var g3 = K.ho(B.mid[1], y1 + 8) + K.arrow(B.mid[1] + 10, y1 + 8, B.xs[3] - 30, y1 + 8, 'rd', 7);
    g3 += K.rect(mx - 14, my0 - mh + 30, 28, mh - 30, 'f-rd') + K.note(mx - 22, my0 - mh + 44, 'I_C jumps', { a: 'end' });
    s += S(3, g3);
    // step 4: thin base, and the small base current
    var g4 = K.darrow(B.ed[1][0], B.yb + 8, B.ed[1][1], B.yb + 8, 'pu') + K.text(B.mid[1], B.yb + 44, 'W < L_p', { a: 'middle', c: 'tpu tb' });
    g4 += K.el(B.mid[1] + 6, B.y + 62) + K.arrow(B.mid[1] - 4, B.y + 62, B.xs[1] - 40, B.y + 62, 'bl', 5);
    g4 += K.note(548, 306, 'a few electrons leave the base:\nthe base current I_B resupplies them', { a: 'end', to: [B.mid[1] - 14, B.y + 68], from: [420, 296] });
    s += S(4, g4);
    return K.svg(W, H, s, { label: 'A p+n injector next to a reverse biased np collector: transistor action' });
  };

  // widget: injection voltage and base width
  Wd.s4a_inject = function (host) {
    K.widget(host, {
      controls: [
        { id: 'V', type: 'range', label: '$V_{EB}$ (forward)', min: 0, max: 0.7, step: 0.05, value: 0.6, fmt: function (v) { return v.toFixed(2) + ' V'; } },
        { id: 'w', type: 'range', label: 'Base width $W / L_p$', min: 0.1, max: 3, step: 0.1, value: 0.2, fmt: function (v) { return v.toFixed(1); } }
      ],
      draw: function (st) {
        var W = 640, H = 300, s = '', wb = 26 + 70 * st.w, wE = 150, wC = 170, x0 = 40, tot = wE + wb + wC;
        var C = cb({ type: 'pnp', x: x0, y: 132, w: tot, h: 96, rail: 64, fr: [wE, wb, wC], dep: [[4, 8], [8, 14]], nmY: 20 }), B = C.B;
        s += C.bar + C.wireB + C.wireE + C.wireC + C.batE + C.batC;
        var inj = st.V < 0.15 ? 0 : Math.round(1 + 6 * (st.V - 0.15) / 0.55), frac = 1 / Math.cosh(st.w), reach = Math.round(inj * frac);
        var xb0 = B.ed[1][0], xb1 = B.ed[1][1];
        for (var k = 0; k < inj; k++) {
          var y = B.y + 34 + k * 9;
          if (k < reach) s += K.ho(B.xs[0] + 24, y, 3.6) + K.arrow(B.xs[0] + 32, y, B.xs[3] - 18, y, 'rd', 5);
          else { var xr = xb0 + (xb1 - xb0) * (0.35 + 0.5 * ((k * 37) % 10) / 10); s += K.ho(B.xs[0] + 24, y, 3.6) + K.arrow(B.xs[0] + 32, y, xr - 6, y, 'rd', 5) + K.el(xr + 2, y, 3.6) + K.text(xr + 12, y + 4, 'lost', { c: 'tm sm' }); }
        }
        s += K.darrow(xb0, B.yb + 10, xb1, B.yb + 10, 'pu') + K.text((xb0 + xb1) / 2, B.yb + 30, 'W', { a: 'middle', c: 'tpu tb' });
        s += K.text(B.mid[0], B.yb + 30, 'emitter', { a: 'middle', c: 'sm tm' }) + K.text(B.mid[2], B.yb + 30, 'collector', { a: 'middle', c: 'sm tm' });
        // log meter of I_C
        var IE = 1e-15 * (Math.exp(st.V / kT) - 1), IC = IE * frac + 1e-15, mx = 610, my = 260, mh = 200;
        var hgt = mh * Math.max(0, Math.min(1, (Math.log(IC) / Math.LN10 + 16) / 13));
        s += K.rect(mx - 12, my - mh, 24, mh, 'th') + K.rect(mx - 12, my - hgt, 24, hgt, 'f-rd') + K.text(mx, my + 20, 'I_C', { a: 'middle', c: 'tb' }) + K.text(mx - 18, my - mh + 6, 'log', { a: 'end', c: 'sm tm' });
        return K.svg(W, H, s, { label: 'pnp transistor: holes injected by the emitter, some lost in the base, the rest collected' });
      },
      readout: function (st) {
        var IE = 1e-15 * (Math.exp(st.V / kT) - 1), frac = 1 / Math.cosh(st.w), IC = IE * frac + 1e-15;
        return '$I_E = ' + K.sci(IE + 1e-15) + '\\ \\text{A}$, $I_C = ' + K.sci(IC) + '\\ \\text{A}$. **' + Math.round(frac * 100) + '%** of the injected holes reach the collector. ' +
          (st.V < 0.15 ? 'Almost no injection: only the leakage $I_0$ flows.' : st.w <= 0.5 ? 'Thin base: nearly every hole gets across.' : st.w >= 1.5 ? 'Thick base: most holes **recombine** on the way. No transistor.' : 'Some holes are lost in the base.');
      }
    });
  };

})();
