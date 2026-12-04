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
    s += K.g(5, K.rect(298, ys + 6, 80, 168, 'og') + K.note(6, 228, 'the transistor is\nthis column, top\nto bottom: n^+, p, n', { to: [296, 250], from: [146, 240] }) +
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
    var g2 = K.note(322, 86, 'oxide: an\ninsulator', { a: 'end', to: [226, y - 7], from: [262, 104] });
    [128, 165, 202].forEach(function (x) { g2 += K.arrow(x, y - 12, x, y + 9, 'gn', 5); });
    [118, 138, 158, 178, 198, 214].forEach(function (x) { g2 += K.el(x, y + 16, 3.6); });
    g2 += K.arrow(120, y + 30, 212, y + 30, 'bl', 6) + K.text(165, y + 48, 'drift', { a: 'middle', c: 'tbl' });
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
    var g3 = K.note(322, 86, 'metal touches\nthe base', { a: 'end', to: [185, y - 7], from: [236, 104] });
    g3 += K.arrow(165, 70, 165, 108, 'k', 7) + K.text(156, 94, 'I_B', { a: 'end', c: 'tb' });
    [[142, 14], [150, 26], [160, 16], [172, 24], [184, 18]].forEach(function (p) { g3 += K.el(p[0], y + p[1], 3.6); });
    g3 += K.arrow(138, y + 40, 194, y + 40, 'bl', 6) + K.text(165, y + 58, 'diffusion', { a: 'middle', c: 'tbl' });
    g3 += K.text(16, 240, 'Control:', { c: 'tb' }) + K.text(92, 240, 'base current') +
      K.text(16, 264, 'Base:', { c: 'tb' }) + K.text(92, 264, 'ohmic contact, current goes in') +
      K.text(16, 288, 'Carriers:', { c: 'tb' }) + K.text(92, 288, 'minority carriers in the base') +
      K.text(16, 312, 'They move by:', { c: 'tb' }) + K.text(128, 312, 'diffusion', { c: 'tbl tb' });
    s += K.g(3, g3);
    return K.svg(W, H, s, { label: 'BJT drawn the same way: ohmic base contact, diffusion of minority carriers' });
  }
  F.s4a_vsMos = function () { return K.pair(mosPanel(), bjtPanel()); };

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
          [xa + 8, B.mid[1] - 10, B.xs[2] + 26].forEach(function (x) { s += mk(x, y1); });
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
        var lE = npn ? 'eV_{BE}' : 'eV_{EB}', lC = npn ? 'eV_{BC}' : 'eV_{CB}';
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
        var pts = [[xs[0] + 50, yE], [xEB + 2, (yE + yB) / 2], [(xs[1] + xs[2]) / 2, yB], [xBC + 4, (yB + yC) / 2], [xs[3] - 50, yC]];
        var msg = npn ? ['1: a free electron\nin the n^+ emitter', '2: hops over the\nlowered barrier', '3: diffuses across\nthe thin base', '4: rolls down the\ncollector side', '5: collected:\nI_C flows'] :
          ['1: a hole in the\np^+ emitter', '2: crosses the\nlowered barrier', '3: diffuses across\nthe thin base', '4: floats up the\ncollector side', '5: collected:\nI_C flows'];
        pts.forEach(function (p, k) {
          var nx = pts[k + 1];
          var piece = mk(p[0], p[1], 6) + (nx ? K.arrow(p[0] + 9, p[1], nx[0] - 9, nx[1], mc + 'd', 6) : '');
          var ty = npn ? p[1] - 26 : p[1] + 34;
          if (k === 3) ty = npn ? p[1] + 30 : p[1] - 30;
          piece += K.text(p[0] + (k === 4 ? -6 : 0), ty, msg[k], { a: k === 4 ? 'end' : k === 0 ? 'start' : 'middle', c: 'nt' });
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
      draw: function (st) { return bjtBand({ type: st.type, fE: st.fE, fC: st.fC, h: 400 }); },
      readout: function (st) {
        var e = st.fE > 0.15, c = st.fC > 0.15, npn = st.type === 'npn', m = npn ? 'electrons' : 'holes';
        if (e && !c) return '**Forward active.** The EB barrier is low, so the emitter injects ' + m + ' into the base. They diffuse across and the high BC step sweeps them into the collector. A big $I_C$.';
        if (!e && !c) return '**Cut-off.** Both barriers are high. Nothing is injected. Only a tiny leakage flows: the transistor is **off**.';
        if (e && c) return '**Saturation.** Both barriers are low. ' + (npn ? 'Electrons' : 'Holes') + ' are injected into the base from **both** sides. The base is flooded: the transistor is fully on.';
        return '**Reverse active.** The collector injects and the emitter collects. It works, but badly: the collector is lightly doped, so the gain is small.';
      }
    });
  };

})();
