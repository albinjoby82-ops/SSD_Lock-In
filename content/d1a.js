/* Stage 1, first half: figures and widgets. Carriers and currents. */
(function () {
  var F = SSD.figs, Wd = SSD.widgets;

  /* Si lattice in the bond model.
     o: {cols, rows, title, broken:[[i,j,'h'|'v']], free:[[x,y]], dopant:{i,j,sym}, spare:true, s:{atoms,bonds,broken,free,dopant}, notes:fn(P)->svg}
     A bond is drawn as a line with its 2 electrons on it. A broken bond shows a hole (red ring) where one electron was. */
  F.lattice = function (o) {
    o = o || {};
    var cols = o.cols || 3, rows = o.rows || 3, sp = 82, ox = o.ox || 70, oy = o.oy || 76, S = o.s || {};
    var W = o.w || ox * 2 + (cols - 1) * sp, H = o.h || oy + (rows - 1) * sp + 62, s = '', i, j;
    if (o.w && o.ox == null) ox = (W - (cols - 1) * sp) / 2;
    function P(i, j) { return [ox + i * sp, oy + j * sp]; }
    function isBroken(i, j, d) { return (o.broken || []).some(function (b) { return b[0] === i && b[1] === j && b[2] === d; }); }
    if (o.title) s += K.text(W / 2, 24, o.title, { a: 'middle', c: 'tb' });
    var bonds = '', stubs = '', holes = '';
    for (i = 0; i < cols; i++) for (j = 0; j < rows; j++) {
      var p = P(i, j);
      [['h', 1, 0], ['v', 0, 1]].forEach(function (d) {
        if (i + d[1] >= cols || j + d[2] >= rows) return;
        var mx = p[0] + d[1] * sp / 2, my = p[1] + d[2] * sp / 2, br = isBroken(i, j, d[0]);
        bonds += K.line(p[0] + d[1] * 18, p[1] + d[2] * 18, p[0] + d[1] * (sp - 18), p[1] + d[2] * (sp - 18), 'th');
        bonds += K.el(mx - d[1] * 8, my - d[2] * 8, 4);
        if (br) { holes += K.ho(mx + d[1] * 8, my + d[2] * 8, 5); bonds += K.g(S.broken ? -1 : 0, ''); }
        else bonds += K.el(mx + d[1] * 8, my + d[2] * 8, 4);
      });
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
        if (i + d[0] < 0 || i + d[0] >= cols || j + d[1] < 0 || j + d[1] >= rows) stubs += K.line(p[0] + d[0] * 18, p[1] + d[1] * 18, p[0] + d[0] * 34, p[1] + d[1] * 34, 'gd');
      });
    }
    s += K.g(S.bonds, bonds + stubs) + K.g(S.broken, holes);
    var atoms = '', dop = '';
    for (i = 0; i < cols; i++) for (j = 0; j < rows; j++) {
      var q = P(i, j), isD = o.dopant && o.dopant.i === i && o.dopant.j === j;
      if (isD) dop += K.circ(q[0], q[1], 18, o.dopant.sym === 'B' ? 'f-p' : 'f-n') + K.circ(q[0], q[1], 18, 'k') + K.text(q[0], q[1] + 6, o.dopant.sym, { a: 'middle', c: 'tb lg' });
      else atoms += K.circ(q[0], q[1], 17, 'f-w') + K.text(q[0], q[1] + 5, 'Si', { a: 'middle' });
    }
    s += K.g(S.atoms, atoms) + K.g(S.dopant || S.atoms, dop);
    var fr = ''; (o.free || []).forEach(function (f) { fr += K.el(f[0], f[1], 5.5); });
    s += K.g(S.free, fr);
    if (o.notes) s += o.notes(P, { W: W, H: H, sp: sp });
    return K.svg(W, H, s, { label: o.label || 'Silicon lattice in the bond model' });
  };

  F.si0K = function () {
    return F.lattice({ title: 'Pure silicon at 0 K', s: { atoms: 1, bonds: 2 }, w: 560, h: 330, notes: function (P, G) {
      var b = P(2, 1);
      return K.g(2, K.note(G.W - 8, b[1] - 6, 'one bond =\n2 shared electrons', { a: 'end', to: [b[0] + 4, b[1] + 41], from: [G.W - 120, b[1] + 22] })) +
        K.g(3, K.text(G.W / 2, G.H - 10, 'every electron is locked in a bond: nothing can move', { c: 'nt', a: 'middle' }));
    } });
  };
  F.si300K = function () {
    return F.lattice({ title: 'Pure silicon at 300 K', broken: [[1, 1, 'h']], free: [[420, 118]], s: { broken: 3, free: 2 }, w: 560, h: 330, notes: function (P, G) {
      var m = P(1, 1);
      return K.g(1, K.text(12, 60, 'heat shakes\nthe lattice', { c: 'nt' })) +
        K.g(2, K.arrow(m[0] + 52, m[1] - 8, 412, 122, 'bl') + K.text(432, 112, 'free electron (−)', { c: 'tbl' }) + K.text(432, 130, 'wanders anywhere', { c: 'tbl sm' })) +
        K.g(3, K.note(G.W - 8, G.H - 12, 'hole: the empty place in the bond (+)', { a: 'end', to: [m[0] + 50, m[1] + 8], from: [m[0] + 96, G.H - 28] }));
    } });
  };

  /* Heat slider: more heat, more broken bonds, always in pairs. */
  Wd.heat = function (host) {
    var order = [[1, 1, 'h'], [2, 0, 'v'], [0, 1, 'v'], [2, 2, 'h'], [0, 0, 'h']], spots = [[205, 112], [345, 150], [40, 200], [300, 282], [120, 40]];
    function nb(T) { return T < 200 ? 0 : T < 350 ? 1 : T < 450 ? 2 : T < 550 ? 3 : 5; }
    function ni(T) { return 1.45e10 * Math.pow(T / 300, 1.5) * Math.exp(-(1.12 / (2 * 8.62e-5)) * (1 / T - 1 / 300)); }
    K.widget(host, {
      controls: [{ id: 'T', type: 'range', label: 'Temperature', min: 0, max: 600, step: 50, value: 0, fmt: function (v) { return v + ' K'; } }],
      draw: function (st) {
        var n = nb(st.T);
        return F.lattice({ cols: 4, rows: 3, title: st.T === 0 ? 'No broken bonds' : n + ' broken bond' + (n > 1 ? 's' : '') + ' in this small piece', broken: order.slice(0, n), free: spots.slice(0, n), h: 320 });
      },
      readout: function (st) {
        if (st.T < 100) return 'Free electrons: **0**. Holes: **0**. Silicon is an insulator.';
        var v = ni(st.T);
        return 'Free electrons = holes = $n_i \\approx ' + K.sci(v, 2) + '\\ \\text{cm}^{-3}$' + (st.T === 300 ? ' (the value you are given in the exam)' : '');
      }
    });
  };

  /* Hole hopping: bond electrons hop one way, the empty place moves the other way. */
  Wd.holeHop = function (host) {
    K.widget(host, {
      controls: [{ id: 't', type: 'range', label: 'Time step', min: 0, max: 3, step: 1, value: 0, fmt: function (v) { return 'step ' + v; } }],
      draw: function (st) {
        var W = 600, H = 190, sp = 110, ox = 80, y = 100, s = '', i;
        s += K.arrow(200, 30, 400, 30, 'gn') + K.text(300, 22, 'electric field', { a: 'middle', c: 'tgn' });
        for (i = 0; i < 4; i++) {
          var mx = ox + i * sp + sp / 2;
          s += K.line(ox + i * sp + 18, y, ox + (i + 1) * sp - 18, y, 'th') + K.el(mx - 9, y, 4.5);
          s += i === st.t ? K.ho(mx + 9, y, 5.5) : K.el(mx + 9, y, 4.5);
        }
        for (i = 0; i < 5; i++) s += K.circ(ox + i * sp, y, 17, 'f-w') + K.text(ox + i * sp, y + 5, 'Si', { a: 'middle' });
        if (st.t > 0) {
          var from = ox + st.t * sp + sp / 2 + 9, to = ox + (st.t - 1) * sp + sp / 2 + 9;
          s += K.path('M' + from + ' ' + (y - 9) + 'Q' + (from + to) / 2 + ' ' + (y - 58) + ' ' + (to + 8) + ' ' + (y - 12), 'bl') + K.arrow(to + 12, y - 18, to + 4, y - 9, 'bl', 5);
          s += K.text((from + to) / 2, y - 44, 'an electron hopped left', { a: 'middle', c: 'tbl' });
        }
        s += K.arrow(ox + sp / 2 + 9, y + 44, ox + st.t * sp + sp / 2 + 9 + (st.t ? 0 : 30), y + 44, 'rd') + K.text(ox + sp / 2 + 9, y + 66, 'the hole has moved right', { c: 'trd' });
        return K.svg(W, H, s, { label: 'A hole moving as bond electrons hop' });
      },
      readout: function (st) { return st.t === 0 ? 'The hole starts in the bond on the left.' : 'Electrons hopped **left** ' + st.t + ' time' + (st.t > 1 ? 's' : '') + '. The hole moved **right** ' + st.t + ' place' + (st.t > 1 ? 's' : '') + '.'; }
    });
  };

  /* ================= Lesson 1.2: doping ================= */

  /* One dopant atom in the lattice, built up in 3 steps.
     o: {sym:'P'|'B', compact:true (small, for answers), title}
     The dopant sits in the right-hand column so its carrier can leave into clear space. */
  F.s1a_dope = function (o) {
    o = o || {}; var isP = o.sym !== 'B', c = !!o.compact, W = c ? 390 : 560, H = 330;
    var cx = 224, cy = 158, dx = cx + 22, dy = cy - 22;           // dopant centre, and the diagonal spot beside it
    var hx = 224, hy = 207;                                        // the bond that is one electron short (B)
    var title = o.title || (isP ? 'n-type: one P atom' : 'p-type: one B atom');
    return F.lattice({ title: title, ox: 60, w: W, h: H, dopant: { i: 2, j: 1, sym: isP ? 'P' : 'B' },
      broken: isP ? [] : [[2, 1, 'v']], s: { broken: c ? 0 : 2 }, label: title,
      notes: function () {
        var s = '';
        var g1 = c ? '' : (isP ? K.note(296, 292, 'phosphorus (P): 5 outer electrons', { to: [236, 172], from: [296, 284] })
                               : K.note(296, 66, 'boron (B): 3 outer electrons', { to: [237, 145], from: [296, 70] }));
        s += K.g(1, g1);
        if (isP) {
          s += K.g(c ? 0 : 2, K.el(dx, dy, 4.5), c ? '' : K.note(300, 200, '4 electrons bond.\n1 is spare: no bond for it', { to: [251, 141], from: [296, 196] }));
          s += K.g(c ? 0 : 3, K.circ(dx, dy, 6.5, 'f-wh'), K.ion(dx, dy, '+'), K.arrow(254, 128, c ? 322 : 462, c ? 70 : 62, 'bl'), K.el(c ? 330 : 470, c ? 64 : 58, 6),
            K.text(c ? 330 : 470, 38, c ? 'free e^−' : 'free electron (−)', { a: 'middle', c: 'tbl' }),
            K.note(c ? 272 : 330, 154, c ? 'P^+ (fixed)' : 'P^+ ion: fixed', { to: [255, 140], from: [c ? 270 : 326, 148] }));
        } else {
          s += K.g(c ? 0 : 2, c ? '' : K.note(300, 196, 'one bond is 1 electron\nshort: a hole', { to: [231, 207], from: [296, 192] }));
          if (c) return s + K.note(272, 222, 'hole (+):\nmissing electron', { to: [231, 208], from: [268, 214] });
          s += K.g(3, K.circ(hx, hy, 6.5, 'f-wh'), K.el(hx, hy, 4), K.ion(dx, dy, '-'), K.arrow(232, 214, c ? 324 : 462, c ? 278 : 286, 'rd'), K.ho(c ? 332 : 470, c ? 284 : 292, 6),
            K.text(c ? 332 : 470, c ? 312 : 318, c ? 'hole (+)' : 'hole (+) moves away', { a: 'middle', c: 'trd' }),
            K.note(c ? 272 : 330, 154, c ? 'B^− (fixed)' : 'B^− ion: fixed', { to: [255, 140], from: [c ? 270 : 326, 148] }));
        }
        return s;
      } });
  };
  F.s1a_dopeP = function () { return F.s1a_dope({ sym: 'P' }); };
  F.s1a_dopeB = function () { return F.s1a_dope({ sym: 'B' }); };
  F.s1a_q2 = function () { return K.pair(F.s1a_dope({ sym: 'B', compact: true, title: 'p-type Si (B)' }), F.s1a_dope({ sym: 'P', compact: true, title: 'n-type Si (P)' })); };

  /* The four charges in doped silicon: two move, two are fixed. */
  F.s1a_charges = function () {
    var s = '', cols = [[90, 'el', 'free electron', 'n', '−'], [240, 'ho', 'hole', 'p', '+'], [400, 'ip', 'donor ion', 'N_D^+', '+'], [550, 'in', 'acceptor ion', 'N_A^−', '−']];
    cols.forEach(function (c, k) {
      var x = c[0], y = 70, g = '';
      g += c[1] === 'el' ? K.el(x, y, 8) : c[1] === 'ho' ? K.ho(x, y, 8) : K.ion(x, y, c[1] === 'ip' ? '+' : '-');
      g += K.text(x, y + 38, c[2], { a: 'middle', c: 'tb' }) + K.text(x, y + 60, 'symbol ' + c[3], { a: 'middle' }) + K.text(x, y + 82, 'charge ' + c[4], { a: 'middle' });
      s += K.g(k < 2 ? 1 : 2, g);
    });
    s += K.g(1, K.line(30, 182, 300, 182, 'bl') + K.text(165, 204, 'they MOVE: they carry current', { a: 'middle', c: 'tbl' }));
    s += K.g(2, K.line(340, 182, 610, 182, 'gd') + K.text(475, 204, 'FIXED in the lattice: no current', { a: 'middle', c: 'tm' }));
    s += K.g(3, K.text(320, 240, 'charge neutrality:  all the + charges = all the − charges', { a: 'middle', c: 'nt' }));
    return K.svg(640, 256, s, { label: 'The four kinds of charge in doped silicon' });
  };

  /* Why n x p is fixed: generation depends only on T, recombination needs an electron to meet a hole. */
  F.s1a_genrec = function () {
    var s = '';
    // left: generation
    s += K.text(160, 26, 'Generation', { a: 'middle', c: 'tb' });
    s += K.circ(90, 110, 17, 'f-w') + K.text(90, 115, 'Si', { a: 'middle' }) + K.circ(230, 110, 17, 'f-w') + K.text(230, 115, 'Si', { a: 'middle' });
    s += K.line(108, 110, 212, 110, 'th') + K.el(150, 110, 4) + K.ho(170, 110, 5) + K.arrow(152, 102, 176, 58, 'bl', 5) + K.el(182, 52, 5.5);
    s += K.text(160, 158, 'heat breaks a bond', { a: 'middle' }) + K.text(160, 180, 'rate G set by T only', { a: 'middle', c: 'tpu' });
    // right: recombination
    s += K.text(480, 26, 'Recombination', { a: 'middle', c: 'tb' });
    s += K.circ(410, 110, 17, 'f-w') + K.text(410, 115, 'Si', { a: 'middle' }) + K.circ(550, 110, 17, 'f-w') + K.text(550, 115, 'Si', { a: 'middle' });
    s += K.line(428, 110, 532, 110, 'th') + K.el(470, 110, 4) + K.ho(490, 110, 5) + K.el(504, 52, 5.5) + K.arrow(500, 58, 492, 100, 'bl', 5);
    s += K.text(480, 158, 'an electron meets a hole', { a: 'middle' }) + K.text(480, 180, 'rate R = c × n × p', { a: 'middle', c: 'tpu' });
    s += K.line(320, 20, 320, 190, 'gd');
    s += K.text(320, 222, 'Equilibrium: G = R,  so  n × p = G ÷ c = a constant = n_i^2', { a: 'middle', c: 'nt' });
    return K.svg(640, 240, s, { label: 'Generation and recombination balance, which fixes n times p' });
  };

  /* text at a bigger size (the CSS fixes svg text at 15px, so set it in a style attribute) */
  function big(x, y, s, px, o) { return K.text(x, y, s, o).replace('<text', '<text style="font-size:' + px + 'px"'); }

  /* Big formula with the two subscripts explained (lecturer's naming). */
  F.s1a_subscript = function () {
    var s = '';
    s += big(250, 128, 'p_n', 52, { a: 'middle', c: 'tb' }) + big(320, 124, '=', 40, { a: 'middle' });
    s += big(400, 100, 'n_i²', 34, { a: 'middle' }) + K.line(358, 114, 442, 114, 'kk') + big(400, 152, 'N_D', 34, { a: 'middle' });
    s += K.note(40, 40, 'big letter: WHICH CARRIER\n(p = holes)', { to: [232, 96], from: [150, 56] });
    s += K.note(40, 200, 'small letter: WHICH MATERIAL\n(n = in n-type silicon)', { to: [272, 138], from: [232, 182] });
    s += K.note(480, 60, 'minority carriers\nare the few ones', { a: 'start' });
    return K.svg(640, 240, s, { label: 'p sub n means holes in n-type silicon' });
  };

  /* Log-scale bars: n and p see-saw about n_i.  Used by the widget and as a static figure. */
  function bars(t, L) {
    var N = Math.pow(10, L), ni = K.ni, maj = N / 2 + Math.sqrt(N * N / 4 + ni * ni), mnr = ni * ni / maj;
    var n = t === 'n' ? maj : mnr, p = t === 'n' ? mnr : maj;
    var W = 640, H = 330, y0 = 290, top = 40, Y = function (v) { return y0 - (Math.log(v) / Math.LN10) / 20 * (y0 - top); }, s = '', k;
    s += K.arrow(90, y0 + 4, 90, top - 16, 'k') + K.text(98, top - 18, 'carriers per cm^3 (log scale)', { c: 'tb sm' });
    for (k = 0; k <= 20; k += 5) s += K.line(86, Y(Math.pow(10, k)), 94, Y(Math.pow(10, k))) + K.text(80, Y(Math.pow(10, k)) + 5, '10^{' + k + '}', { a: 'end', c: 'sm' });
    s += K.line(84, y0, 400, y0, 'k');
    s += K.rect(130, Y(n), 80, y0 - Y(n), 'f-bl') + K.rect(130, Y(n), 80, y0 - Y(n), 'bl') + K.text(170, y0 + 22, 'electrons n', { a: 'middle', c: 'tbl' });
    s += K.rect(260, Y(p), 80, y0 - Y(p), 'f-rd') + K.rect(260, Y(p), 80, y0 - Y(p), 'rd') + K.text(300, y0 + 22, 'holes p', { a: 'middle', c: 'trd' });
    s += K.text(170, Y(n) - 8, K.sci(n, 2).replace('\\times', '×'), { a: 'middle', c: 'sm' }) + K.text(300, Y(p) - 8, K.sci(p, 2).replace('\\times', '×'), { a: 'middle', c: 'sm' });
    s += K.line(110, Y(ni), 370, Y(ni), 'ei') + K.text(376, Y(ni) + 5, 'n_i', { c: 'tm' });
    s += K.note(420, Y(maj) + 4, 'majority = doping', { to: [t === 'n' ? 212 : 342, Y(maj) + 2], from: [416, Y(maj)] });
    s += K.note(420, Math.min(Y(mnr) + 4, 280), 'minority = n_i^2 ÷ doping', { to: [t === 'n' ? 342 : 212, Math.min(Y(mnr) + 2, 286)], from: [416, Math.min(Y(mnr), 276)] });
    return K.svg(W, H, s, { label: 'Electron and hole concentrations on a log scale' });
  }
  F.s1a_bars = function (o) { o = o || {}; return bars(o.t || 'n', o.L || 16); };

  Wd.s1a_doping = function (host) {
    K.widget(host, {
      controls: [
        { id: 't', type: 'choice', label: 'Dopant', options: [['n', 'phosphorus (donor)'], ['p', 'boron (acceptor)']], value: 'n' },
        { id: 'L', type: 'range', label: 'Doping', min: 13, max: 19, step: 0.5, value: 13, fmt: function (v) { return K.sci(Math.pow(10, v + 1e-9), 2).replace('\\times', '×').replace(/10\^\{(\d+)\}/, '10<sup>$1</sup>') + ' cm<sup>−3</sup>'; } }
      ],
      draw: function (st) { return bars(st.t, st.L); },
      readout: function (st) {
        var N = Math.pow(10, st.L), maj = N / 2 + Math.sqrt(N * N / 4 + K.ni * K.ni), mnr = K.ni * K.ni / maj;
        var n = st.t === 'n' ? maj : mnr, p = st.t === 'n' ? mnr : maj;
        return '$n = ' + K.sci(n, 2) + '$, $p = ' + K.sci(p, 2) + '\\ \\text{cm}^{-3}$. Product $n \\times p = ' + K.sci(n * p, 2) + '\\ \\text{cm}^{-6}$: **always the same**.';
      }
    });
  };

  /* When does n = N_D break? log-log plot like slide 74. */
  F.s1a_breakdown = function () {
    var L = function (v) { return Math.log(v) / Math.LN10; }, ni = K.ni;
    var P = K.plot({ x: 90, y: 56, w: 440, h: 260, xr: [9, 13], yr: [7, 14], zero: false, xl: 'doping N_D (cm^{-3}), log scale', yl: 'carriers (cm^{-3}), log scale',
      xt: [[9, '10^9'], [10, '10^{10}'], [11, '10^{11}'], [12, '10^{12}'], [13, '10^{13}']], yt: [[7, '10^7'], [9, '10^9'], [11, '10^{11}'], [13, '10^{13}']] });
    var nEx = function (x) { var N = Math.pow(10, x); return L(N / 2 + Math.sqrt(N * N / 4 + ni * ni)); };
    var pEx = function (x) { return 2 * L(ni) - nEx(x); };
    P.add(K.g(1, K.line(P.X(L(ni)), P.Y(7), P.X(L(ni)), P.Y(12.6), 'gd'), K.text(P.X(L(ni)) + 6, P.Y(7.35), 'N_D = n_i', { c: 'tm sm' })));
    P.add(K.g(2, K.path(curve(P, function (x) { return x; }), 'bld'), K.path(curve(P, function (x) { return 2 * L(ni) - x; }), 'rdd')));
    P.add(K.g(3, K.path(curve(P, nEx), 'bl'), K.path(curve(P, pEx), 'rd')));
    P.add(K.g(2, K.text(P.X(12.3), P.Y(12.75), 'n = N_D', { c: 'tbl sm', a: 'middle' }), K.text(P.X(12.3), P.Y(8.65), 'p = n_i^2/N_D', { c: 'trd sm', a: 'middle' })));
    P.add(K.g(3, K.note(P.X(9.05), P.Y(13.55), 'real n stays near n_i:\nn = N_D is WRONG here', { to: [P.X(9.45), P.Y(nEx(9.45)) - 4], from: [P.X(9.4), P.Y(12.75)] })));
    P.add(K.g(4, K.note(P.X(11.3), P.Y(9.9), 'N_D ≫ n_i: the lines\nmeet, shortcut is fine', { to: [P.X(12.2), P.Y(12.2) + 4], from: [P.X(12.0), P.Y(10.15)] })));
    return K.svg(640, 370, P.out(), { label: 'Exact and approximate carrier densities against doping' });
  };
  function curve(P, fn) {
    var d = '', i, x; for (i = 0; i <= 100; i++) { x = 9 + 4 * i / 100; var y = K.clamp(fn(x), 7, 14); d += (i ? 'L' : 'M') + Math.round(P.X(x) * 10) / 10 + ' ' + Math.round(P.Y(y) * 10) / 10; }
    return d;
  }

  /* Electron density against temperature for n-type Si, N_D = 10^15: freeze-out, extrinsic, intrinsic. */
  function nT(T) {
    var k = 8.617e-5, ND = 1e15, ni = 1.45e10 * Math.pow(T / 300, 1.5) * Math.exp(-1.12 / (2 * k) * (1 / T - 1 / 300));
    var a = 3.2e19 / 2 * Math.pow(T / 300, 1.5) * Math.exp(-0.045 / (k * T)), nd = (-a + Math.sqrt(a * a + 4 * a * ND)) / 2;
    return { n: nd / 2 + Math.sqrt(nd * nd / 4 + ni * ni), ni: ni };
  }
  F.s1a_tempPlot = function (o) {
    o = o || {}; var L = function (v) { return Math.log(v) / Math.LN10; };
    var P = K.plot({ x: 80, y: 60, w: 480, h: 230, xr: [0, 750], yr: [11, 17], zero: false, xl: 'temperature T (K)', yl: 'free electrons n (cm^{-3})',
      xt: [[100, '100'], [300, '300'], [500, '500'], [700, '700']], yt: [[11, '10^{11}'], [13, '10^{13}'], [15, '10^{15}'], [17, '10^{17}']] });
    var reg = [[0, 95, 'freeze-\nout'], [95, 520, 'extrinsic'], [520, 750, 'intrinsic']];
    P.add(K.g(2, reg.map(function (r, k) { return (k ? K.line(P.X(r[0]), P.Y(17), P.X(r[0]), P.Y(11), 'gd') : '') + K.text(P.X((r[0] + r[1]) / 2) + (k ? 0 : 6), P.Y(17) + 2, r[2], { a: 'middle', c: 'tb sm' }); }).join('')));
    P.curve(function (T) { return L(nT(Math.max(T, 18)).n); }, 18, 740, 'kk');
    P.add(K.g(3, K.path(curve2(P, function (T) { return L(nT(T).ni); }, 380, 740), 'gd'), K.text(P.X(430), P.Y(12.45), 'n_i', { c: 'tm' })));
    P.add(K.g(1, K.line(P.X(300), P.Y(15) + 6, P.X(300), P.Y(11), 'og'), K.text(P.X(300) + 6, P.Y(11) - 8, 'room T', { c: 'nt sm' })));
    if (!o.bare) {
      P.add(K.g(2, K.note(P.X(150), P.Y(15.75), 'n = N_D: every donor ionised', { to: [P.X(200), P.Y(15) - 3], from: [P.X(190), P.Y(15.6)] })));
      P.add(K.g(2, K.note(P.X(110), P.Y(12.2), 'too cold: donors\nkeep their electron', { to: [P.X(44), P.Y(13.6)], from: [P.X(106), P.Y(12.4)] })));
      P.add(K.g(3, K.note(P.X(745), P.Y(14.2), 'hot: n_i > N_D,\nbroken bonds win', { a: 'end', to: [P.X(690), P.Y(15.9)], from: [P.X(690), P.Y(14.55)] })));
    }
    return K.svg(640, 354, P.out(), { label: 'Free electron density against temperature for n-type silicon' });
  };
  function curve2(P, fn, a, b) {
    var d = '', i, x; for (i = 0; i <= 80; i++) { x = a + (b - a) * i / 80; var y = K.clamp(fn(x), 11, 17); d += (i ? 'L' : 'M') + Math.round(P.X(x) * 10) / 10 + ' ' + Math.round(P.Y(y) * 10) / 10; }
    return d;
  }

  /* Compensation: an n-type region made inside p-type silicon (slide 58). */
  F.s1a_comp = function () {
    var s = '';
    s += K.rect(60, 70, 420, 130, 'f-p') + K.rect(60, 70, 420, 130, 'k') + K.text(76, 186, 'p-Si,  N_A = 10^{16} cm^{-3}', { c: 'tb' });
    s += K.rect(240, 70, 160, 46, 'f-n') + K.rect(240, 70, 160, 46, 'k') + K.text(320, 99, 'n-Si', { a: 'middle', c: 'tb' });
    for (var i = 0; i < 6; i++) s += K.arrow(256 + i * 26, 22, 256 + i * 26, 60, 'k', 5);
    s += K.text(500, 40, 'dope this part with', { c: 'nt' }) + K.text(500, 60, 'N_D = 10^{18} cm^{-3}', { c: 'nt' });
    s += K.note(496, 110, 'it has BOTH donors\nand acceptors', { to: [404, 96] });
    return K.svg(640, 214, s, { label: 'An n-type region made inside p-type silicon' });
  };

  /* ================= Lesson 1.3: drift ================= */

  /* A carrier's random walk.  Between collisions it flies straight, but a field bends each flight.
     o: {E 0..3, dir +1 (field to the right) or -1, q -1 electron / +1 hole, seed, x0, y0, n flights} */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function walk(o) {
    var R = rng(o.seed || 7), x = o.x0, y = o.y0, d = 'M' + x + ' ' + y, kinks = '', i, j, n = o.n || 12, a = (o.q || -1) * (o.dir || 1) * (o.E || 0) * 11;
    var fl = [], sx = 0, sy = 0, st = 0;
    for (i = 0; i < n; i++) { var th0 = R() * 2 * Math.PI, t0 = 0.6 + 0.8 * R(); fl.push([46 * Math.cos(th0), 26 * Math.sin(th0), t0]); sx += fl[i][0] * t0; sy += fl[i][1] * t0; st += t0; }
    for (i = 0; i < n; i++) {                       // remove most of the average, so with no field the walk ends near where it started
      var t = fl[i][2], vx = fl[i][0] - 0.85 * sx / st, vy = fl[i][1] - 0.85 * sy / st;
      for (j = 1; j <= 6; j++) { var tt = t * j / 6; d += 'L' + Math.round((x + vx * tt + 0.5 * a * tt * tt) * 10) / 10 + ' ' + Math.round((y + vy * tt) * 10) / 10; }
      x += vx * t + 0.5 * a * t * t; y += vy * t;
      if (i < n - 1) kinks += '<circle cx="' + Math.round(x) + '" cy="' + Math.round(y) + '" r="2.6" fill="#777"/>';
    }
    return { d: d, kinks: kinks, x: x, y: y };
  }
  function walkFig(o) { 
    var W = o.w || 640, H = o.h || 290, x0 = o.x0 != null ? o.x0 : W / 2, y0 = 160, w = walk({ E: o.E, dir: o.dir, q: o.q, seed: o.seed || 11, x0: x0, y0: y0 }), s = '', el = o.q !== 1;
    if (o.title) s += K.text(W / 2, 22, o.title, { a: 'middle', c: 'tb' });
    if (o.E > 0) { var fx = o.dir === -1; s += K.arrow(fx ? W / 2 + 70 : W / 2 - 70, 48, fx ? W / 2 - 70 : W / 2 + 70, 48, 'gn') + K.text(W / 2, 70, 'electric field', { a: 'middle', c: 'tgn sm' }); }
    else s += K.text(W / 2, 54, 'no field', { a: 'middle', c: 'tm' });
    s += K.path(w.d, el ? 'th bl' : 'th rd') + w.kinks;
    s += K.circ(x0, y0, 6, 'f-w') + K.text(x0, y0 - 14, 'start', { a: 'middle', c: 'tb sm' });
    s += el ? K.el(w.x, w.y, 6) : K.ho(w.x, w.y, 6);
    if (Math.abs(w.x - x0) > 30) s += K.arrow(x0, H - 22, w.x, H - 22, el ? 'bl' : 'rd') + K.text((x0 + w.x) / 2, H - 30, 'net drift', { a: 'middle', c: el ? 'tbl sm' : 'trd sm' });
    else s += K.text(x0, H - 18, 'net movement: about zero', { a: 'middle', c: 'nt' });
    return o.raw ? s : K.svg(W, H, s, { label: 'Random path of a carrier with scattering events' });
  }
  F.s1a_walkPair = function () {
    return K.svg(680, 290, K.g(1, walkFig({ raw: 1, w: 340, E: 0, title: 'No voltage', x0: 170, seed: 5 })) + K.g(2, K.line(340, 10, 340, 280, 'gd'),
      '<g transform="translate(340,0)">' + walkFig({ raw: 1, w: 340, E: 2, dir: 1, q: -1, title: 'Voltage applied', x0: 250, seed: 5 }) + '</g>'), { label: 'Random walk of an electron without and with a field' });
  };
  Wd.s1a_walk = function (host) {
    K.widget(host, {
      controls: [
        { id: 'q', type: 'choice', label: 'Carrier', options: [[-1, 'electron'], [1, 'hole']], value: -1 },
        { id: 'dir', type: 'choice', label: 'Field points', options: [[1, 'right →'], [-1, '← left']], value: 1 },
        { id: 'E', type: 'range', label: 'Field strength', min: 0, max: 3, step: 0.5, value: 0, fmt: function (v) { return v === 0 ? 'off' : v + ' (a.u.)'; } }
      ],
      draw: function (st) { return walkFig({ E: st.E, dir: st.dir, q: st.q, seed: 5 }); },
      readout: function (st) {
        if (!st.E) return 'No field: fast random motion, but it ends up **nowhere** on average. No current.';
        var right = st.q * st.dir > 0;
        return 'The ' + (st.q < 0 ? 'electron' : 'hole') + ' drifts **' + (right ? 'right' : 'left') + '**: ' + (st.q < 0 ? '**against** the field' : '**with** the field') + '. A stronger field gives a bigger drift.';
      }
    });
  };

  /* Velocity between collisions: speeds up in the field, loses it at each collision. */
  F.s1a_sawtooth = function () {
    var P = K.plot({ x: 70, y: 40, w: 470, h: 210, xr: [0, 6], yr: [0, 1.75], zero: false, yl: 'velocity along the field' });
    P.add(K.text(P.X(6) + 18, P.Y(0) + 5, 'time', { c: 'tb' }));
    var T = [0, 0.9, 2.1, 2.9, 4.1, 5.0, 6.0], d = '', avg = 0, i;
    for (i = 0; i < T.length - 1; i++) { var dt = T[i + 1] - T[i]; d += 'M' + P.X(T[i]) + ' ' + P.Y(0) + 'L' + P.X(T[i + 1]) + ' ' + P.Y(dt) + (i < T.length - 2 ? 'L' + P.X(T[i + 1]) + ' ' + P.Y(0) : ''); avg += dt * dt / 2; }
    avg /= 6;
    P.add(K.g(1, K.path(d.split('M').slice(0, 2).join('M'), 'kk')));
    P.add(K.g(1, K.note(P.X(0.1), P.Y(1.62), 'the field speeds it up:  m dv/dt = q𝓔', { to: [P.X(0.55), P.Y(0.6)], from: [P.X(0.45), P.Y(1.52)] })));
    P.add(K.g(2, K.path('M' + d.split('M').slice(2).join('M'), 'kk')));
    P.add(K.g(2, K.note(P.X(3.3), P.Y(1.42), 'collision: velocity lost', { to: [P.X(2.12), P.Y(0.8)], from: [P.X(3.25), P.Y(1.36)] })));
    P.add(K.g(2, K.darrow(P.X(2.9), P.Y(0) + 20, P.X(4.1), P.Y(0) + 20, 'pu', 5) + K.text(P.X(3.5), P.Y(0) + 40, 'τ: time between collisions', { a: 'middle', c: 'tpu sm' })));
    P.add(K.g(3, K.line(P.X(0), P.Y(avg), P.X(6), P.Y(avg), 'bld') + K.text(P.X(6) + 8, P.Y(avg) + 5, 'average =', { c: 'tbl sm' }) + K.text(P.X(6) + 8, P.Y(avg) + 23, 'drift v', { c: 'tbl sm' })));
    return K.svg(640, 300, P.out(), { label: 'Carrier velocity rising in the field and dropping at each collision' });
  };

  /* Drift velocity against field: linear (slope mu) then saturates. */
  F.s1a_vsat = function () {
    var P = K.plot({ x: 80, y: 40, w: 460, h: 210, xr: [0, 10], yr: [0, 1.25], zero: false, xl: 'electric field 𝓔', yl: 'drift velocity v' });
    var f = function (E) { return E / Math.sqrt(1 + E * E / 1.0); };
    P.add(K.g(1, K.rect(P.X(0), P.Y(0.5), P.X(0.55) - P.X(0), P.Y(0) - P.Y(0.5), 'f-rd')));
    P.curve(f, 0, 10, 'kk');
    P.add(K.g(1, K.note(P.X(0.9), P.Y(0.22), 'low field: v = μ𝓔\nstraight line, slope = μ', { to: [P.X(0.5), P.Y(0.35)], from: [P.X(0.85), P.Y(0.27)] })));
    P.add(K.g(2, K.line(P.X(0), P.Y(1), P.X(10), P.Y(1), 'gd'), K.text(P.X(0) - 8, P.Y(1) + 5, 'v_{sat}', { a: 'end' }),
      K.note(P.X(5), P.Y(0.7), 'high field: v stops growing\n(saturates near 10^7 cm/s in Si)', { to: [P.X(6.5), P.Y(f(6.5)) + 4], from: [P.X(6.2), P.Y(0.74)] })));
    return K.svg(640, 300, P.out(), { label: 'Drift velocity against field, with saturation' });
  };

  /* Mobility against doping (Si, 300 K). */
  function mun(N) { return 68.5 + 1345.5 / (1 + Math.pow(N / 9.2e16, 0.711)); }
  function mup(N) { return 44.9 + 425.6 / (1 + Math.pow(N / 2.23e17, 0.719)); }
  F.s1a_mob = function (o) {
    o = o || {};
    var P = K.plot({ x: 90, y: 40, w: 440, h: 230, xr: [14, 20], yr: [0, 1600], zero: false, xl: 'doping (cm^{-3}), log scale', yl: 'mobility μ (cm^2/(V s))',
      xt: [[14, '10^{14}'], [16, '10^{16}'], [18, '10^{18}'], [20, '10^{20}']], yt: [[0, '0'], [400, '400'], [800, '800'], [1200, '1200'], [1600, '1600']] });
    P.add(K.g(1, K.path(curveF(P, function (x) { return mun(Math.pow(10, x)); }), 'bl'), K.text(P.X(14.2), P.Y(1480), 'electrons μ_n', { c: 'tbl' })));
    P.add(K.g(2, K.path(curveF(P, function (x) { return mup(Math.pow(10, x)); }), 'rd'), K.text(P.X(14.2), P.Y(560), 'holes μ_p', { c: 'trd' })));
    P.add(K.g(3, K.note(P.X(18.1), P.Y(1420), 'more doping: more ions\nto scatter off, μ falls', { to: [P.X(17.6), P.Y(mun(Math.pow(10, 17.6))) + 2], from: [P.X(18.0), P.Y(1290)] })));
    if (o.read) P.add(K.g(4, K.line(P.X(16), P.Y(0), P.X(16), P.Y(1200), 'gd') + K.line(P.X(14), P.Y(1200), P.X(16), P.Y(1200), 'gd') + K.line(P.X(14), P.Y(400), P.X(16), P.Y(400), 'gd') +
      K.circ(P.X(16), P.Y(1200), 4.5, 'pt') + K.circ(P.X(16), P.Y(400), 4.5, 'pt') + K.text(P.X(16) + 8, P.Y(1200) - 8, '≈ 1200', { c: 'tbl sm' }) + K.text(P.X(16) + 8, P.Y(400) + 20, '≈ 400', { c: 'trd sm' })));
    return K.svg(640, 330, P.out(), { label: 'Electron and hole mobility against doping in silicon' });
  };
  function curveF(P, fn) { var d = '', i, x; for (i = 0; i <= 120; i++) { x = 14 + 6 * i / 120; d += (i ? 'L' : 'M') + Math.round(P.X(x) * 10) / 10 + ' ' + Math.round(P.Y(fn(x)) * 10) / 10; } return d; }

  /* Electron and hole drift currents add (slides 94, 95). */
  F.s1a_driftJ = function () {
    var s = '', i;
    s += K.g(1, K.arrow(200, 34, 440, 34, 'gn') + K.text(320, 26, 'electric field 𝓔', { a: 'middle', c: 'tgn' }));
    s += K.rect(60, 50, 520, 130, 'f-i') + K.rect(60, 50, 520, 130, 'k');
    var hs = '', es = '';
    for (i = 0; i < 5; i++) { hs += K.ho(110 + i * 90, 74 + (i % 2) * 6); es += K.el(150 + i * 90, 132 + (i % 2) * 6); }
    s += K.g(2, hs + K.arrow(470, 104, 540, 104, 'rd') + K.text(460, 109, 'holes: v_p = +μ_p𝓔', { c: 'trd sm', a: 'end' }));
    s += K.g(3, es + K.arrow(150, 164, 80, 164, 'bl') + K.text(160, 169, 'electrons: v_n = −μ_n𝓔', { c: 'tbl sm' }));
    s += K.g(2, K.arrow(60, 212, 300, 212, 'rd') + K.text(310, 217, 'J_p: + charges moving right = current right', { c: 'trd sm' }));
    s += K.g(3, K.arrow(60, 242, 300, 242, 'bl') + K.text(310, 247, 'J_n: − charges moving left = current right', { c: 'tbl sm' }));
    s += K.g(4, K.arrow(60, 276, 540, 276, 'kk') + K.text(300, 300, 'J_{tot} = J_n + J_p  (they ADD)', { a: 'middle', c: 'tb' }));
    return K.svg(640, 312, s, { label: 'Electron and hole drift currents both flow along the field' });
  };

  /* A resistor bar: L along the current, A = W x t across it. */
  F.s1a_bar = function () {
    var s = '', x0 = 140, x1 = 450, y0 = 120, y1 = 196, dx = 46, dy = -34;
    var topF = 'M' + x0 + ' ' + y0 + 'L' + (x0 + dx) + ' ' + (y0 + dy) + 'L' + (x1 + dx) + ' ' + (y0 + dy) + 'L' + x1 + ' ' + y0 + 'Z';
    s += K.g(1, K.path(topF, 'f-n'), K.path(topF, 'k'),
      K.rect(x0, y0, x1 - x0, y1 - y0, 'f-n'), K.rect(x0, y0, x1 - x0, y1 - y0, 'k'));
    s += K.g(3, K.path('M' + x1 + ' ' + y0 + 'L' + (x1 + dx) + ' ' + (y0 + dy) + 'L' + (x1 + dx) + ' ' + (y1 + dy) + 'L' + x1 + ' ' + y1 + 'Z', 'f-bl'), K.note(630, 236, 'A = W × t: the face\nthe current goes through', { a: 'end', to: [x1 + 26, y1 - 16], from: [560, 224] }));
    s += K.g(1, K.path('M' + x1 + ' ' + y0 + 'L' + (x1 + dx) + ' ' + (y0 + dy) + 'L' + (x1 + dx) + ' ' + (y1 + dy) + 'L' + x1 + ' ' + y1 + 'Z', 'k'));
    s += K.g(1, K.darrow(x0, y1 + 22, x1, y1 + 22, 'pu') + K.text((x0 + x1) / 2, y1 + 44, 'L (along the current)', { a: 'middle', c: 'tpu' }));
    s += K.g(1, K.darrow(x0 - 18, y0, x0 - 18, y1, 'pu') + K.text(x0 - 26, (y0 + y1) / 2 + 5, 't', { a: 'end', c: 'tpu' }));
    s += K.g(1, K.darrow(x0 - 14, y0 - 8, x0 + dx - 14, y0 + dy - 8, 'pu') + K.text(x0 + 4, y0 + dy - 14, 'W', { a: 'end', c: 'tpu' }));
    s += K.g(2, K.arrow(40, (y0 + y1) / 2 - 8, 620, (y0 + y1) / 2 - 8, 'kk') + K.text(600, (y0 + y1) / 2 - 18, 'J', { c: 'tb' }));
    return K.svg(640, 260, s, { label: 'Silicon bar with length L and cross-section A' });
  };

  /* Slide 75 / reader thought experiment: two resistors, same shape, different doping. */
  F.s1a_iv2 = function () {
    var P = K.plot({ x: 80, y: 44, w: 400, h: 190, xr: [0, 10], yr: [0, 10], zero: false, xl: 'V', yl: 'I' });
    P.curve(function (v) { return 0.35 * v; }, 0, 10, 'kk'); P.curve(function (v) { return 1.0 * v; }, 0, 9.5, 'kk');
    P.text(9.3, 3.9, 'R_1', { c: 'tb' }); P.text(7.6, 9.3, 'R_2', { c: 'tb' });
    return K.svg(560, 284, P.out(), { label: 'Current against voltage for two silicon resistors' });
  };

  /* ================= Lesson 1.4: diffusion ================= */

  /* Carriers spread from many to few: dots, then the concentration line, then the flux. */
  function dotsUnder(fn, x0, x1, y0, y1, cls, seed) {   // scatter dots with density fn(x) in 0..1 in the box
    var R = rng(seed || 3), s = '', i, n = 0, mx = arguments[7] || 70;
    for (i = 0; i < 600 && n < mx; i++) { var x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0); if (R() < fn((x - x0) / (x1 - x0))) { s += cls === 'ho' ? K.ho(x, y, 4) : K.el(x, y, 4); n++; } }
    return s;
  }
  F.s1a_diffuse = function () {
    var s = '', x0 = 40, x1 = 420;
    s += K.g(1, K.rect(x0, 30, x1 - x0, 110, 'f-i'), K.rect(x0, 30, x1 - x0, 110, 'k'), dotsUnder(function (u) { return Math.pow(0.95 - 0.88 * u, 1.5); }, x0 + 8, x1 - 8, 40, 130, 'el', 5),
      K.text(x0, 160, 'many', { c: 'tb' }), K.text(x1, 160, 'few', { a: 'end', c: 'tb' }));
    s += K.g(2, K.line(230, 24, 230, 146, 'gd'), K.arrow(222, 70, 170, 70, 'kk'), K.arrow(238, 70, 290, 70, 'kk'), K.arrow(222, 108, 192, 108, 'kk'), K.arrow(238, 108, 268, 108, 'kk'),
      K.note(440, 50, 'random motion: at the\ndashed line, half go\neach way. More start\non the left, so more\ncross to the right.', { to: [296, 70], from: [436, 58] }));
    var P = K.plot({ x: x0, y: 226, w: x1 - x0, h: 96, xr: [0, 1], yr: [0, 1], zero: false, xl: 'x', yl: 'concentration n(x)' });
    P.add(K.g(3, K.path('M' + P.X(0) + ' ' + P.Y(0.92) + 'L' + P.X(1) + ' ' + P.Y(0.15), 'bl')));
    P.add(K.g(3, K.note(P.X(1.05), P.Y(0.75), 'slope dn/dx < 0', { to: [P.X(0.7), P.Y(0.4)], from: [P.X(1.04), P.Y(0.72)] })));
    s += P.out();
    s += K.g(4, K.arrow(x0 + 40, 180, x1 - 40, 180, 'kk'), K.text(x1 + 10, 185, 'net flux: many → few', { c: 'tb' }));
    s += K.g(4, K.note(440, 316, 'flux = −D dn/dx\n(steeper slope,\nbigger flux)'));
    return K.svg(640, 370, s, { label: 'Carriers diffusing from high to low concentration' });
  };

  /* Concentration profile with a slope you set; shows flux and current for electrons or holes. */
  function diffPanel(o) {
    var el = o.q !== 1, sl = o.s, W = o.w || 640, x0 = 70, x1 = W - 70, yT = 60, yB = 200, s = '';
    var mid = (yT + yB) / 2, c = function (u) { return 0.5 - sl * 0.24 * (u - 0.5); };     // 0..1 concentration
    var Y;
    s += K.rect(x0, yB - 120, x1 - x0, 130, el ? 'f-n' : 'f-p');
    var cols = Math.floor((x1 - x0 - 8) / 15), i, r;               // piles of carriers: the height of each pile is the concentration
    for (i = 0; i < cols; i++) { var u = (i + 0.5) / cols, rows = Math.round(c(u) * 11), px = x0 + 4 + 15 * (i + 0.5); for (r = 0; r < rows; r++) s += el ? K.el(px, yB - 4 - r * 12, 4) : K.ho(px, yB - 4 - r * 12, 4); }
    Y = function (v) { return yB - 4 - (v * 11 - 1) * 12 - 9; };
    s += K.line(x0, Y(c(0)), x1, Y(c(1)), el ? 'bl' : 'rd') + K.text(x1 + 6, Y(c(1)) + 5, el ? 'n(x)' : 'p(x)', { c: el ? 'tbl' : 'trd' });
    s += K.arrow(x0, yB + 40, x1 + 14, yB + 40, 'k') + K.text(x1 + 18, yB + 45, 'x');
    if (Math.abs(sl) < 0.01) { s += K.text(W / 2, yB + 74, 'flat: no slope, no diffusion, no current', { a: 'middle', c: 'nt' }); }
    else {
      var fr = sl > 0, L = 40 + 40 * Math.abs(sl), cx = W / 2;    // slope down to the right -> flux right
      s += K.arrow(cx - (fr ? L : -L) / 2, 24, cx + (fr ? L : -L) / 2, 24, 'k') + K.text(cx + (fr ? 1 : -1) * (L / 2 + 8), 29, (el ? 'electron' : 'hole') + ' flux', { a: fr ? 'start' : 'end', c: 'tb sm' });
      var jr = el ? !fr : fr;
      s += K.arrow(cx - (jr ? L : -L) / 2, yB + 66, cx + (jr ? L : -L) / 2, yB + 66, el ? 'bl' : 'rd') + K.text(cx + (jr ? 1 : -1) * (L / 2 + 8), yB + 71, 'current ' + (el ? 'J_n' : 'J_p'), { a: jr ? 'start' : 'end', c: el ? 'tbl' : 'trd' });
    }
    return s;
  }
  Wd.s1a_diffW = function (host) {
    K.widget(host, {
      controls: [
        { id: 'q', type: 'choice', label: 'Carrier', options: [[-1, 'electrons'], [1, 'holes']], value: -1 },
        { id: 's', type: 'range', label: 'Slope', min: -2, max: 2, step: 0.5, value: 1, fmt: function (v) { return v > 0 ? 'down to the right' : v < 0 ? 'up to the right' : 'flat'; } }
      ],
      draw: function (st) { return K.svg(640, 290, diffPanel({ q: st.q, s: st.s }), { label: 'Concentration profile with flux and current arrows' }); },
      readout: function (st) {
        var el = st.q !== 1, c = el ? 'n' : 'p';
        if (!st.s) return 'No slope: $d' + c + '/dx = 0$, so no diffusion current.';
        var neg = st.s > 0, J = el ? (neg ? 'negative' : 'positive') : (neg ? 'positive' : 'negative');
        return '$d' + c + '/dx$ is **' + (neg ? 'negative' : 'positive') + '**. ' + (el ? '$J_n = +eD_n\\,dn/dx$' : '$J_p = -eD_p\\,dp/dx$') + ' is **' + J + '**: current to the ' + (J === 'positive' ? 'right' : 'left') + (el ? '. Electrons go one way, their current the other.' : '. Holes and their current go the same way.');
      }
    });
  };

  /* The sign trap: same downhill profile, holes vs electrons. One SVG, two halves. */
  F.s1a_diffSigns = function () {
    var a = diffPanel({ q: 1, s: 1.5, w: 340 }), b = diffPanel({ q: -1, s: 1.5, w: 340 }), s = '';
    s += K.g(1, K.text(170, 300, 'holes: J_p = −eD_p dp/dx > 0', { a: 'middle', c: 'trd' }), a);
    s += K.g(2, K.line(340, 10, 340, 310, 'gd'), '<g transform="translate(340,0)">' + b + K.text(170, 300, 'electrons: J_n = +eD_n dn/dx < 0', { a: 'middle', c: 'tbl' }) + '</g>');
    return K.svg(680, 312, s, { label: 'Diffusion flux and current for holes and for electrons' });
  };

  /* Hot probe (slide 98): heat alone pushes carriers from hot to cold. */
  F.s1a_hotprobe = function () {
    var s = '';
    s += K.rect(80, 150, 480, 90, 'f-n') + K.rect(80, 150, 480, 90, 'k') + K.text(540, 230, 'n-Si', { a: 'end', c: 'tb' });
    s += K.line(150, 150, 150, 60, 'rd') + K.line(150, 60, 290, 60, 'k') + K.line(350, 60, 490, 60, 'k') + K.line(490, 60, 490, 150, 'bl');
    s += K.circ(320, 60, 22, 'f-w') + K.text(320, 66, 'A', { a: 'middle', c: 'tb' });
    s += K.text(140, 100, 'hot', { a: 'end', c: 'trd' }) + K.text(500, 100, 'cold', { c: 'tbl' });
    var R = rng(4), i;
    for (i = 0; i < 9; i++) s += K.el(130 + R() * 60, 165 + R() * 60, 4);
    for (i = 0; i < 3; i++) s += K.el(470 + R() * 50, 170 + R() * 50, 4);
    s += K.arrow(210, 195, 420, 195, 'k') + K.note(320, 270, 'electrons diffuse from hot to cold', { a: 'middle' });
    return K.svg(640, 284, s, { label: 'Hot probe on n-type silicon' });
  };

  /* Total current: the four parts (slide 103). */
  F.s1a_total = function () {
    var s = '';
    s += K.rect(20, 20, 240, 210, 'f-i') + K.rect(20, 20, 240, 210, 'k');
    s += K.g(1, K.arrow(40, 52, 120, 52, 'gn') + K.text(130, 57, 'field 𝓔(x)', { c: 'tgn' }));
    s += K.g(2, K.path('M40 100 Q80 150 130 160 T220 172', 'bl') + K.text(226, 177, 'n(x)', { c: 'tbl' }) + K.path('M40 150 Q80 190 130 198 T220 208', 'rd') + K.text(226, 213, 'p(x)', { c: 'trd' }));
    var row = function (y, dirR, cls, lab, step) { return K.g(step, (dirR ? K.arrow(300, y, 400, y, cls) : K.arrow(400, y, 300, y, cls)) + K.text(412, y + 5, lab, { c: cls === 'bl' ? 'tbl' : 'trd' })); };
    s += K.g(1, K.text(300, 40, 'drift parts', { c: 'tb' }));
    s += row(66, true, 'bl', 'J_n drift: eμ_n n𝓔', 1) + row(96, true, 'rd', 'J_p drift: eμ_p p𝓔', 1);
    s += K.g(2, K.text(300, 140, 'diffusion parts', { c: 'tb' }));
    s += row(166, false, 'bl', 'J_n diff: +eD_n dn/dx', 2) + row(196, true, 'rd', 'J_p diff: −eD_p dp/dx', 2);
    s += K.g(3, K.note(320, 250, 'electron current always points opposite to the electron flow', { a: 'middle' }));
    s += K.g(3, K.text(320, 278, 'J_{tot} = J_n + J_p = (drift + diffusion) for each carrier', { a: 'middle', c: 'tb' }));
    return K.svg(640, 290, s, { label: 'Drift and diffusion parts of the electron and hole currents' });
  };

  /* ================= Lesson 1.5: carrier profiles and transport equations ================= */

  /* Majority vs minority in n-Si with injected holes: who drifts, who diffuses (Rule 7). Schematic, not to scale. */
  F.s1a_who = function () {
    var P = K.plot({ x: 70, y: 50, w: 420, h: 230, xr: [0, 1], yr: [0, 14], zero: false, xl: 'x', yl: 'concentration (not to scale)' }), s = '';
    P.add(K.g(1, K.line(P.X(0), P.Y(8.5), P.X(1), P.Y(8.5), 'bl') + K.text(P.X(1) + 6, P.Y(8.5) + 5, 'n_n ≈ N_D', { c: 'tbl' })));
    P.add(K.g(2, K.line(P.X(0), P.Y(3.2), P.X(1), P.Y(0.6), 'rd') + K.text(P.X(1) + 6, P.Y(0.6) + 5, 'p_n(x)', { c: 'trd' })));
    P.add(K.g(1, K.note(P.X(0.04), P.Y(12.9), 'majority: huge and flat. No slope, so no diffusion.\nA tiny field gives a big drift current: majority DRIFT', { to: [P.X(0.5), P.Y(8.5) - 3], from: [P.X(0.5), P.Y(11.3)] })));
    P.add(K.g(2, K.note(P.X(0.3), P.Y(6.4), 'minority: tiny, so its drift is negligible.\nBut it has a slope: minority DIFFUSE', { to: [P.X(0.25), P.Y(2.55) - 3], from: [P.X(0.29), P.Y(6.1)] })));
    s += P.out();
    return K.svg(640, 330, s, { label: 'Majority and minority carrier profiles in n-type silicon' });
  };

  /* Injecting holes into n-Si at x = 0 and collecting them at x = L (slides 97 to 100). */
  F.s1a_inject = function () {
    var s = '', x0 = 120, x1 = 520, yB = 200, i, r, cols = 26, dx = (x1 - x0) / cols;
    s += K.g(1, K.rect(x0, 60, x1 - x0, 150, 'f-n'), K.rect(x0, 60, x1 - x0, 150, 'k'), K.text(x1 - 8, 80, 'n-Si', { a: 'end', c: 'tb' }));
    var base = '', ex = '';
    for (i = 0; i < cols; i++) { var px = x0 + dx * (i + 0.5); base += K.ho(px, yB, 3.6); var h = Math.round(9 * (1 - (i + 0.5) / cols)); for (r = 1; r <= h; r++) ex += K.ho(px, yB - r * 11, 3.6); }
    s += K.g(1, base, K.note(x1 + 12, yB - 18, 'p_{n0} = n_i^2/N_D\n(equilibrium)', { to: [x1 - 4, yB - 2], from: [x1 + 10, yB - 14] }));
    s += K.g(2, ex, K.arrow(40, 130, x0 - 6, 130, 'rd'), K.text(40, 120, 'inject', { c: 'trd' }), K.text(40, 154, 'holes', { c: 'trd' }), K.note(300, 46, 'excess holes δp(x) spread to the right', { a: 'middle' }));
    s += K.g(3, K.arrow(x1 + 6, 150, 600, 150, 'rd'), K.text(560, 140, 'collect', { a: 'middle', c: 'trd' }), K.text(x0, 232, 'x = 0', { a: 'middle' }), K.text(x1, 232, 'x = L', { a: 'middle' }),
      K.note(320, 262, 'inject at 0, collect at L: the profile stays the same = steady state', { a: 'middle' }));
    return K.svg(640, 276, s, { label: 'Holes injected into n-type silicon at x = 0 and collected at x = L' });
  };

  /* A thin slice: holes in minus holes out = build-up (continuity). */
  F.s1a_slice = function () {
    var s = '';
    s += K.rect(60, 70, 520, 90, 'f-n') + K.rect(60, 70, 520, 90, 'k') + K.rect(280, 70, 80, 90, 'f-bl') + K.line(280, 70, 280, 160, 'k') + K.line(360, 70, 360, 160, 'k');
    s += K.text(280, 182, 'x', { a: 'middle' }) + K.text(360, 182, 'x + Δx', { a: 'middle' });
    s += K.g(1, K.arrow(190, 115, 276, 115, 'rd') + K.text(190, 104, 'J_p(x) in', { c: 'trd' }) + K.arrow(364, 115, 430, 115, 'rd') + K.text(372, 104, 'J_p(x+Δx) out', { c: 'trd' }));
    s += K.g(2, K.note(320, 40, 'more in than out: holes build up in the slice', { a: 'middle', to: [320, 90], from: [320, 48] }));
    s += K.g(3, K.text(320, 222, 'dp/dt = −(1/e) dJ_p/dx   then put in   J_p = −eD_p dp/dx', { a: 'middle', c: 'tb' }));
    return K.svg(640, 236, s, { label: 'Hole current into and out of a thin slice' });
  };

  /* Short semiconductor: the excess minority profile is a straight line (slide 114). */
  function shortPlot(o) {
    o = o || {}; var Dp = o.dp != null ? o.dp : 6, Lf = o.L != null ? o.L : 1, st = o.steps !== false;
    var P = K.plot({ x: 80, y: 40, w: 420, h: 200, xr: [0, 1.1], yr: [0, 9], zero: false, xl: 'x', yl: 'hole concentration p(x)' }), g = function (k, a) { return st ? K.g(k, a) : a; };
    var p0 = 1.2, X = function (v) { return P.X(v); };
    P.add(g(1, K.line(P.X(0), P.Y(p0), P.X(1.1), P.Y(p0), 'gd') + K.text(P.X(0) - 8, P.Y(p0) + 5, 'p_0', { a: 'end' }) + K.line(X(Lf), P.Y(0), X(Lf), P.Y(p0), 'gd') + K.text(X(Lf), P.Y(0) + 20, 'L', { a: 'middle' }) + K.text(P.X(0), P.Y(0) + 20, '0', { a: 'middle' })));
    P.add(g(2, K.line(P.X(0), P.Y(p0 + Dp), X(Lf), P.Y(p0), 'rd')));
    P.add(g(3, K.darrow(P.X(0) + 14, P.Y(p0), P.X(0) + 14, P.Y(p0 + Dp), 'pu') + K.text(P.X(0) + 22, P.Y(p0 + Dp / 2) + 5, 'Δp', { c: 'tpu' }) +
      K.darrow(X(Lf * 0.5), P.Y(p0), X(Lf * 0.5), P.Y(p0 + Dp / 2), 'pu') + K.text(X(Lf * 0.5) + 8, P.Y(p0 + Dp / 4) + 5, 'δp(x)', { c: 'tpu' })));
    if (o.labels !== false) {
      P.add(g(3, K.text(P.X(0.42), P.Y(8.3), 'p(x) = p_0 + Δp (1 − x/L)', { c: 'trd' })));
      P.add(g(4, K.arrow(P.X(0.15), P.Y(-0.1) + 46, P.X(0.85), P.Y(-0.1) + 46, 'rd') + K.text(P.X(0.9), P.Y(-0.1) + 51, 'J_p = eD_pΔp/L, same at every x', { c: 'trd sm' })));
    }
    return P.out();
  }
  F.s1a_short = function () { return K.svg(640, 312, shortPlot(), { label: 'Straight-line excess hole profile in a short semiconductor' }); };
  Wd.s1a_shortW = function (host) {
    K.widget(host, {
      controls: [
        { id: 'dp', type: 'range', label: 'Injected $\\Delta p$', min: 1, max: 7, step: 1, value: 4, fmt: function (v) { return v + ' units'; } },
        { id: 'L', type: 'range', label: 'Length $L$', min: 0.3, max: 1, step: 0.1, value: 1, fmt: function (v) { return v.toFixed(1) + ' units'; } }
      ],
      draw: function (st) { return K.svg(640, 290, shortPlot({ dp: st.dp, L: st.L, steps: false, labels: false }), { label: 'Excess hole profile' }); },
      readout: function (st) { var j = st.dp / st.L / 4; return 'Slope $= \\Delta p / L$. Current $J_p = eD_p\\,\\Delta p/L$ = **' + (Math.round(j * 100) / 100) + '×** the starting value (4 units over length 1).'; }
    });
  };

  /* Non-uniform doping in equilibrium: diffusion must be cancelled by drift, so a field appears. */
  F.s1a_nonuni = function () {
    var P = K.plot({ x: 80, y: 70, w: 400, h: 170, xr: [0, 1], yr: [0, 10], zero: false, xl: 'x', yl: 'n(x) = N(x)' }), s = '';
    P.add(K.line(P.X(0), P.Y(8.5), P.X(0.95), P.Y(1), 'bl'));
    s += P.out();
    s += K.g(1, K.note(P.X(0.45), P.Y(7.6), 'doping falls, so n falls', { to: [P.X(0.4), P.Y(5.3) - 4], from: [P.X(0.44), P.Y(7.3)] }));
    s += K.g(2, K.arrow(240, 50, 330, 50, 'bl') + K.text(340, 55, 'e^− diffusion →', { c: 'tbl' }));
    s += K.g(3, K.arrow(330, 24, 240, 24, 'bl') + K.text(340, 29, 'e^− drift ← (needed: J_n = 0)', { c: 'tbl' }));
    s += K.g(4, K.arrow(500, 120, 600, 120, 'gn') + K.text(550, 110, 'field 𝓔', { a: 'middle', c: 'tgn' }) + K.note(500, 160, 'electrons drift\nagainst it, so the\nfield points RIGHT', {}));
    return K.svg(640, 290, s, { label: 'Internal field in non-uniformly doped n-type silicon' });
  };

  /* Tutorial Q9 (i), drawn like the answer sheet: n_n(x) = N(x) falls in a straight line (right axis),
     p_n(x) = n_i^2/N(x) shoots up near the end (left axis). The sample ends at 0.039 cm. An arrow sends each curve to its own axis. */
  F.s1a_q9 = function () {
    var ni2 = K.ni * K.ni, N = function (x) { return 1e17 - 2.5e18 * x; }, xe = 0.039;
    var P = K.plot({ x: 100, y: 40, w: 400, h: 210, xr: [0, 0.04], yr: [0, 1], zero: false, xl: 'x (cm)', yl: 'p_n (cm^{-3})',
      xt: [[0, '0'], [0.01, '0.01'], [0.02, '0.02'], [0.03, '0.03'], [0.04, '0.04']], yt: [[0, '0'], [0.2, '20000'], [0.4, '40000'], [0.6, '60000'], [0.8, '80000'], [1, '100000']] }), s = '', d = '', i, x;
    for (i = 0; i <= 80; i++) { x = xe * i / 80; d += (i ? 'L' : 'M') + Math.round(P.X(x) * 10) / 10 + ' ' + Math.round(P.Y(ni2 / N(x) / 1e5) * 10) / 10; }
    P.add(K.path('M' + P.X(0) + ' ' + P.Y(1e17 / 1.2e17) + 'L' + P.X(xe) + ' ' + P.Y(N(xe) / 1.2e17), 'bl'));
    P.add(K.path(d, 'rd'));
    s += P.out();
    var rx = P.X(0.04) + 26;   // right axis for n_n
    s += K.line(rx, P.Y(0), rx, P.Y(1), 'k') + K.text(rx - 6, P.Y(1) - 24, 'n_n (cm^{-3})', { c: 'tb' });
    [[0, '0'], [4e16, '4×10^{16}'], [8e16, '8×10^{16}'], [1.2e17, '1.2×10^{17}']].forEach(function (t) { var y = P.Y(t[0] / 1.2e17); s += K.line(rx - 4, y, rx + 4, y, 'k') + K.text(rx + 8, y + 4, t[1], { c: 'sm' }); });
    /* which axis: blue arrow points right (n_n axis), red arrow points left (p_n axis) */
    s += K.arrow(P.X(0.012), P.Y(0.74), P.X(0.021), P.Y(0.74), 'bl') + K.text(P.X(0.0165), P.Y(0.74) - 9, 'n_n(x) ≈ N(x)', { a: 'middle', c: 'tbl' });
    s += K.arrow(P.X(0.03), P.Y(0.54), P.X(0.021), P.Y(0.54), 'rd') + K.text(P.X(0.0255), P.Y(0.54) + 18, 'p_n(x) ≈ n_i^2/N(x)', { a: 'middle', c: 'trd' });
    s += K.text(P.X(0.04), P.Y(0) + 42, 'the sample ends at 0.039 cm', { a: 'end', c: 'sm' });
    return K.svg(640, 320, s, { label: 'Electron and hole concentration in the non-uniformly doped sample, 0 to 0.039 cm' });
  };
})();
