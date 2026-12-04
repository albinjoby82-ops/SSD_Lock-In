/* Stage 1, second half: figures and widgets. The energy band diagram (lessons 1.6 to 1.10).
   Energies are in eV with E_V = 0 and E_C = 1.12 unless a figure says otherwise. */
(function () {
  var F = SSD.figs, Wd = SSD.widgets;
  var EG = 1.12, KT = 0.026, NI = 1.45e10, NC = 3.2e19, NV = 1.8e19, CHI = 4.05;

  /* ---------- small helpers ---------- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function f2(v) { return v.toFixed(2); }
  function cst(E) { return function () { return E; }; }
  // text turned on its side (for a vertical axis label)
  function vtext(x, y, s, cls) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" transform="rotate(-90 ' + x + ' ' + y + ')"' + (cls ? ' class="' + cls + '"' : '') + '>' + K.fmt(s) + '</text>';
  }
  // name tab above a diagram
  function tab(x, w, s, cls) { return K.rect(x, 12, w, 24, cls || 'f-i') + K.text(x + w / 2, 29, s, { a: 'middle', c: 'tb' }); }
  // wavy photon arrow
  function wave(x1, y1, x2, y2, cls) {
    cls = cls || 'k';
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    var tail = 14, n = Math.max(4, Math.round((L - tail) / 9)), seg = (L - tail) / n, d = 'M' + r1(x1) + ' ' + r1(y1), i;
    for (i = 0; i < n; i++) {
      var sg = i % 2 ? -1 : 1;
      d += 'Q' + r1(x1 + ux * seg * (i + 0.5) + nx * 7 * sg) + ' ' + r1(y1 + uy * seg * (i + 0.5) + ny * 7 * sg) + ' ' + r1(x1 + ux * seg * (i + 1)) + ' ' + r1(y1 + uy * seg * (i + 1));
    }
    return K.path(d, cls) + K.arrow(x1 + ux * (L - tail), y1 + uy * (L - tail), x2, y2, cls, 6);
  }
  // one flat band diagram block.  o:{x,w,ef,ei,els,hos,lab:false,efLab,name,cls,s:{name,bands,ei,ef,car}}
  function flat(B, o) {
    var x = o.x, w = o.w, S = o.s || {}, s = '';
    if (o.name) s += K.g(S.name, tab(x, w, o.name, o.cls));
    s += K.g(S.bands, B.level(EG, x, x + w) + B.level(0, x, x + w) + (o.lab === false ? '' : B.label(x - 6, EG, 'E_C', { a: 'end' }) + B.label(x - 6, 0, 'E_V', { a: 'end' })));
    if (o.ei) s += K.g(S.ei, B.level(EG / 2, x, x + w, 'ei') + (o.lab === false ? '' : B.label(x - 6, EG / 2, 'E_i', { a: 'end', c: 'tm' })));
    if (o.ef != null) s += K.g(S.ef, B.level(o.ef, x, x + w, 'ef') + B.label(x + w + 5, o.ef, o.efLab || 'E_F', { c: 'tb' }));
    if (o.els) s += K.g(S.car, B.els(cst(EG), x + 8, x + w - 8, o.els));
    if (o.hos) s += K.g(S.car, B.hos(cst(0), x + 8, x + w - 8, o.hos));
    return s;
  }
  // small 3 by 3 silicon lattice.  o:{ox,oy,sp,broken:[[i,j,'h'|'v']],dopant:{i,j,sym}}
  // returns the parts separately so a see card can show the break as a later step
  function lat(o) {
    var ox = o.ox, oy = o.oy, sp = o.sp || 72, bonds = '', holes = '', atoms = '', i, j;
    function P(i, j) { return [ox + i * sp, oy + j * sp]; }
    function br(i, j, d) { return (o.broken || []).some(function (b) { return b[0] === i && b[1] === j && b[2] === d; }); }
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
      var p = P(i, j);
      [['h', 1, 0], ['v', 0, 1]].forEach(function (d) {
        if (i + d[1] > 2 || j + d[2] > 2) return;
        var mx = p[0] + d[1] * sp / 2, my = p[1] + d[2] * sp / 2;
        bonds += K.line(p[0] + d[1] * 16, p[1] + d[2] * 16, p[0] + d[1] * (sp - 16), p[1] + d[2] * (sp - 16), 'th') + K.el(mx - d[1] * 7, my - d[2] * 7, 3.6);
        if (br(i, j, d[0])) holes += K.ho(mx + d[1] * 7, my + d[2] * 7, 4.6);
        else bonds += K.el(mx + d[1] * 7, my + d[2] * 7, 3.6);
      });
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
        if (i + d[0] < 0 || i + d[0] > 2 || j + d[1] < 0 || j + d[1] > 2) bonds += K.line(p[0] + d[0] * 16, p[1] + d[1] * 16, p[0] + d[0] * 28, p[1] + d[1] * 28, 'gd');
      });
      var isD = o.dopant && o.dopant.i === i && o.dopant.j === j;
      atoms += isD ? K.circ(p[0], p[1], 16, o.dopant.sym === 'B' ? 'f-p' : 'f-n') + K.circ(p[0], p[1], 16, 'k') + K.text(p[0], p[1] + 5, o.dopant.sym, { a: 'middle', c: 'tb' })
        : K.circ(p[0], p[1], 15, 'f-w') + K.text(p[0], p[1] + 5, 'Si', { a: 'middle', c: 'sm' });
    }
    return { bonds: bonds, holes: holes, atoms: atoms, P: P };
  }

  /* =====================================================================
     Lesson 1.6  Energy bands: what the diagram is
     ===================================================================== */

  // LED colour = photon energy = band gap
  F.s1b_led = function () {
    var W = 680, H = 322, B = K.band({ yTop: 60, eTop: 3.0, ppe: 68 }), s = '';
    [[56, 1.91, 'a red LED', '650 nm', '1.9 eV', 'red light'], [372, 2.76, 'a blue LED', '450 nm', '2.8 eV', 'blue light']].forEach(function (p) {
      var x = p[0], w = 170, eg = p[1], ym = (B.Y(eg) + B.Y(0)) / 2;
      s += K.g(1, tab(x, w, p[2]) + B.level(eg, x, x + w) + B.level(0, x, x + w) + B.label(x - 6, eg, 'E_C', { a: 'end' }) + B.label(x - 6, 0, 'E_V', { a: 'end' }) + B.gap(x + 22, 0, eg, 'E_G = ' + p[4]));
      s += K.g(2, K.el(x + 140, B.Y(eg) - 8) + K.arrow(x + 140, B.Y(eg) + 3, x + 140, B.Y(0) - 3, 'bl') + K.ho(x + 140, B.Y(0) + 9) + wave(x + 150, ym + 8, x + 222, ym - 22, 'k'));
      s += K.g(3, K.text(x + 228, ym - 26, p[5], { c: 'tb' }) + K.text(x + 228, ym - 8, p[3]));
    });
    s += K.g(2, K.text(W / 2, H - 8, 'an electron drops across the gap: its energy leaves as light', { a: 'middle', c: 'nt' }));
    return K.svg(W, H, s, { label: 'Two LEDs with different band gaps give light of different colours' });
  };

  // sharp atomic levels spread into bands
  F.s1b_levels = function () {
    var W = 680, H = 332, s = '', yL = [268, 186, 96], nm = ['E_1', 'E_2', 'E_3'], k, y;
    s += K.arrow(34, 312, 34, 40, 'k') + vtext(18, 176, 'electron energy');
    var c1 = K.text(110, 26, '1 atom', { a: 'middle', c: 'tb' }), c2 = K.text(280, 26, '2 atoms', { a: 'middle', c: 'tb' }), c3 = K.text(470, 26, 'about 10^{22} atoms', { a: 'middle', c: 'tb' });
    for (k = 0; k < 3; k++) {
      y = yL[k];
      c1 += K.line(70, y, 150, y, 'k') + K.text(64, y + 5, nm[k], { a: 'end' }) + (k < 2 ? K.el(98, y) + K.el(122, y) : '');
      c2 += K.line(230, y - 7, 330, y - 7, 'k') + K.line(230, y + 7, 330, y + 7, 'k') + (k < 2 ? K.el(258, y - 7) + K.el(282, y - 7) + K.el(278, y + 7) + K.el(302, y + 7) : '');
    }
    c1 += K.text(110, 318, 'sharp levels', { a: 'middle', c: 'nt' });
    c2 += K.arrow(160, 186, 222, 186, 'th') + K.text(280, 318, 'each level splits in two', { a: 'middle', c: 'nt' });
    function bandBox(top, bot, full) {
      var b = full ? K.rect(420, top, 100, bot - top, 'f-metalfill') : '', yy;
      for (yy = top; yy <= bot + 0.1; yy += (bot - top) / Math.round((bot - top) / 6.5)) b += K.line(420, yy, 520, yy, 'th');
      return b;
    }
    c3 += K.arrow(340, 186, 412, 186, 'th') + bandBox(258, 278, true) + bandBox(160, 212, true) + bandBox(70, 122, false) + K.text(470, 318, 'levels crowd into bands', { a: 'middle', c: 'nt' });
    var c4 = K.line(420, 122, 520, 122, 'k') + K.line(420, 160, 520, 160, 'k') + K.text(414, 127, 'E_C', { a: 'end' }) + K.text(414, 165, 'E_V', { a: 'end' }) +
      K.darrow(440, 124, 440, 158, 'pu') + K.text(448, 146, 'gap E_G: no levels', { c: 'tpu' }) +
      K.text(530, 92, 'conduction band', { c: 'tb' }) + K.text(530, 110, 'empty at 0 K', { c: 'sm' }) +
      K.text(530, 184, 'valence band', { c: 'tb' }) + K.text(530, 202, 'full at 0 K', { c: 'sm' }) + K.text(530, 273, 'inner electrons', { c: 'tm sm' });
    s += K.g(1, c1) + K.g(2, c2) + K.g(3, c3) + K.g(4, c4);
    return K.svg(W, H, s, { label: 'Atomic energy levels spreading into energy bands' });
  };

  // the simplified band diagram, built as a recipe
  F.s1b_bandBasic = function () {
    var W = 640, H = 300, yC = 98, yV = 208, xa = 130, xb = 470, s = '', k;
    s += K.g(1, K.arrow(80, H - 34, W - 50, H - 34, 'k') + K.text(W - 50, H - 12, 'distance x', { a: 'end', c: 'tb' }) + K.arrow(80, H - 34, 80, 22, 'k') + vtext(58, 150, 'electron energy', 'tb'));
    var cb = K.line(xa, yC, xb, yC, 'k') + K.text(xa - 6, yC + 5, 'E_C', { a: 'end' }), vb = K.line(xa, yV, xb, yV, 'k') + K.text(xa - 6, yV + 5, 'E_V', { a: 'end' });
    for (k = 1; k <= 4; k++) { cb += K.line(xa, yC - k * 11, xb, yC - k * 11, 'gd'); vb += K.line(xa, yV + k * 11, xb, yV + k * 11, 'gd'); }
    s += K.g(2, cb + K.text(xb + 10, yC - 22, 'conduction band', { c: 'tb' }) + K.note(xb + 10, yC + 5, 'E_C = its bottom edge'));
    s += K.g(3, vb + K.text(xb + 10, yV + 34, 'valence band', { c: 'tb' }) + K.note(xb + 10, yV + 5, 'E_V = its top edge'));
    s += K.g(4, K.darrow(300, yC + 2, 300, yV - 2, 'pu') + K.text(309, 148, 'E_G = E_C − E_V', { c: 'tpu' }) + K.text(309, 168, '1.12 eV for silicon', { c: 'tpu' }) + K.text(142, 158, 'the gap: no states', { c: 'nt' }));
    return K.svg(W, H, s, { label: 'The simplified energy band diagram: E_C, E_V and the gap E_G' });
  };

  // compact band diagram of pure Si with axes, for side by side pairs.  o:{title,pairs,full,jump}
  function pure(o) {
    var W = 330, H = 290, yC = 96, yV = 196, xa = 86, xb = 276, s = '', k;
    s += K.text(W / 2 + 14, 24, o.title, { a: 'middle', c: 'tb' });
    s += K.arrow(50, H - 30, W - 18, H - 30, 'k') + K.text(W - 18, H - 10, 'x', { a: 'end', c: 'tb' }) + K.arrow(50, H - 30, 50, 34, 'k') + vtext(30, 150, 'electron energy', 'sm');
    s += K.line(xa, yC, xb, yC, 'k') + K.text(xa - 5, yC + 5, 'E_C', { a: 'end' }) + K.line(xa, yV, xb, yV, 'k') + K.text(xa - 5, yV + 5, 'E_V', { a: 'end' });
    s += K.darrow(xa + 26, yC + 2, xa + 26, yV - 2, 'pu') + K.text(xa + 33, (yC + yV) / 2 + 5, 'E_G', { c: 'tpu' });
    if (o.full) s += K.rect(xa, yV, xb - xa, 36, 'f-metalfill') + K.text((xa + xb) / 2, yV + 23, 'full', { a: 'middle', c: 'sm' }) + K.text((xa + xb) / 2, yC - 12, 'empty', { a: 'middle', c: 'sm' });
    for (k = 0; k < (o.pairs || 0); k++) {
      var x = xa + 96 + k * 44;
      s += K.el(x, yC - 9) + K.ho(x, yV + 9);
      if (k === 0 && o.jump) s += K.arrow(x, yV - 2, x, yC + 3, 'bl');
    }
    if (o.note) s += K.text(W / 2 + 14, H - 54, o.note, { a: 'middle', c: 'nt' });
    return K.svg(W, H, s, { label: 'Band diagram of pure silicon, ' + o.title });
  }
  F.s1b_pure0_300 = function () {
    return K.pair(pure({ title: 'Pure Si at 0 K', full: true }), pure({ title: 'Pure Si at 300 K', pairs: 2, jump: true }));
  };

  // bond picture and band picture of the same event.  o:{k:pairs (widget), steps:true}
  F.s1b_bondBand = function (o) {
    o = o || {};
    var W = 700, H = 296, yC = 112, yV = 226, xa = 430, xb = 650, s = '', i;
    var order = [[1, 0, 'h'], [0, 1, 'v'], [1, 2, 'h'], [2, 1, 'v'], [0, 0, 'h']], spots = [[256, 118], [22, 250], [256, 262], [262, 190], [22, 118]];
    var k = o.k != null ? o.k : 1, st = o.steps ? 1 : 0, L = lat({ ox: 62, oy: 86, sp: 72, broken: order.slice(0, k) });
    s += K.text(134, 26, 'bond picture', { a: 'middle', c: 'tb' }) + K.text((xa + xb) / 2, 26, 'band picture', { a: 'middle', c: 'tb' });
    s += L.bonds + K.g(st * 2, L.holes) + L.atoms;
    s += K.line(xa, yC, xb, yC, 'k') + K.line(xa, yV, xb, yV, 'k') + K.text(xa - 6, yC + 5, 'E_C', { a: 'end' }) + K.text(xa - 6, yV + 5, 'E_V', { a: 'end' });
    s += K.text((xa + xb) / 2, yC - 34, 'conduction band', { a: 'middle', c: 'tm sm' }) + K.text((xa + xb) / 2, yV + 46, 'valence band', { a: 'middle', c: 'tm sm' });
    var fr = '', be = '';
    for (i = 0; i < k; i++) {
      var bx = xa + 50 + i * 36;
      fr += K.el(spots[i][0], spots[i][1], 5);
      be += K.el(bx, yC - 9) + K.ho(bx, yV + 9);
    }
    s += K.g(st * 2, fr + be);
    if (o.steps) {
      s += K.g(2, K.arrow(182, 90, 248, 114, 'bl', 5) + K.arrow(xa + 50, yV - 2, xa + 50, yC + 3, 'bl') + K.text(xa + 60, (yC + yV) / 2 + 5, 'needs at least E_G', { c: 'tpu' }));
      s += K.g(3, K.text(178, 64, 'hole', { a: 'middle', c: 'trd' }) + K.text(266, 144, 'free', { c: 'tbl' }) + K.text(266, 161, 'electron', { c: 'tbl' }) +
        K.text(xa + 62, yC - 4, 'free electron', { c: 'tbl' }) + K.text(xa + 62, yV + 14, 'hole', { c: 'trd' }) +
        K.darrow(322, 200, 392, 200, 'og') + K.text(357, 190, 'same event', { a: 'middle', c: 'nt' }));
    }
    return K.svg(W, H, s, { label: 'A broken bond in the lattice is an electron lifted from the valence band to the conduction band' });
  };

  // pure, n-type and p-type as the slides draw them (carriers only, no E_F yet)
  F.s1b_three = function () {
    var W = 640, H = 256, B = K.band({ yTop: 88, eTop: EG, ppe: 96 }), s = '';
    [['pure Si', 'f-i', 2, 2, 'a few of each'], ['n-type Si', 'f-n', 7, 1, 'more free electrons'], ['p-type Si', 'f-p', 1, 7, 'more free holes']].forEach(function (p, k) {
      var x = 52 + k * 205;
      s += K.g(k + 1, flat(B, { x: x, w: 140, name: p[0], cls: p[1], els: p[2], hos: p[3] }) + K.text(x + 70, H - 8, p[4], { a: 'middle', c: 'nt' }));
    });
    return K.svg(W, H, s, { label: 'Band diagrams of pure, n-type and p-type silicon showing where the carriers are' });
  };

  // metal, semiconductor, insulator.  o:{quiz:true} shuffles them and hides the names
  F.s1b_msi = function (o) {
    o = o || {};
    var W = 660, H = o.quiz ? 300 : 322, s = '', w = 150, xs = [40, 255, 470];
    var kinds = o.quiz ? ['ins', 'metal', 'semi'] : ['metal', 'semi', 'ins'], step = { metal: 1, ins: 2, semi: 3 };
    kinds.forEach(function (kind, k) {
      var x = xs[k], g = '';
      if (kind === 'metal') {
        g += K.rect(x, 170, w, 80, 'f-metalfill') + K.line(x, 90, x + w, 90, 'th') + K.line(x, 250, x + w, 250, 'th') + K.line(x, 90, x, 250, 'th') + K.line(x + w, 90, x + w, 250, 'th') + K.line(x, 170, x + w, 170, 'gd');
        g += K.text(x + w / 2, 135, 'empty states', { a: 'middle', c: 'sm' }) + K.text(x + w / 2, 215, 'full', { a: 'middle', c: 'sm' });
        if (!o.quiz) g += tab(x, w, 'metal', 'f-metal') + K.text(x + w / 2, 276, 'one band, part full', { a: 'middle', c: 'nt' }) + K.text(x + w / 2, 294, 'no gap to cross', { a: 'middle', c: 'nt' });
      } else {
        var semi = kind === 'semi', yc = semi ? 126 : 82, yv = semi ? 188 : 232, ct = semi ? 82 : 52, vbot = semi ? 250 : 262;
        g += K.rect(x, yv, w, vbot - yv, 'f-metalfill') + K.line(x, yv, x + w, yv, 'k') + K.line(x, yc, x + w, yc, 'k') + K.line(x, ct, x + w, ct, 'th') + K.line(x, ct, x, yc, 'th') + K.line(x + w, ct, x + w, yc, 'th');
        g += K.text(x - 6, yc + 5, 'E_C', { a: 'end' }) + K.text(x - 6, yv + 5, 'E_V', { a: 'end' });
        g += K.darrow(x + 22, yc + 2, x + 22, yv - 2, 'pu') + K.text(x + 30, (yc + yv) / 2 + 5, o.quiz ? 'E_G' : semi ? 'E_G about 1 eV' : 'E_G very large', { c: 'tpu' });
        if (semi) g += K.el(x + 60, yc - 9) + K.el(x + 100, yc - 9) + K.ho(x + 60, yv + 10) + K.ho(x + 100, yv + 10) + K.text(x + w / 2, vbot - 12, 'nearly full', { a: 'middle', c: 'sm' });
        else g += K.text(x + w / 2, yc - 10, 'empty', { a: 'middle', c: 'sm' }) + K.text(x + w / 2, yv + 20, 'full', { a: 'middle', c: 'sm' });
        if (!o.quiz) g += tab(x, w, semi ? 'semiconductor' : 'insulator', 'f-i') + K.text(x + w / 2, semi ? 276 : 286, semi ? 'small gap: heat lifts' : 'huge gap: no carriers', { a: 'middle', c: 'nt' }) + (semi ? K.text(x + w / 2, 294, 'a few electrons across', { a: 'middle', c: 'nt' }) : '');
      }
      if (o.quiz) g += K.text(x + w / 2, 290, '(' + 'abc'.charAt(k) + ')', { a: 'middle', c: 'tb lg' });
      s += K.g(o.quiz ? 0 : step[kind], g);
    });
    return K.svg(W, H, s, { label: 'Band pictures of a metal, a semiconductor and an insulator' });
  };

  // heat slider: the lattice and the band diagram change together
  Wd.s1b_heatBands = function (host) {
    function nb(T) { return T < 200 ? 0 : T < 350 ? 1 : T < 450 ? 2 : T < 550 ? 3 : 5; }
    K.widget(host, {
      controls: [{ id: 'T', type: 'range', label: 'Temperature', min: 0, max: 600, step: 100, value: 0, fmt: function (v) { return v + ' K'; } }],
      draw: function (st) { return F.s1b_bondBand({ k: nb(st.T) }); },
      readout: function (st) {
        var k = nb(st.T);
        if (!k) return '**0 K.** No broken bonds. Valence band full, conduction band empty. No carriers.';
        return '**' + k + ' broken bond' + (k > 1 ? 's' : '') + '** = ' + k + ' electron' + (k > 1 ? 's' : '') + ' in the conduction band + ' + k + ' hole' + (k > 1 ? 's' : '') + ' in the valence band.';
      }
    });
  };

  // slide-style question: n-type lattice beside an empty band diagram
  F.s1b_nLat = function () {
    var W = 640, H = 270, L = lat({ ox: 70, oy: 64, sp: 72, dopant: { i: 1, j: 1, sym: 'P' } }), s = '';
    var xa = 400, xb = 600, yC = 100, yV = 196;
    s += L.bonds + L.atoms + K.el(166, 118, 5) + K.text(254, 84, 'spare\nelectron', { c: 'tbl sm' }) + K.arrow(256, 96, 174, 116, 'bl', 4);
    s += K.text(140, H - 8, 'n-type Si (phosphorus), 300 K', { a: 'middle', c: 'tb' });
    s += K.line(xa, yC, xb, yC, 'k') + K.line(xa, yV, xb, yV, 'k') + K.text(xa - 6, yC + 5, 'E_C', { a: 'end' }) + K.text(xa - 6, yV + 5, 'E_V', { a: 'end' });
    s += K.text((xa + xb) / 2, yC - 30, 'A ?', { a: 'middle', c: 'tb lg' }) + K.text((xa + xb) / 2, (yC + yV) / 2 + 6, 'B ?', { a: 'middle', c: 'tb lg' }) + K.text((xa + xb) / 2, yV + 40, 'C ?', { a: 'middle', c: 'tb lg' });
    return K.svg(W, H, s, { label: 'n-type lattice beside a band diagram with three regions A, B and C' });
  };

  // slide-style question: carriers drawn inside the gap
  F.s1b_gapQ = function () {
    var W = 640, H = 240, xa = 150, xb = 420, yC = 90, yV = 170, s = '', k;
    for (k = 0; k < 4; k++) s += K.line(xa, yC - k * 10, xb, yC - k * 10, k ? 'gd' : 'k');
    for (k = 0; k < 4; k++) s += K.line(xa, yV + k * 10, xb, yV + k * 10, k ? 'gd' : 'k');
    s += K.text(xa - 6, yC + 5, 'E_C', { a: 'end' }) + K.text(xa - 6, yV + 5, 'E_V', { a: 'end' });
    s += K.el(250, 118) + K.el(290, 140) + K.ho(330, 126);
    s += K.darrow(440, yC + 2, 440, yV - 2, 'pu') + K.text(450, 135, 'E_G', { c: 'tpu' });
    s += K.note(500, 214, 'carriers drawn inside the gap', { a: 'end', to: [295, 146], from: [380, 200] });
    return K.svg(W, H, s, { label: 'A band diagram with an electron and a hole drawn inside the band gap' });
  };

  // slide-style question: which way is more hole energy?
  F.s1b_q150 = function () {
    var W = 640, H = 240, xa = 200, xb = 470, yC = 90, yV = 160, s = '';
    s += K.line(xa, yC, xb, yC, 'k') + K.line(xa, yV, xb, yV, 'k') + K.text(xb + 8, yC + 5, 'E_C') + K.text(xb + 8, yV + 5, 'E_V');
    s += K.arrow(96, 214, 96, 30, 'k') + vtext(80, 122, 'energy', 'tb');
    s += K.el(300, yC - 9) + K.el(340, yC - 9) + K.ho(300, yV + 10) + K.ho(340, yV + 10);
    s += K.arrow(150, yC - 6, 150, yC - 56, 'bl') + K.text(162, yC - 40, 'electron energy', { c: 'tbl sm' });
    s += K.arrow(150, yV + 6, 150, yV + 56, 'k') + K.text(162, yV + 54, 'this arrow ?', { c: 'tb' });
    return K.svg(W, H, s, { label: 'Band diagram with an arrow pointing downwards beside the valence band' });
  };

  // what the energy axis means for electrons and for holes.  o:{q:true} = the bare figure of Tutorial 1 Q17
  F.s1b_axis = function (o) {
    o = o || {};
    var W = 640, H = 270, yC = 108, yV = 176, xa = 230, xb = 500, s = '';
    s += K.line(xa, yC, xb, yC, 'k') + K.line(xa, yV, xb, yV, 'k') + K.text(xb + 8, yC + 5, 'E_C') + K.text(xb + 8, yV + 5, 'E_V');
    if (o.q) {
      s += K.el(xa + 34, yC - 30) + K.darrow(xa + 34, yC - 22, xa + 34, yC - 2, 'th', 4) + K.text(xa + 48, yC - 18, 'electron kinetic energy');
      s += K.ho(xa + 34, yV + 30) + K.darrow(xa + 34, yV + 2, xa + 34, yV + 22, 'th', 4) + K.text(xa + 48, yV + 26, 'hole kinetic energy');
      return K.svg(W, 230, s, { label: 'Band edges with an electron above E_C and a hole below E_V' });
    }
    s += K.g(1, K.arrow(96, 236, 96, 34, 'bl') + vtext(80, 135, 'more electron energy', 'tbl') + K.el(xa + 40, yC - 9) + K.el(xa + 70, yC - 9) + K.el(xa + 100, yC - 9) +
      K.el(xa + 170, yC - 48) + K.arrow(xa + 170, yC - 6, xa + 170, yC - 40, 'bl') + K.text(xa + 182, yC - 44, 'extra energy: higher up', { c: 'tbl' }));
    s += K.g(2, K.arrow(150, 34, 150, 236, 'rd') + vtext(134, 135, 'more hole energy', 'trd') + K.ho(xa + 40, yV + 9) + K.ho(xa + 70, yV + 9) + K.ho(xa + 100, yV + 9) +
      K.ho(xa + 170, yV + 48) + K.arrow(xa + 170, yV + 6, xa + 170, yV + 40, 'rd') + K.text(xa + 182, yV + 52, 'extra energy: deeper down', { c: 'trd' }));
    s += K.g(1, K.text(xa + 20, yC + 22, 'electrons settle at the bottom, like balls', { c: 'nt sm' })) + K.g(2, K.text(xa + 20, yV - 12, 'holes float to the top, like bubbles', { c: 'nt sm' }));
    return K.svg(W, H, s, { label: 'Electron energy increases upwards, hole energy increases downwards' });
  };

  /* =====================================================================
     Lesson 1.7  Fermi level and how many carriers
     ===================================================================== */
  function fd(E, EF, T) { if (T <= 0) return E < EF ? 1 : E > EF ? 0 : 0.5; return 1 / (1 + Math.exp((E - EF) / (8.617e-5 * T))); }
  function lg(v) { return Math.log(v) / Math.LN10; }
  // vertical energy axis with an E label
  function eaxis(x, y0, y1) { return K.arrow(x, y0, x, y1, 'k') + K.text(x + 6, y1 + 6, 'E', { c: 'tb' }); }

  // density of states beside the band diagram
  F.s1b_dos = function () {
    var W = 640, H = 300, B = K.band({ yTop: 50, eTop: 1.62, ppe: 108 }), s = '', x0 = 340, k;
    s += K.text(150, 26, 'band diagram', { a: 'middle', c: 'tb' }) + K.text(440, 26, 'density of states g(E)', { a: 'middle', c: 'tb' });
    s += K.g(1, flat(B, { x: 80, w: 150 }) + eaxis(x0, B.Y(-0.5) + 4, 44) + K.line(x0, B.Y(-0.5), x0 + 200, B.Y(-0.5), 'gd') + K.line(240, B.Y(EG), x0 + 190, B.Y(EG), 'gd') + K.line(240, B.Y(0), x0 + 190, B.Y(0), 'gd') + K.text(x0 + 200, B.Y(EG) + 5, 'E_C') + K.text(x0 + 200, B.Y(0) + 5, 'E_V'));
    var dc = '', dv = '';
    for (k = 0; k <= 40; k++) { var e = EG + 0.5 * k / 40; dc += (k ? 'L' : 'M') + r1(x0 + 150 * Math.sqrt((e - EG) / 0.5)) + ' ' + r1(B.Y(e)); }
    for (k = 0; k <= 40; k++) { var e2 = -0.5 * k / 40; dv += (k ? 'L' : 'M') + r1(x0 + 130 * Math.sqrt(-e2 / 0.5)) + ' ' + r1(B.Y(e2)); }
    s += K.g(2, K.path(dc, 'kk') + K.note(x0 + 156, B.Y(1.45), 'more states higher up', { to: [x0 + 118, B.Y(1.42)], from: [x0 + 154, B.Y(1.45) - 4] }));
    s += K.g(3, K.path(dv, 'kk') + K.note(x0 + 140, B.Y(-0.3), 'more states lower down', { to: [x0 + 100, B.Y(-0.3) - 6], from: [x0 + 138, B.Y(-0.3) - 4] }));
    s += K.g(4, K.line(x0, B.Y(EG), x0, B.Y(0), 'rd') + K.note(x0 + 30, B.Y(0.56) + 5, 'g(E) = 0 in the gap', { to: [x0 + 4, B.Y(0.56)], from: [x0 + 26, B.Y(0.56)] }));
    return K.svg(W, H, s, { label: 'Density of states: zero in the gap, growing away from each band edge' });
  };

  // Fermi function at three temperatures (energy across, like the slides)
  F.s1b_fermiT = function () {
    var W = 640, H = 300, P = K.plot({ x: 80, y: 50, w: 470, h: 190, xr: [-0.35, 0.35], yr: [0, 1.15], xl: 'electron energy E', yl: 'f(E)', zero: false, xt: [[0, 'E_F']], yt: [[1, '1'], [0.5, '1/2']] });
    P.add(K.g(1, K.path('M' + P.X(-0.35) + ' ' + P.Y(1) + 'L' + P.X(0) + ' ' + P.Y(1) + 'L' + P.X(0) + ' ' + P.Y(0) + 'L' + P.X(0.35) + ' ' + P.Y(0), 'kk') + K.text(P.X(-0.3), P.Y(1) - 10, 'T = 0 K', { c: 'tb' })));
    var c1 = '', c2 = '', i, e;
    for (i = 0; i <= 120; i++) { e = -0.35 + 0.7 * i / 120; c1 += (i ? 'L' : 'M') + r1(P.X(e)) + ' ' + r1(P.Y(fd(e, 0, 300))); c2 += (i ? 'L' : 'M') + r1(P.X(e)) + ' ' + r1(P.Y(fd(e, 0, 1000))); }
    P.add(K.g(2, K.path(c1, 'bl') + K.text(P.X(0.06), P.Y(0.86), '300 K', { c: 'tbl' })));
    P.add(K.g(3, K.path(c2, 'rd') + K.text(P.X(0.17), P.Y(0.3), '1000 K', { c: 'trd' }) + K.note(P.X(0.33), P.Y(0.62), 'hotter: the step\nsmears out', { a: 'end' })));
    P.add(K.g(4, K.line(P.X(-0.35), P.Y(0.5), P.X(0), P.Y(0.5), 'gd') + K.circ(P.X(0), P.Y(0.5), 6, 'pt') + K.note(P.X(-0.32), P.Y(0.28), 'every curve passes 1/2 at E_F', { to: [P.X(0) - 6, P.Y(0.5) + 4], from: [P.X(-0.12), P.Y(0.28) - 14] })));
    P.add(K.g(1, K.note(P.X(-0.17), P.Y(1) - 10, 'below E_F: full', {}) + K.note(P.X(0.03), P.Y(1) - 10, 'above E_F: empty', {})));
    return K.svg(W, H, P.out(), { label: 'Fermi-Dirac function at 0 K, 300 K and 1000 K' });
  };

  /* band diagram | g(E) | f(E) | carriers, on one shared energy axis (reader Fig. 20).
     o:{ef: eV above E_V, T: K, steps:true, title} */
  F.s1b_four = function (o) {
    o = o || {};
    var ef = o.ef != null ? o.ef : 0.95, T = o.T != null ? o.T : 300, st = o.steps ? 1 : 0;
    var W = 720, H = 330, B = K.band({ yTop: 52, eTop: 1.62, ppe: 112 }), s = '', yb = B.Y(-0.5), k;
    var kT = 8.617e-5 * T, n = T > 0 ? NC * Math.exp(-(EG - ef) / kT) : 0, p = T > 0 ? NV * Math.exp(-ef / kT) : 0;
    var px = [70, 235, 395, 545];
    s += K.g(st * 1, K.text(px[0] + 55, 26, 'band diagram', { a: 'middle', c: 'tb' }) + B.level(EG, px[0], px[0] + 110) + B.level(0, px[0], px[0] + 110) + B.label(px[0] - 6, EG, 'E_C', { a: 'end' }) + B.label(px[0] - 6, 0, 'E_V', { a: 'end' }));
    // g(E)
    var dc = '', dv = '';
    for (k = 0; k <= 30; k++) { var e = EG + 0.5 * k / 30, e2 = -0.5 * k / 30; dc += (k ? 'L' : 'M') + r1(px[1] + 100 * Math.sqrt((e - EG) / 0.5)) + ' ' + r1(B.Y(e)); dv += (k ? 'L' : 'M') + r1(px[1] + 90 * Math.sqrt(-e2 / 0.5)) + ' ' + r1(B.Y(e2)); }
    s += K.g(st * 2, K.text(px[1] + 50, 26, 'states g(E)', { a: 'middle', c: 'tb' }) + eaxis(px[1], yb + 4, 46) + K.path(dc, 'k') + K.path(dv, 'k'));
    // f(E)
    var fc = '';
    for (k = 0; k <= 200; k++) { var e3 = -0.5 + 2.12 * k / 200; fc += (k ? 'L' : 'M') + r1(px[2] + 100 * fd(e3, ef, T)) + ' ' + r1(B.Y(e3)); }
    s += K.g(st * 3, K.text(px[2] + 50, 26, 'f(E)', { a: 'middle', c: 'tb' }) + eaxis(px[2], yb + 4, 46) + K.line(px[2] + 50, 46, px[2] + 50, yb, 'gd') + K.line(px[2] + 100, 46, px[2] + 100, yb, 'gd') +
      K.text(px[2], yb + 18, '0', { a: 'middle', c: 'sm' }) + K.text(px[2] + 50, yb + 18, '1/2', { a: 'middle', c: 'sm' }) + K.text(px[2] + 100, yb + 18, '1', { a: 'middle', c: 'sm' }) + K.path(fc, 'kk'));
    // carriers: sketch, size on a log scale
    function sc(v) { return v <= 0 ? 0 : K.clamp((lg(v) - 2) / 17, 0, 1); }
    var w = Math.max(0.05, 0.07 * Math.sqrt(T / 300)), an = 120 * sc(n), ap = 120 * sc(p), cn = '', cp = '';
    for (k = 0; k <= 40; k++) { var u = 6 * k / 40, b = Math.sqrt(u) * Math.exp(-u) / 0.429; cn += (k ? 'L' : 'M') + r1(px[3] + an * b) + ' ' + r1(B.Y(EG + u * w)); cp += (k ? 'L' : 'M') + r1(px[3] + ap * b) + ' ' + r1(B.Y(-u * w)); }
    var car = K.text(px[3] + 60, 26, 'carriers', { a: 'middle', c: 'tb' }) + eaxis(px[3], yb + 4, 46);
    if (an > 1) car += K.path(cn + 'Z', 'f-bl') + K.path(cn, 'bl') + K.text(px[3] + an * 0.6 + 8, B.Y(EG + w) - 8, 'n', { c: 'tbl tb' });
    if (ap > 1) car += K.path(cp + 'Z', 'f-rd') + K.path(cp, 'rd') + K.text(px[3] + ap * 0.6 + 8, B.Y(-w) + 20, 'p', { c: 'trd tb' });
    car += K.text(px[3] + 60, yb + 18, 'sketch, log scale', { a: 'middle', c: 'tm sm' });
    s += K.g(st * 4, car);
    // E_F across every panel
    s += K.g(st * 3, B.level(ef, px[0], px[3] + 135, 'ef') + K.text(px[3] + 140, B.Y(ef) + 5, 'E_F', { c: 'tb' }));
    return K.svg(W, H, s, { label: 'Band diagram, density of states, Fermi function and carrier density on one energy axis' });
  };

  // Fermi function widget: temperature and E_F position
  Wd.s1b_fermi = function (host) {
    K.widget(host, {
      controls: [
        { id: 'T', type: 'range', label: 'Temperature', min: 0, max: 1000, step: 50, value: 300, fmt: function (v) { return v + ' K'; } },
        { id: 'ef', type: 'range', label: 'Where $E_F$ sits', min: 0.12, max: 1.0, step: 0.02, value: 0.56, fmt: function (v) { return v.toFixed(2) + ' eV above $E_V$'; } }
      ],
      draw: function (st) { return F.s1b_four({ ef: st.ef, T: st.T }); },
      readout: function (st) {
        if (st.T === 0) return '**0 K**: $f(E)$ is a sharp step. Every state below $E_F$ is full, every state above is empty. No free carriers.';
        var kT = 8.617e-5 * st.T, n = NC * Math.exp(-(EG - st.ef) / kT), p = NV * Math.exp(-st.ef / kT);
        return '$f(E_F) = 1/2$ always. $n \\approx ' + K.sci(n, 2) + '\\ \\text{cm}^{-3}$, $p \\approx ' + K.sci(p, 2) + '\\ \\text{cm}^{-3}$. ' + (n > 10 * p ? '**More electrons**: $E_F$ is nearer $E_C$.' : p > 10 * n ? '**More holes**: $E_F$ is nearer $E_V$.' : 'About as many electrons as holes: $E_F$ near the middle.');
      }
    });
  };

  // Tutorial 1 Q11: three band diagrams with E_F in different places
  F.s1b_q11 = function () {
    var W = 660, H = 254, B = K.band({ yTop: 56, eTop: EG, ppe: 120 }), s = '';
    [[0.56, '(a)'], [1.0, '(b)'], [0.12, '(c)']].forEach(function (c, k) {
      var x = 62 + k * 212;
      s += K.rect(x, 26, 150, B.Y(EG) - 26, 'f-n') + K.rect(x, B.Y(0), 150, 36, 'f-metalfill');
      s += flat(B, { x: x, w: 150, ef: c[0] }) + K.text(x + 75, H - 6, c[1], { a: 'middle', c: 'tb lg' });
    });
    return K.svg(W, H, s, { label: 'Three band diagrams with E_F near the middle, near E_C and near E_V' });
  };

  // distance to the band edge sets the number (slide 165)
  F.s1b_dist = function () {
    var W = 660, H = 292, B = K.band({ yTop: 64, eTop: EG, ppe: 150 }), s = '';
    s += K.g(1, flat(B, { x: 60, w: 200, name: 'n-type', cls: 'f-n', ef: 0.93 }) + B.gap(230, 0.93, EG, 'E_C − E_F', { side: 'l' }) + B.els(cst(EG), 70, 180, 5) +
      K.note(160, H - 8, 'small gap to E_C: many electrons', { a: 'middle' }));
    s += K.g(2, flat(B, { x: 400, w: 200, name: 'p-type', cls: 'f-p', ef: 0.19 }) + B.gap(570, 0, 0.19, 'E_F − E_V', { side: 'l' }) + B.hos(cst(0), 410, 520, 5) +
      K.note(500, H - 8, 'small gap to E_V: many holes', { a: 'middle' }));
    return K.svg(W, H, s, { label: 'The distance from E_F to a band edge sets the number of carriers' });
  };

  // intrinsic: E_F = E_i, a hair below mid-gap
  F.s1b_ei = function () {
    var W = 640, H = 250, B = K.band({ yTop: 44, eTop: EG, ppe: 150 }), s = '', ei = 0.5525;
    s += flat(B, { x: 120, w: 260, name: 'intrinsic Si', ef: ei, efLab: 'E_F = E_i' });
    s += B.level(EG / 2, 120, 380, 'gd') + K.note(250, B.Y(0.8), 'exact middle (E_G/2)', { to: [310, B.Y(EG / 2) - 3], from: [300, B.Y(0.8) + 6] });
    s += B.gap(160, ei, EG, '', {}) + B.gap(160, 0, ei, '', {});
    s += K.text(168, B.Y(0.84) + 5, 'E_C − E_i', { c: 'tpu' }) + K.text(168, B.Y(0.28) + 5, 'E_i − E_V', { c: 'tpu' });
    s += K.note(400, B.Y(ei) + 30, 'E_i is 7.5 meV below the\nmiddle, because N_V < N_C', {});
    return K.svg(W, H, s, { label: 'In intrinsic silicon E_F equals E_i, very close to mid-gap' });
  };

  // Rule 1 picture with E_i, built up
  F.s1b_efThree = function () {
    var W = 660, H = 270, B = K.band({ yTop: 74, eTop: EG, ppe: 112 }), s = '';
    [['intrinsic', 'f-i', 0.56, 1, 1], ['n-type', 'f-n', 0.91, 6, 0], ['p-type', 'f-p', 0.21, 0, 6]].forEach(function (c, k) {
      var x = 62 + k * 210;
      s += K.g(k + 1, flat(B, { x: x, w: 140, name: c[0], cls: c[1], ei: k > 0, lab: true, ef: c[2] }) + (c[3] ? B.els(cst(EG), x + 10, x + 130, c[3]) : '') + (c[4] ? B.hos(cst(0), x + 10, x + 130, c[4]) : ''));
    });
    s += K.g(2, K.note(272, H - 8, 'E_F above E_i: n > p', { a: 'start' }));
    s += K.g(3, K.note(482, H - 8, 'E_F below E_i: p > n', { a: 'start' }));
    s += K.g(1, K.note(62, H - 8, 'E_F = E_i: n = p = n_i', {}));
    return K.svg(W, H, s, { label: 'Fermi level in intrinsic, n-type and p-type silicon' });
  };

  // n-type Si answers (Tutorial 1 Q12, Q14).  o:{ei:true}
  F.s1b_nSi = function (o) {
    o = o || {};
    var W = 560, H = 290, B = K.band({ yTop: 74, eTop: EG, ppe: 180 }), s = '', ef = 0.91;
    s += K.rect(140, 10, 280, 24, 'f-n') + K.text(280, 27, 'n-type Si', { a: 'middle', c: 'tb' });
    s += flat(B, { x: 140, w: 280, ef: ef, ei: o.ei }) + K.darrow(200, B.Y(EG) + 2, 200, B.Y(0) - 2, 'pu') + K.text(208, B.Y(0.28) + 5, 'E_G', { c: 'tpu' }) + B.els(cst(EG), 300, 410, 5);
    if (o.ei) s += B.gap(340, EG / 2, ef, 'E_F − E_i', {});
    else s += K.note(430, B.Y(ef) + 40, 'E_F close to E_C', { to: [415, B.Y(ef) + 6], from: [440, B.Y(ef) + 26] });
    return K.svg(W, H, s, { label: 'Band diagram of n-type silicon' + (o.ei ? ' with E_i' : '') });
  };

  // Rule 1 widget: doping moves E_F by kT ln(N/n_i)
  Wd.s1b_dope = function (host) {
    K.widget(host, {
      controls: [
        { id: 't', type: 'choice', label: 'Doping type', options: [['n', 'n-type (donors)'], ['p', 'p-type (acceptors)']], value: 'n' },
        { id: 'L', type: 'range', label: 'Doping $N$', min: 13, max: 19, step: 0.5, value: 16, fmt: function (v) { return '$' + K.sci(Math.pow(10, v), 2) + '\\ \\text{cm}^{-3}$'; } }
      ],
      draw: function (st) {
        var N = Math.pow(10, st.L);
        return K.stack({ w: 640, h: 300, regions: [{ type: st.t, N: N, name: st.t + '-type, N = ' + K.sci(N, 2).replace('\\times', '×') }] }, function (B, G) {
          var R = G.regs[0], x = G.x0 + 150;
          return B.gap(x, R._ei, R._ef, 'kT ln(N/n_i) = ' + Math.abs(R._phi).toFixed(2) + ' eV', {});
        });
      },
      readout: function (st) {
        var N = Math.pow(10, st.L), d = KT * Math.log(N / NI), maj = N, mino = NI * NI / N;
        return '$E_F$ is **' + d.toFixed(2) + ' eV ' + (st.t === 'n' ? 'above' : 'below') + '** $E_i$. ' + (st.t === 'n' ? '$n = ' + K.sci(maj, 2) + '$, $p = ' + K.sci(mino, 2) + '$' : '$p = ' + K.sci(maj, 2) + '$, $n = ' + K.sci(mino, 2) + '$') + ' cm$^{-3}$. Ten times more doping moves $E_F$ by $kT\\ln 10 = 0.06$ eV.';
      }
    });
  };

  /* =====================================================================
     Lesson 1.9  Band diagrams with a field: tilting
     ===================================================================== */
  // contact sign boxes at the ends of a bar tab
  function signs(x0, x1, V, y) {
    if (!V) return '';
    var L = V > 0 ? '+' : '−', R = V > 0 ? '−' : '+';
    return K.text(x0 - 14, y, L, { a: 'middle', c: 'tb lg' }) + K.text(x1 + 14, y, R, { a: 'middle', c: 'tb lg' });
  }
  /* uniform bar with V volts on the LEFT contact (right contact at 0 V).
     o:{type:'n'|'p', V, w, h, fix:true (fixed energy scale for the widget), ei, ef, field, car, cur, both, s:{bands,ef,field,car,cur}, title} */
  function bar(o) {
    var W = o.w || 640, H = o.h || 330, x0 = 90, x1 = W - 110, V = o.V || 0, S = o.s || {}, p = o.type === 'p';
    var efr = p ? 0.19 : 0.93, top = 80, s = '';
    var eTop = o.fix ? EG + 1.0 : EG + Math.max(0, -V), eBot = o.fix ? -1.0 : -Math.max(0, V);
    var ppe = Math.min(115, (H - top - 50) / (eTop - eBot)), B = K.band({ yTop: top, eTop: eTop, ppe: ppe });
    function off(x) { return -V * (1 - (x - x0) / (x1 - x0)); }
    function ec(x) { return EG + off(x); } function ev(x) { return off(x); } function ei(x) { return EG / 2 + off(x); } function ef(x) { return efr + off(x); }
    s += K.rect(x0, 12, x1 - x0, 24, p ? 'f-p' : 'f-n') + K.text((x0 + x1) / 2, 29, o.title || ((p ? 'p' : 'n') + '-type Si' + (V ? ', ' + Math.abs(V).toFixed(1) + ' V across it' : '')), { a: 'middle', c: 'tb' }) + signs(x0, x1, V, 30);
    s += K.g(S.bands, B.fn(ec, x0, x1) + B.fn(ev, x0, x1) + B.label(x1 + 7, ec(x1), 'E_C') + B.label(x1 + 7, ev(x1), 'E_V'));
    if (o.ei) s += K.g(S.bands, B.fn(ei, x0, x1, 'ei') + B.label(x1 + 7, ei(x1), 'E_i', { c: 'tm' }));
    if (o.ef !== false) {
      var yF = B.Y(ef(x1)) + 5, yV = B.Y(ev(x1)) + 5, yC = B.Y(ec(x1)) + 5;
      if (p && yV - yF < 17) yF = yV - 17; if (!p && yF - yC < 17) yF = yC + 17;
      s += K.g(S.ef, B.fn(ef, x0, x1, 'ef') + K.text(x1 + 7, yF, 'E_F', { c: 'tb' }));
      if (Math.abs(V) > 0.05) s += K.g(S.ef, K.line(x0 - 10, B.Y(ef(x1)), x1, B.Y(ef(x1)), 'gd') + B.gap(x0 - 22, ef(x0), ef(x1), 'eV', { side: 'l' }));
    }
    var mid = (x0 + x1) / 2, sl = V > 0 ? 1 : -1;   // sl = 1: bands rise to the right
    if (o.field !== false && Math.abs(V) > 0.05) s += K.g(S.field, K.arrow(sl > 0 ? mid - 90 : mid + 90, 58, sl > 0 ? mid + 90 : mid - 90, 58, 'gn') + K.text(mid, 52, 'electric field (points uphill)', { a: 'middle', c: 'tgn' }));
    if (o.car !== false) {
      var car = '', k, xs = [x0 + 60, x0 + 150, x0 + 240, x0 + 330];
      if (!p || o.both) xs.forEach(function (x, i) { if (x < x1 - 20) car += K.el(x, B.Y(ec(x)) - 9); });
      if (p || o.both) xs.forEach(function (x, i) { if (x < x1 - 20) car += K.ho(x + 30, B.Y(ev(x + 30)) + 10); });
      if (Math.abs(V) > 0.05) {
        var xe = mid - 20, xh = mid + 20;
        if (!p || o.both) car += K.arrow(xe, B.Y(ec(xe)) - 22, xe - sl * 70, B.Y(ec(xe - sl * 70)) - 22, 'bl') + K.text(xe - sl * 76, B.Y(ec(xe - sl * 76)) - 30, 'electrons roll down', { a: sl > 0 ? 'end' : 'start', c: 'tbl' });
        if (p || o.both) car += K.arrow(xh, B.Y(ev(xh)) + 24, xh + sl * 70, B.Y(ev(xh + sl * 70)) + 24, 'rd') + K.text(xh + sl * 76, B.Y(ev(xh + sl * 76)) + 40, 'holes float up', { a: sl > 0 ? 'start' : 'end', c: 'trd' });
      }
      s += K.g(S.car, car);
    }
    if (o.cur && Math.abs(V) > 0.05) s += K.g(S.cur, K.arrow(sl > 0 ? mid - 80 : mid + 80, H - 16, sl > 0 ? mid + 80 : mid - 80, H - 16, 'kk') + K.text(sl > 0 ? mid - 90 : mid + 90, H - 11, 'current I', { a: sl > 0 ? 'end' : 'start', c: 'tb' }));
    return { s: s, B: B, ec: ec, ev: ev, ef: ef, x0: x0, x1: x1, W: W, H: H };
  }
  F.s1b_bar = function (o) { var b = bar(o || {}); return K.svg(b.W, b.H, b.s, { label: 'Band diagram of a uniformly doped bar with a voltage across it' }); };

  // recipe: voltage profile, then flip it to get the bands
  F.s1b_tilt = function () {
    var W = 640, H = 450, x0 = 110, x1 = 500, s = '';
    s += K.g(1, K.rect(x0, 12, x1 - x0, 24, 'f-n') + K.text((x0 + x1) / 2, 29, 'n-type Si', { a: 'middle', c: 'tb' }) + signs(x0, x1, 1, 30));
    var P = K.plot({ x: x0, y: 84, w: x1 - x0, h: 70, xr: [0, 1], yr: [0, 1.2], yl: 'V(x)', zero: false });
    P.add(K.line(x0, P.Y(1), x1, P.Y(0.1), 'kk')).text(1.02, 0.1, 'low (−)', { c: 'sm' }).text(0.02, 1.08, 'high (+)', { c: 'sm' });
    s += K.g(1, P.out());
    var B = K.band({ yTop: 222, eTop: EG + 0.05, ppe: 108 }), V = 0.6;
    function ec(x) { return EG - V * (1 - (x - x0) / (x1 - x0)); } function ev(x) { return ec(x) - EG; } function ei(x) { return ec(x) - EG / 2; }
    s += K.g(2, K.arrow(70, B.Y(-0.7), 70, 192, 'k') + vtext(54, 320, 'electron energy', 'sm') + B.fn(ec, x0, x1) + B.label(x1 + 7, ec(x1), 'E_C') +
      K.note(x1 + 10, 196, 'E = −eV: the graph\nturned upside down', { a: 'start' }) + K.note(x0 - 4, B.Y(ec(x0)) - 30, '+ side lowest', { to: [x0 + 6, B.Y(ec(x0)) - 4], from: [x0 + 20, B.Y(ec(x0)) - 26] }));
    s += K.g(3, B.fn(ev, x0, x1) + B.fn(ei, x0, x1, 'ei') + B.label(x1 + 7, ev(x1), 'E_V') + B.label(x1 + 7, ei(x1), 'E_i', { c: 'tm' }) + B.gap(x0 + 90, ev(x0 + 90), ec(x0 + 90), '', {}) + K.text(x0 + 97, B.Y(ev(x0 + 90) + 0.3) + 5, 'E_G', { c: 'tpu' }) + B.gap(x1 - 60, ev(x1 - 60), ec(x1 - 60), '', {}) + K.text(x1 - 53, B.Y(ev(x1 - 60) + 0.3) + 5, 'E_G', { c: 'tpu' }));
    s += K.g(4, K.arrow(220, H - 14, 400, H - 14, 'gn') + K.text(310, H - 22, 'field: + to −, points uphill', { a: 'middle', c: 'tgn' }));
    return K.svg(W, H, s, { label: 'Drawing tilted bands: voltage profile, then electron energy is the voltage turned upside down' });
  };

  // drift on the band diagram, built up
  F.s1b_roll = function () {
    var b = bar({ type: 'n', V: 0.6, both: true, cur: true, ef: false, h: 340, s: { field: 2, car: 3, cur: 4 } });
    return K.svg(b.W, b.H, b.s, { label: 'Tilted bands: electrons roll down, holes float up, current flows from + to −' });
  };

  // kinetic energy and scattering (slide 180)
  F.s1b_scatter = function () {
    var W = 640, H = 290, x0 = 80, x1 = 540, B = K.band({ yTop: 70, eTop: 1.4, ppe: 140 }), s = '', k;
    function ec(x) { return 0.2 + 1.0 * (x - x0) / (x1 - x0); }
    s += K.g(1, K.arrow(x0 - 30, H - 14, x0 - 30, 40, 'k') + vtext(x0 - 46, 160, 'electron energy', 'sm') + B.fn(ec, x0, x1) + B.label(x1 + 7, ec(x1), 'E_C') + K.text(x1 - 20, B.Y(ec(x1 - 40)) - 30, 'A', { c: 'tb' }) + K.el(x1 - 40, B.Y(ec(x1 - 40)) - 7) +
      K.arrow(200, 30, 380, 30, 'gn') + K.text(290, 24, 'electric field (uphill)', { a: 'middle', c: 'tgn' }));
    var xa = x1 - 40, xb = xa - 130;
    s += K.g(2, K.line(xa, B.Y(ec(xa)) - 7, xb, B.Y(ec(xa)) - 7, 'bld') + K.arrow(xa - 10, B.Y(ec(xa)) - 18, xb + 20, B.Y(ec(xa)) - 18, 'bl') +
      K.darrow(xb - 10, B.Y(ec(xa)) - 6, xb - 10, B.Y(ec(xb)) - 2, 'pu') + K.text(xb - 16, (B.Y(ec(xa)) + B.Y(ec(xb))) / 2 + 2, 'KE', { a: 'end', c: 'tpu' }) +
      K.note(320, 56, 'total energy stays the same,\nso height above E_C = kinetic energy', { a: 'middle' }));
    s += K.g(3, K.el(xb, B.Y(ec(xb)) - 7) + K.text(xb + 4, B.Y(ec(xb)) + 22, 'B', { c: 'tb' }) + K.note(xb + 40, B.Y(ec(xb)) + 40, 'hits an atom: KE goes\nto the lattice (heat)', {}));
    var st = '', x = xb, y;
    for (k = 0; k < 2; k++) { var xn = x - 120; y = B.Y(ec(x)) - 7; st += K.line(x, y, xn, y, 'bld') + K.line(xn, y, xn, B.Y(ec(xn)) - 7, 'bld') + K.el(xn, B.Y(ec(xn)) - 7); x = xn; }
    s += K.g(4, st + K.note(x0 + 6, B.Y(ec(x0 + 40)) + 40, 'again and again: a staircase downhill\n= drift at a steady average speed', {}));
    return K.svg(W, H, s, { label: 'An electron gains kinetic energy rolling down E_C, then loses it in a collision' });
  };

  // Tutorial 1 Q18 circuit
  F.s1b_q18c = function () {
    var W = 420, H = 140, s = '';
    s += K.g(0, '');
    s += K.rect(110, 88, 200, 34, 'f-p') + K.rect(110, 88, 200, 34, 'th') + K.text(210, 110, 'p-Si', { a: 'middle', c: 'tb' });
    s += K.line(110, 105, 60, 105, 'k') + K.line(60, 105, 60, 44, 'k') + K.line(60, 44, 200, 44, 'k') + K.line(200, 28, 200, 60, 'kk') + K.line(214, 36, 214, 52, 'kk') + K.line(214, 44, 360, 44, 'k') + K.line(360, 44, 360, 105, 'k') + K.line(360, 105, 310, 105, 'k');
    s += K.text(207, 18, 'V', { a: 'middle', c: 'tb' });
    return K.svg(W, H, s, { label: 'p-type silicon bar with a battery across it' });
  };
  F.s1b_q18 = function () {
    var a = bar({ type: 'p', V: 0, w: 380, h: 280, car: true, title: 'unbiased p-Si' });
    var b = bar({ type: 'p', V: 0.5, w: 380, h: 280, car: true, title: 'biased p-Si' });
    return K.pair(K.svg(a.W, a.H, a.s, { label: 'unbiased p-Si: flat bands' }), K.svg(b.W, b.H, b.s, { label: 'biased p-Si: bands tilt, + side lower' }));
  };

  // tilt widget
  Wd.s1b_tiltW = function (host) {
    K.widget(host, {
      controls: [
        { id: 't', type: 'choice', label: 'Bar', options: [['n', 'n-type'], ['p', 'p-type']], value: 'n' },
        { id: 'V', type: 'range', label: 'Voltage on the left end', min: -1, max: 1, step: 0.1, value: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' V'; } }
      ],
      draw: function (st) { var b = bar({ type: st.t, V: st.V, fix: true, cur: true, both: true, h: 380 }); return K.svg(b.W, b.H, b.s, { label: 'Band diagram of a bar with a voltage' }); },
      readout: function (st) {
        if (Math.abs(st.V) < 0.05) return '**No voltage**: bands flat, no field, $E_F$ flat. Carriers wander but there is no net drift.';
        var L = st.V > 0;
        return 'The **' + (L ? 'left' : 'right') + '** end is +, so its bands sit **' + Math.abs(st.V).toFixed(1) + ' eV lower**. Field points ' + (L ? 'right' : 'left') + ' (uphill). Electrons drift ' + (L ? 'left' : 'right') + ', holes drift ' + (L ? 'right' : 'left') + '. Current flows ' + (L ? 'left to right' : 'right to left') + ' inside the bar. **' + (st.t === 'n' ? 'Electrons' : 'Holes') + '** (the majority) carry almost all of it.';
      }
    });
  };

  // non-uniform doping, no voltage (slide 182)
  F.s1b_nonuni = function () {
    var W = 640, H = 400, x0 = 90, x1 = 520, mid = (x0 + x1) / 2, s = '';
    function N(x) { return 1e18 * Math.pow(10, -4 * (x - x0) / (x1 - x0)); }
    function gEc(x) { return KT * Math.log(NC / N(x)); } function gEv(x) { return gEc(x) - EG; } function gEi(x) { return gEc(x) - EG / 2; }
    var B = K.band({ yTop: 100, eTop: gEc(x1) + 0.05, ppe: 190 });
    s += K.rect(x0, 12, x1 - x0, 24, 'f-n') + K.text(mid, 29, 'n-type: doping falls from 10^{18} to 10^{14} cm^{-3}', { a: 'middle', c: 'tb' });
    s += K.g(1, B.level(0, x0, x1, 'ef') + B.label(x1 + 7, 0, 'E_F', { c: 'tb' }) + K.note(x0, B.Y(0) + 24, 'Rule 2: no voltage,\nso E_F is flat', {}));
    s += K.g(2, K.line(x0, B.Y(gEc(x0)), x0 + 40, B.Y(gEc(x0)), 'k') + K.line(x1 - 40, B.Y(gEc(x1)), x1, B.Y(gEc(x1)), 'k') + B.gap(x0 + 20, 0, gEc(x0), '', {}) + B.gap(x1 - 20, 0, gEc(x1), '', {}) +
      K.note(x0, 64, 'heavy doping: E_C close', { to: [x0 + 24, B.Y(gEc(x0)) - 6], from: [x0 + 30, 70] }) + K.note(x1, 64, 'light doping: E_C far', { a: 'end', to: [x1 - 24, B.Y(gEc(x1)) - 6], from: [x1 - 30, 70] }));
    s += K.g(3, B.fn(gEc, x0, x1) + B.fn(gEv, x0, x1) + B.fn(gEi, x0, x1, 'ei') + B.label(x1 + 7, gEc(x1), 'E_C') + B.label(x1 + 7, gEv(x1), 'E_V') + B.label(x1 + 7, gEi(x1), 'E_i', { c: 'tm' }) +
      B.els(gEc, x0 + 4, x0 + 150, 7) + B.els(gEc, x1 - 110, x1 - 20, 2));
    var xa = x0 + 190, xb = x0 + 290;
    s += K.g(4, K.arrow(250, H - 14, 400, H - 14, 'gn') + K.text(325, H - 22, 'built-in field (uphill)', { a: 'middle', c: 'tgn' }) +
      K.arrow(xa, B.Y(gEc(xa)) - 22, xb, B.Y(gEc(xb)) - 22, 'og') + K.text(xb + 6, B.Y(gEc(xb)) - 20, 'diffusion', { c: 'nt' }) +
      K.arrow(xb, B.Y(gEc(xb)) - 46, xa, B.Y(gEc(xa)) - 46, 'bl') + K.text(xa - 6, B.Y(gEc(xa)) - 44, 'drift (downhill)', { a: 'end', c: 'tbl' }));
    return K.svg(W, H, s, { label: 'Non-uniformly doped n-type silicon: flat E_F, sloping bands, built-in field' });
  };

  /* =====================================================================
     Lesson 1.8  Vacuum level, electron affinity, work function
     ===================================================================== */
  // semiconductor block measured from the vacuum level.  o:{x,w,efr (E_F above E_V), B, name, cls, chiX, phiX, phiLab, efLab, s:{...}}
  function vacBlock(B, o) {
    var x = o.x, w = o.w, S = o.s || {}, ev = 0, ec = EG, vac = EG + DCHI, ef = o.efr, s = '';
    if (o.name) s += K.g(S.name, tab(x, w, o.name, o.cls));
    s += K.g(S.bands, B.level(ec, x, x + w) + B.level(ev, x, x + w) + B.label(x + w + 6, ec, 'E_C') + B.label(x + w + 6, ev, 'E_V'));
    if (o.chiX) s += K.g(S.chi, K.arrow(o.chiX, B.Y(vac) + 2, o.chiX, B.Y(ec) - 2, 'pu', 6) + K.text(o.chiX + 7, (B.Y(vac) + B.Y(ec)) / 2 + 5, 'χ', { c: 'tpu lg' }));
    if (ef != null) {
      s += K.g(S.ef, B.level(ef, x, x + w, 'ef') + K.text(x + w + 6, B.Y(ef) + (Math.abs(ef - ec) < 0.25 ? 18 : Math.abs(ef - ev) < 0.25 ? -8 : 5), o.efLab || 'E_F', { c: 'tb' }));
      if (o.phiX) s += K.g(S.phi, K.arrow(o.phiX, B.Y(vac) + 2, o.phiX, B.Y(ef) - 2, 'bl', 6) + K.text(o.phiX + 7, (B.Y(vac) + B.Y(ec)) / 2 + 5, o.phiLab || 'φ', { c: 'tbl lg' }));
    }
    return s;
  }
  var DCHI = 1.5;   // chi is drawn shorter than to scale so the gap stays readable
  function vacLine(B, xa, xb, step) { return K.g(step, B.level(EG + DCHI, xa, xb, 'kk') + B.label(xa - 6, EG + DCHI, 'E_{vac}', { a: 'end', c: 'tb' }) + K.text(xb, B.Y(EG + DCHI) - 8, 'not to scale', { a: 'end', c: 'tm sm' })); }

  // the problem: two separate diagrams, no common reference (slide 170)
  F.s1b_noRef = function () {
    var W = 640, H = 270, s = '';
    var Bn = K.band({ yTop: 70, eTop: EG, ppe: 110 }), Bp = K.band({ yTop: 96, eTop: EG, ppe: 110 });
    s += K.g(1, flat(Bn, { x: 80, w: 170, name: 'n-Si', cls: 'f-n', ef: 0.93 }) + flat(Bp, { x: 400, w: 170, name: 'p-Si', cls: 'f-p', ef: 0.19 }));
    s += K.g(2, K.text(325, 120, '?', { a: 'middle', c: 'tb lg' }) + K.darrow(285, 130, 365, 130, 'og') + K.note(325, H - 8, 'how high is one compared with the other?', { a: 'middle' }));
    return K.svg(W, H, s, { label: 'n-Si and p-Si drawn separately, with no common energy reference' });
  };

  // photoelectric effect (slide 171)
  F.s1b_photo = function () {
    var W = 640, H = 300, B = K.band({ yTop: 60, eTop: 3.0, ppe: 70 }), s = '', xm = 300, ef = 0.6;
    s += K.g(1, K.rect(60, B.Y(ef), 240, B.Y(-0.6) - B.Y(ef), 'f-metalfill') + B.level(ef, 60, 300, 'ef') + B.label(66, ef + 0.22, 'E_F', { c: 'tb' }) + K.text(180, B.Y(-0.2), 'metal: filled up to E_F', { a: 'middle', c: 'sm' }) +
      K.line(xm, 30, xm, H - 10, 'th') + K.text(xm + 10, 40, 'outside: vacuum', { c: 'tm sm' }));
    s += K.g(2, B.level(ef + 2.0, 60, 600, 'kk') + B.label(54, ef + 2.0, 'E_{vac}', { a: 'end', c: 'tb' }) + K.note(600, B.Y(ef + 2.0) - 10, 'E_{vac}: electron at rest just outside', { a: 'end' }) +
      K.arrow(130, B.Y(ef + 2.0) + 2, 130, B.Y(ef) - 2, 'bl', 6) + K.text(138, B.Y(ef + 1.0) + 5, 'φ = 2.0 eV', { c: 'tbl' }) + K.text(138, B.Y(ef + 1.0) + 23, '(potassium)', { c: 'tbl sm' }));
    s += K.g(3, wave(580, B.Y(ef + 0.15), 308, B.Y(ef + 0.15), 'rd') + K.text(330, B.Y(ef + 0.45), '700 nm: 1.77 eV, less than φ: nothing leaves', { c: 'trd sm' }));
    s += K.g(4, wave(580, B.Y(ef + 1.35), 308, B.Y(ef + 0.9), 'bl') + K.text(380, B.Y(ef + 1.5), 'blue light: more than φ', { c: 'tbl sm' }) + K.el(250, B.Y(ef) - 9) + K.arrow(250, B.Y(ef) - 16, 250, B.Y(ef + 2.0) + 4, 'bl') + K.el(340, B.Y(ef + 2.0) - 9) + K.arrow(256, B.Y(ef + 2.0) - 10, 330, B.Y(ef + 2.0) - 10, 'bl', 5) + K.text(258, B.Y(ef + 1.0) + 5, 'freed', { c: 'tbl sm' }));
    return K.svg(W, H, s, { label: 'Photoelectric effect: a photon must give at least the work function to free an electron' });
  };

  // metal work function (slide 172)
  F.s1b_metalPhi = function () {
    var W = 600, H = 250, B = K.band({ yTop: 50, eTop: EG + DCHI, ppe: 70 }), s = '', ef = 0.5;
    s += vacLine(B, 120, 380, 1) + K.g(1, K.note(392, B.Y(EG + DCHI) + 5, 'the same for\nevery material', {}));
    s += K.g(2, K.rect(120, B.Y(ef), 260, B.Y(-0.4) - B.Y(ef), 'f-metalfill') + B.level(ef, 120, 380, 'ef') + B.label(386, ef, 'E_F', { c: 'tb' }) + K.text(250, B.Y(-0.05), 'metal: full up to E_F, no gap', { a: 'middle', c: 'sm' }) +
      K.arrow(250, B.Y(EG + DCHI) + 2, 250, B.Y(ef) - 2, 'bl', 6) + K.text(258, B.Y(1.6), 'φ  work function', { c: 'tbl' }));
    return K.svg(W, H, s, { label: 'Work function of a metal: from the vacuum level down to E_F' });
  };

  // semiconductor: chi and phi (slide 173), built as a recipe
  F.s1b_semiPhi = function (o) {
    o = o || {};
    var W = 600, H = 340, B = K.band({ yTop: 50, eTop: EG + DCHI, ppe: 92 }), s = '', efr = o.efr != null ? o.efr : 0.93;
    s += vacLine(B, 140, 400, 1);
    s += vacBlock(B, { x: 140, w: 260, efr: efr, chiX: 330, phiX: 220, s: { bands: 2, chi: 2, ef: 3, phi: 4 } });
    s += K.g(2, K.note(420, B.Y(EG + DCHI / 2), 'electron affinity χ:\nE_{vac} down to E_C.\nFixed: 4.05 eV for Si', {}));
    s += K.g(3, K.note(430, B.Y(0.5), 'E_F set by\nthe doping', { to: [404, B.Y(efr) + 2], from: [440, B.Y(0.5) - 14] }));
    s += K.g(4, K.note(30, B.Y(EG + DCHI / 2) + 20, 'work function φ:\nE_{vac} down to E_F.\nChanges with doping', {}));
    return K.svg(W, H, s, { label: 'Semiconductor measured from the vacuum level: electron affinity and work function' });
  };

  // n-Si and p-Si on one vacuum level (slide 174)
  F.s1b_np = function () {
    var W = 660, H = 394, B = K.band({ yTop: 64, eTop: EG + DCHI, ppe: 92 }), s = '';
    s += vacLine(B, 90, 610, 1);
    s += vacBlock(B, { x: 110, w: 190, efr: 0.93, name: 'n-Si', cls: 'f-n', chiX: 270, phiX: 160, phiLab: 'φ_n', s: { bands: 2, chi: 2, ef: 2, phi: 2 } });
    s += vacBlock(B, { x: 390, w: 190, efr: 0.19, name: 'p-Si', cls: 'f-p', chiX: 550, phiX: 440, phiLab: 'φ_p', s: { bands: 2, chi: 2, ef: 2, phi: 2 } });
    s += K.g(3, K.line(300, B.Y(0.93), 390, B.Y(0.93), 'gd') + B.gap(345, 0.19, 0.93, '', {}) + K.note(345, B.Y(0.19) + 50, 'E_F of n-Si is higher:\nφ_n < φ_p', { a: 'middle' }));
    return K.svg(W, H, s, { label: 'n-type and p-type silicon drawn on one vacuum level' });
  };

  // Tutorial 1 Q16 answer
  F.s1b_q16 = function () {
    var W = 600, H = 340, B = K.band({ yTop: 50, eTop: EG + DCHI, ppe: 92 }), s = '', efr = 0.09;
    s += vacLine(B, 140, 400, 0) + vacBlock(B, { x: 140, w: 260, efr: efr, chiX: 330, phiX: 200, phiLab: 'φ = 5.08', s: {} });
    s += K.text(338, (B.Y(EG + DCHI) + B.Y(EG)) / 2 + 26, '4.05 eV', { c: 'tpu sm' });
    s += B.level(EG / 2, 140, 400, 'ei') + B.label(134, EG / 2, 'E_i', { a: 'end', c: 'tm' }) + B.gap(270, 0, EG, '', {}) + K.text(277, B.Y(0.85) + 5, 'E_G', { c: 'tpu' });
    s += K.note(440, B.Y(0.5), 'E_F only 0.09 eV\nabove E_V: p-type', { to: [404, B.Y(0.09)], from: [450, B.Y(0.5) + 24] });
    return K.svg(W, H, s, { label: 'Tutorial 1 Q16: band diagram drawn from the vacuum level' });
  };

  // work function widget
  Wd.s1b_phi = function (host) {
    K.widget(host, {
      controls: [
        { id: 't', type: 'choice', label: 'Doping type', options: [['n', 'n-type'], ['p', 'p-type']], value: 'n' },
        { id: 'L', type: 'range', label: 'Doping $N$', min: 14, max: 19, step: 0.5, value: 16, fmt: function (v) { return '$' + K.sci(Math.pow(10, v), 2) + '\\ \\text{cm}^{-3}$'; } }
      ],
      draw: function (st) {
        var N = Math.pow(10, st.L), efr = st.t === 'n' ? EG - KT * Math.log(NC / N) : KT * Math.log(NV / N);
        var W = 600, H = 340, B = K.band({ yTop: 62, eTop: EG + DCHI, ppe: 92 }), s = '';
        s += vacLine(B, 140, 400, 0) + vacBlock(B, { x: 140, w: 260, efr: efr, chiX: 330, phiX: 220, name: (st.t === 'n' ? 'n' : 'p') + '-type Si', cls: st.t === 'n' ? 'f-n' : 'f-p', s: {} });
        s += K.text(420, B.Y(EG + DCHI / 2), 'χ = 4.05 eV (fixed)', { c: 'tpu' }) + K.text(420, B.Y(EG + DCHI / 2) + 22, 'φ = ' + (CHI + EG - efr).toFixed(2) + ' eV', { c: 'tbl' });
        return K.svg(W, H, s.replace('<text x="146" y="28"', '<text x="146" y="28"'), { label: 'Work function changes with doping' });
      },
      readout: function (st) {
        var N = Math.pow(10, st.L), efr = st.t === 'n' ? EG - KT * Math.log(NC / N) : KT * Math.log(NV / N);
        return '$E_C - E_F = ' + (EG - efr).toFixed(2) + '$ eV, so $\\phi = \\chi + (E_C - E_F) = 4.05 + ' + (EG - efr).toFixed(2) + ' = $ **' + (CHI + EG - efr).toFixed(2) + ' eV**.';
      }
    });
  };

})();
