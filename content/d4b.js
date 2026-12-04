/* Stage 4, second half: figures and widgets for lessons 4.5 to 4.9.
   BJT currents, gain, characteristic curves, small-signal model, checkpoint.
   Local helpers (not in the kit): prof() minority carrier profile of a BJT, circuit symbols, flux arrows. */
(function () {
  var F = SSD.figs, Wd = SSD.widgets;
  var VT = 0.026, NI = 1.45e10, QE = 1.6e-19;

  function r1(v) { return Math.round(v * 10) / 10; }

  /* ---------- names for the two transistor types (the slides derive pnp, the tutorial uses npn) ---------- */
  var NM = {
    pnp: { E: 'p^+', B: 'n', C: 'p', fE: 'f-p', fB: 'f-n', fC: 'f-p', e0: 'n_{p0}', eJ: "n'_p", b0: 'p_{n0}', bE: "p'_n", bC: "p''_n", cJ: "n''_p", c0: 'n_{p0}',
      eCol: 'bl', bCol: 'rd', tE: 'tbl', tB: 'trd', vf: 'V_{EB}', maj: 'holes', min: 'electrons' },
    npn: { E: 'n^+', B: 'p', C: 'n', fE: 'f-n', fB: 'f-p', fC: 'f-n', e0: 'p_{n0}', eJ: "p'_n", b0: 'n_{p0}', bE: "n'_p", bC: "n''_p", cJ: "p''_n", c0: 'p_{n0}',
      eCol: 'rd', bCol: 'bl', tE: 'trd', tB: 'tbl', vf: 'V_{BE}', maj: 'electrons', min: 'holes' }
  };
  function mk(col, x, y, rad) { return col === 'rd' ? K.ho(x, y, rad || 4) : K.el(x, y, rad || 4); }
  function tri(x1, y1, x2, y2, x3, y3, cls) { return K.path('M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x2) + ' ' + r1(y2) + 'L' + r1(x3) + ' ' + r1(y3) + 'Z', cls); }
  function badge(x, y, n) { return K.circ(x, y, 11, 'f-w') + K.text(x, y + 5, String(n), { a: 'middle', c: 'tb' }); }
  // carrier flux: a thick arrow.  col 'rd' (holes) or 'bl' (electrons), t = thickness in px
  function flux(x1, y1, x2, y2, col, t) {
    var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.max(11, t * 1.7), hw = Math.max(5, t * 1.15);
    var bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
    var pts = r1(x2) + ',' + r1(y2) + ' ' + r1(bx - hw * Math.sin(a)) + ',' + r1(by + hw * Math.cos(a)) + ' ' + r1(bx + hw * Math.sin(a)) + ',' + r1(by - hw * Math.cos(a));
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(bx + Math.cos(a)) + '" y2="' + r1(by + Math.sin(a)) + '" class="' + col + '" style="stroke-width:' + t + 'px"/><polygon points="' + pts + '" class="h-' + col + '"/>';
  }
  // horizontal or vertical size arrow with a label (purple)
  function dimH(x1, x2, y, s, o) { o = o || {}; return K.darrow(x1, y, x2, y, 'pu') + K.text((x1 + x2) / 2, y + (o.below ? 17 : -6), s, { a: 'middle', c: 'tpu' }); }
  function dimV(x, y1, y2, s, o) { o = o || {}; return K.darrow(x, y1, x, y2, 'pu') + K.text(x + (o.left ? -6 : 6), (y1 + y2) / 2 + 5, s, { a: o.left ? 'end' : 'start', c: 'tpu' }); }

  /* ---------- prof(): minority carrier profile through emitter | base | collector ----------
     o: {type:'pnp'|'npn', w,h, x0,x1,yT,yB, dep:[pxEB,pxBC], fr:[E,B,C relative widths],
         lv:{e0,b0,c0 (equilibrium levels), eJ,bE (the two edges of the EB junction), bC,cJ (the two edges of the BC junction)}  all 0..1 (sketch, not to scale)
         s:{frame,eq,eb,bc,lines}  see-card step of each part,  show:{tabs,dep,eq,ticks,ylab,lab,dots,eqlab}}
     Returns {all, frame, eq, eb, bc, lines, g (pixel geometry), Y(level), N (names)}.  */
  function prof(o) {
    o = o || {};
    var N = NM[o.type === 'npn' ? 'npn' : 'pnp'];
    var W = o.w || 640, H = o.h || 330, x0 = o.x0 != null ? o.x0 : 78, x1 = o.x1 != null ? o.x1 : W - 52;
    var yT = o.yT != null ? o.yT : 66, yB = o.yB != null ? o.yB : H - 48;
    var dep = o.dep || [14, 34], fr = o.fr || [1.1, 1, 1.1], free = x1 - x0 - dep[0] - dep[1], tot = fr[0] + fr[1] + fr[2];
    var g = { x0: x0, x1: x1, yT: yT, yB: yB, W: W, H: H };
    g.e0 = x0; g.e1 = x0 + free * fr[0] / tot; g.b0 = g.e1 + dep[0]; g.b1 = g.b0 + free * fr[1] / tot; g.c0 = g.b1 + dep[1]; g.c1 = x1;
    g.jE = g.e1 + dep[0] * 0.3; g.jC = g.b1 + dep[1] * 0.45;
    var L = Object.assign({ e0: 0.07, b0: 0.17, c0: 0.2, eJ: 0.36, bE: 0.92, bC: 0, cJ: 0 }, o.lv || {});
    var S = Object.assign({ frame: 0, eq: 0, eb: 0, bc: 0, lines: 0 }, o.s || {});
    var show = Object.assign({ tabs: true, dep: true, eq: true, ticks: true, ylab: true, lab: true, dots: true, eqlab: true }, o.show || {});
    function Y(v) { return yB - v * (yB - yT); }
    var fm = '', eq = '', eb = '', bc = '', ln = '';
    if (show.tabs) {
      var nm = o.names || ['E   ' + N.E, 'B   ' + N.B, 'C   ' + N.C];
      fm += K.rect(g.e0, 12, g.jE - g.e0, 24, N.fE) + K.text((g.e0 + g.jE) / 2, 29, nm[0], { a: 'middle', c: 'tb' });
      fm += K.rect(g.jE, 12, g.jC - g.jE, 24, N.fB) + K.text((g.jE + g.jC) / 2, 29, nm[1], { a: 'middle', c: 'tb' });
      fm += K.rect(g.jC, 12, g.c1 - g.jC, 24, N.fC) + K.text((g.jC + g.c1) / 2, 29, nm[2], { a: 'middle', c: 'tb' });
    }
    if (show.dep) fm += K.rect(g.e1, 38, dep[0], yB - 38, 'f-dep') + K.rect(g.b1, 38, dep[1], yB - 38, 'f-dep');
    fm += K.arrow(x0 - 5, yB, x1 + 18, yB, 'k') + K.arrow(x0, yB + 4, x0, yT - 22, 'k') + K.text(x1 + 23, yB + 5, 'x');
    if (show.ylab) fm += K.text(x0 + 8, yT - 12, o.ylab || 'minority carrier\nconcentration', { c: 'sm tm' });
    if (show.ticks) {
      var tk = o.ticks || ['−x_E', '0', 'W_B'];
      fm += K.line(g.e0, yB - 4, g.e0, yB + 4, 'k') + K.text(g.e0, yB + 21, tk[0], { a: 'middle', c: 'sm' });
      fm += K.line(g.b0, yB - 4, g.b0, yB + 4, 'k') + K.text(g.b0, yB + 21, tk[1], { a: 'middle', c: 'sm' });
      fm += K.line(g.b1, yB - 4, g.b1, yB + 4, 'k') + K.text(g.b1, yB + 21, tk[2], { a: 'middle', c: 'sm' });
    }
    if (show.eq) {
      eq += K.line(g.e0, Y(L.e0), g.e1, Y(L.e0), 'gd') + K.line(g.b0, Y(L.b0), g.b1, Y(L.b0), 'gd') + K.line(g.c0, Y(L.c0), g.c1, Y(L.c0), 'gd');
      if (show.eqlab) eq += K.text(x0 - 7, Y(L.e0) + 5, N.e0, { a: 'end', c: 'tm' }) + K.text(o.b0x != null ? o.b0x : g.b0 + (o.b0off || 6), Y(L.b0) - 6, N.b0, { c: 'tm' }) + K.text(x1 + 7, Y(L.c0) + 5, N.c0, { c: 'tm' });
    }
    if (show.dots) {
      eb += mk(N.eCol, g.e1, Y(L.eJ)) + mk(N.bCol, g.b0, Y(L.bE));
      bc += mk(N.bCol, g.b1, Y(L.bC)) + mk(N.eCol, g.c0, Y(L.cJ));
    }
    if (show.lab) {
      eb += K.text(g.e1 - 8, Y(L.eJ) - 8, N.eJ, { a: 'end', c: N.tE }) + K.text(g.b0 + 9, Y(L.bE) + 1, N.bE, { c: N.tB });
      bc += K.text(g.b1 + 5, Y(L.bC) - 9, N.bC, { c: N.tB }) + K.text(g.c0 + 3, Y(L.cJ) + 21, N.cJ, { c: N.tE });
    }
    ln += K.line(g.e0, Y(L.e0), g.e1, Y(L.eJ), N.eCol) + K.line(g.b0, Y(L.bE), g.b1, Y(L.bC), N.bCol) + K.line(g.c0, Y(L.cJ), g.c1, Y(L.c0), N.eCol);
    ln += mk(N.eCol, g.e0, Y(L.e0), 3) + mk(N.eCol, g.c1, Y(L.c0), 3);
    var P = { g: g, Y: Y, N: N, L: L, frame: fm, eq: eq, eb: eb, bc: bc, lines: ln };
    P.all = K.g(S.frame, fm) + K.g(S.eq, eq) + K.g(S.lines, ln) + K.g(S.eb, eb) + K.g(S.bc, bc);
    P.svg = function (extra, label) { return K.svg(W, H, P.all + (extra || ''), { label: label || 'Minority carrier concentration through the emitter, base and collector of a BJT' }); };
    return P;
  }
  var LV = {   // sketch levels for the four modes
    active: { eJ: 0.36, bE: 0.92, bC: 0, cJ: 0 },
    cutoff: { eJ: 0, bE: 0, bC: 0, cJ: 0 },
    sat: { eJ: 0.36, bE: 0.92, bC: 0.5, cJ: 0.56 },
    reverse: { eJ: 0, bE: 0, bC: 0.8, cJ: 0.9 }
  };

  /* =====================================================================================
     LESSON 4.5  The three currents
     ===================================================================================== */

  // The forward active picture, built in 4 steps (recap of lesson 4.4).
  F.s4b_profile = function (o) {
    o = o || {};
    var P = prof({ type: o.type, s: { frame: 1, eq: 1, eb: 2, bc: 3, lines: 4 } }), g = P.g, Y = P.Y, L = P.L, N = P.N, s = '';
    s += K.g(1, K.text(g.e0 + 4, g.H - 6, 'equilibrium levels (dashed): the emitter is lowest, it has the heaviest doping', { c: 'nt' }));
    s += K.g(2, K.arrow(g.e1, Y(L.e0) - 2, g.e1, Y(L.eJ) + 7, 'og', 5) + K.arrow(g.b0, Y(L.b0) - 2, g.b0, Y(L.bE) + 7, 'og', 5) +
      K.note(g.e0 + 14, Y(0.76), 'forward bias lifts\nboth edges by\ne^{eV/kT}', { to: [g.b0 - 3, Y(0.6)], from: [g.e0 + 122, Y(0.66)] }));
    s += K.g(3, K.note(g.c0 + 12, Y(0.84), 'reverse bias pushes\nboth edges to about 0', { to: [g.b1 + 18, Y(0.13)], from: [g.c0 + 30, Y(0.7)] }));
    s += K.g(4, K.note(g.c1 + 2, Y(0.5), 'a contact holds the\nequilibrium level', { a: 'end', to: [g.c1 - 3, Y(L.c0) - 5], from: [g.c1 - 44, Y(0.38)] }));
    return P.svg(s);
  };

  // Each current is a slope (Rule 7).
  F.s4b_slopes = function (o) {
    o = o || {};
    var P = prof({ type: o.type, b0off: 18, show: { ylab: false } }), g = P.g, Y = P.Y, L = P.L, N = P.N, s = '';
    var st = o.steps === false ? [0, 0, 0, 0] : [1, 2, 3, 4];
    s += K.g(st[0], tri(g.b0, Y(L.bE), g.b1, Y(0), g.b0, Y(0), N.bCol === 'rd' ? 'f-rd' : 'f-bl') +
      flux(g.b0 + 30, Y(0.4), g.b0 + 88, Y(0.4), N.bCol, 4) +
      K.note(g.b1 + 44, Y(0.92), 'steep slope in the base\n= collector current I_C', { to: [g.b0 + 66, Y(0.52)], from: [g.b1 + 40, Y(0.86)] }));
    s += K.g(st[1], tri(g.e0, Y(L.e0), g.e1, Y(L.eJ), g.e1, Y(L.e0), N.eCol === 'rd' ? 'f-rd' : 'f-bl') +
      flux(g.e1 - 12, Y(0.54), g.e1 - 66, Y(0.54), N.eCol, 2.5) +
      K.note(g.e0 + 8, Y(0.72), 'small slope in the emitter\n= base current I_B', { to: [g.e0 + 72, Y(0.14)], from: [g.e0 + 50, Y(0.6)] }));
    s += K.g(st[2], K.note(g.c1 + 2, Y(0.52), 'tiny slope in the collector\n= leakage I_{CB0}: ignore it', { a: 'end', to: [g.c0 + 70, Y(0.1)], from: [g.c0 + 92, Y(0.4)] }));
    s += K.g(st[3], K.rect(g.e1 - 6, Y(1.02), g.b0 - g.e1 + 12, Y(0) - Y(1.02) + 4, 'pu') + K.text(g.e1 - 14, Y(0.97), 'I_E = both slopes\nat this junction', { a: 'end', c: 'tpu' }));
    return P.svg(s, 'The three currents of a BJT read from the slopes of the minority carrier lines');
  };

  // One slope highlighted, with its rise and run.  o.which: 'C' (base slope), 'B' (emitter slope), 'E' (both)
  F.s4b_slope = function (o) {
    o = o || {};
    var wh = o.which || 'C', P = prof({ type: o.type, h: 290, yT: 58, show: { ylab: false, eqlab: wh !== 'C', eq: true } }), g = P.g, Y = P.Y, L = P.L, N = P.N, s = '';
    var fb = N.bCol === 'rd' ? 'f-rd' : 'f-bl', fe = N.eCol === 'rd' ? 'f-rd' : 'f-bl';
    if (wh === 'C' || wh === 'E') {
      s += tri(g.b0, Y(L.bE), g.b1, Y(0), g.b0, Y(0), fb);
      s += dimV(g.b1 + 52, Y(0), Y(L.bE), 'rise = ' + N.bE) + K.line(g.b0 + 10, Y(L.bE), g.b1 + 58, Y(L.bE), 'gd');
      s += dimH(g.b0, g.b1, Y(0) + 34, 'run = W_B', { below: true });
      s += K.note(g.c1 + 2, Y(0.86), wh === 'C' ? 'slope = ' + N.bE + ' / W_B' : 'base slope: ' + N.bE + ' / W_B', { a: 'end' });
    }
    if (wh === 'B' || wh === 'E') {
      s += tri(g.e0, Y(L.e0), g.e1, Y(L.eJ), g.e1, Y(L.e0), fe);
      s += dimV(g.e0 + 30, Y(L.e0), Y(L.eJ), '', {}) + K.line(g.e0 + 24, Y(L.eJ), g.e1 - 6, Y(L.eJ), 'gd') + K.text(g.e0 + 38, Y(L.eJ) - 8, 'rise ≈ ' + N.eJ, { c: 'tpu' });
      s += dimH(g.e0, g.e1, Y(0) + 34, 'run = x_E', { below: true });
      s += K.note(g.e0 + 8, Y(0.86), wh === 'B' ? 'slope = ' + N.eJ + ' / x_E' : 'emitter slope: ' + N.eJ + ' / x_E');
    }
    return K.svg(g.W, 300, P.all + s, { label: 'The slope that sets this current' });
  };

  /* Carrier fluxes in forward active mode (reader figure 10), numbered 1, 2, 3.  o.type 'pnp' | 'npn', o.steps false = no build-up */
  F.s4b_flux = function (o) {
    o = o || {};
    var npn = o.type === 'npn', N = NM[npn ? 'npn' : 'pnp'], st = o.steps === false ? [0, 0, 0, 0, 0] : [1, 2, 3, 4, 5];
    var W = 640, H = 352, xa = 96, xb = 544, ya = 112, yb = 252, e1 = 250, b0 = 264, b1 = 392, c0 = 430, s = '';
    var cm = N.bCol, cn = N.eCol;              // cm: carriers injected by the emitter (main flux), cn: the other type
    var Cm = npn ? 'electrons' : 'holes', Cn = npn ? 'holes' : 'electrons', bx = (b0 + b1) / 2, mid = (ya + yb) / 2;
    s += K.rect(xa, ya, e1 + 4 - xa, yb - ya, N.fE) + K.rect(e1 + 4, ya, c0 - 16 - e1 - 4, yb - ya, N.fB) + K.rect(c0 - 16, ya, xb - c0 + 16, yb - ya, N.fC);
    s += K.rect(e1, ya, b0 - e1, yb - ya, 'f-dep') + K.rect(b1, ya, c0 - b1, yb - ya, 'f-dep') + K.rect(xa, ya, xb - xa, yb - ya, 'k');
    s += K.text(xa + 10, ya + 21, 'E   ' + N.E, { c: 'tb' }) + K.text(bx, ya + 21, 'B   ' + N.B, { c: 'tb', a: 'middle' }) + K.text(xb - 10, ya + 21, 'C   ' + N.C, { c: 'tb', a: 'end' });
    s += K.text((e1 + b0) / 2, ya - 22, 'forward\nbiased', { a: 'middle', c: 'sm tm' }) + K.text((b1 + c0) / 2, ya - 22, 'reverse\nbiased', { a: 'middle', c: 'sm tm' });
    s += K.line(xa - 56, mid, xa, mid, 'k') + K.line(xb, mid, xb + 56, mid, 'k') + K.line(bx, yb, bx, yb + 52, 'k');
    // 1: main flux
    s += K.g(st[0], flux(xa + 28, yb - 24, xb - 22, yb - 24, cm, 9) + badge(xa + 15, yb - 24, 1) +
      K.note(W - 8, yb + 36, '1: ' + Cm + ' injected by the emitter\ncross the base and are collected', { a: 'end', to: [xb - 70, yb - 16], from: [xb - 70, yb + 22] }));
    // 2: back injection
    s += K.g(st[1], flux(b0 + 50, ya + 48, e1 - 70, ya + 48, cn, 4) + badge(b0 + 64, ya + 48, 2) +
      K.note(8, 26, '2: ' + Cn + ' escape from the\nbase into the emitter', { to: [e1 - 30, ya + 40], from: [150, 52] }));
    // 3: leakage
    s += K.g(st[2], flux(c0 + 62, ya + 82, b1 - 34, ya + 82, cn, 1.6) + badge(c0 + 76, ya + 82, 3) +
      K.note(W - 8, 26, '3: a few ' + Cn + ' made by heat\nin the collector: leakage I_{CB0}', { a: 'end', to: [c0 + 30, ya + 76], from: [W - 150, 52] }));
    // base contact resupplies
    s += K.g(st[3], flux(bx - 13, yb + 50, bx - 13, yb + 5, cn, 3) + K.text(bx - 24, yb + 32, Cn + ' resupplied', { a: 'end', c: N.tE }) + K.text(bx - 24, yb + 49, 'through the base contact', { a: 'end', c: N.tE + ' sm' }));
    // conventional currents
    s += K.g(st[4], (npn ? K.arrow(xa - 14, mid - 12, xa - 50, mid - 12, 'k') + K.arrow(xb + 50, mid - 12, xb + 14, mid - 12, 'k') + K.arrow(bx + 13, yb + 50, bx + 13, yb + 14, 'k')
        : K.arrow(xa - 50, mid - 12, xa - 14, mid - 12, 'k') + K.arrow(xb + 14, mid - 12, xb + 50, mid - 12, 'k') + K.arrow(bx + 13, yb + 14, bx + 13, yb + 50, 'k')) +
      K.text(xa - 32, mid - 20, 'I_E', { a: 'middle', c: 'tb' }) + K.text(xb + 32, mid - 20, 'I_C', { a: 'middle', c: 'tb' }) + K.text(bx + 22, yb + 38, 'I_B', { c: 'tb' }) +
      K.text(8, H - 8, 'black arrows: conventional current', { c: 'sm tm' }));
    return K.svg(W, H, s, { label: 'Carrier fluxes in a ' + (npn ? 'npn' : 'pnp') + ' transistor in forward active mode' });
  };

  // The other type: swap every letter.  Two small profiles side by side.
  function mini(type, title, lv, extra) {
    var P = prof({ type: type, w: 330, h: 284, x0: 30, x1: 296, yT: 76, yB: 222, dep: [8, 20], lv: lv, show: { ylab: false, eqlab: false, ticks: false } });
    return K.svg(330, 284, P.all + K.text(165, 56, title, { a: 'middle', c: 'tb' }) + (extra ? extra(P) : ''), { label: title });
  }
  F.s4b_swap = function () {
    return K.pair(
      mini('pnp', 'pnp: holes cross the base', null, function (P) { return flux(P.g.b0 + 22, P.Y(0.36), P.g.b0 + 62, P.Y(0.36), 'rd', 3.5) + K.text(165, 278, 'I_C ∝ slope of the hole line', { a: 'middle', c: 'trd' }); }),
      mini('npn', 'npn: electrons cross the base', null, function (P) { return flux(P.g.b0 + 22, P.Y(0.36), P.g.b0 + 62, P.Y(0.36), 'bl', 3.5) + K.text(165, 278, 'I_C ∝ slope of the electron line', { a: 'middle', c: 'tbl' }); })
    );
  };

  // Stored charge = area under the line in the base (Tutorial 4 Q7, npn). Base only, like the official answer.
  F.s4b_area = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3];
    var W = 640, H = 300, x0 = 56, b0 = 182, b1 = 462, yB = 236, yT = 64, s = '';
    var yP = yT + 8, y0 = yB - 30, xc = b0 + (b1 - b0) * (yP - y0) / (yP - yB) * -1;
    xc = b0 + (b1 - b0) * (y0 - yP) / (yB - yP);
    s += K.rect(x0, 12, b0 - x0 - 12, 24, 'f-n') + K.text((x0 + b0 - 12) / 2, 29, 'E', { a: 'middle', c: 'tb' });
    s += K.rect(b0 - 12, 12, b1 - b0 + 24, 24, 'f-p') + K.text((b0 + b1) / 2, 29, 'B   p', { a: 'middle', c: 'tb' });
    s += K.rect(b1 + 12, 12, 60, 24, 'f-n') + K.text(b1 + 42, 29, 'C', { a: 'middle', c: 'tb' });
    s += K.rect(b0 - 12, 38, 12, yB - 38, 'f-dep') + K.rect(b1, 38, 12, yB - 38, 'f-dep');
    s += K.arrow(x0 - 4, yB, b1 + 90, yB, 'k') + K.arrow(x0, yB + 4, x0, yT - 20, 'k') + K.text(b1 + 95, yB + 5, 'x') + K.text(x0 + 8, yT - 8, 'electrons in the base', { c: 'sm tm' });
    s += K.line(b0, yB - 4, b0, yB + 4, 'k') + K.text(b0, yB + 21, '0', { a: 'middle', c: 'sm' }) + K.line(b1, yB - 4, b1, yB + 4, 'k') + K.text(b1, yB + 21, 'W_B', { a: 'middle', c: 'sm' });
    s += K.line(x0, y0, b1, y0, 'gd') + K.text(x0 - 6, y0 + 5, 'n_{p0}', { a: 'end', c: 'tm' });
    s += K.g(st[0], K.path('M' + b0 + ' ' + yP + 'L' + r1(xc) + ' ' + y0 + 'L' + b0 + ' ' + y0 + 'Z', 'f-bl') +
      K.note(b1 + 20, yT + 10, 'excess electrons\n= area of this triangle', { a: 'end', to: [b0 + 50, y0 - 30], from: [b1 - 30, yT + 44] }));
    s += K.line(b0, yP, b1, yB, 'bl') + K.el(b0, yP) + K.el(b1, yB) + K.text(b0 + 10, yP + 2, "n'_p", { c: 'tbl' }) + K.text(b1 + 16, yB - 8, "n''_p ≈ 0", { c: 'tbl sm' });
    s += K.g(st[1], K.darrow(b0 - 34, y0, b0 - 34, yP, 'pu') + K.line(b0 - 40, yP, b0 - 4, yP, 'gd') +       K.text(b0 - 40, (yP + y0) / 2 + 5, "n'_p − n_{p0}", { a: 'end', c: 'tpu' }) + dimH(b0, b1, yB + 40, 'W_B', { below: true }));
    s += K.g(st[2], K.note(b1 + 40, yB - 70, 'tiny dip below n_{p0}:\nignore it', { a: 'start', to: [b1 - 12, yB - 12], from: [b1 + 40, yB - 62] }));
    return K.svg(W, H, s, { label: 'Excess minority carrier charge in the base is the area of a triangle' });
  };

  /* Widget: V_EB and base width set the slopes; the slopes set the three currents.  Transistor of Tutorial 4 Q8. */
  function q8IC(V, Wum) { return 2e-4 * QE * (VT * 400) * (NI * NI / 1e16) * Math.exp(V / VT) / (Wum * 1e-4); }   // amps
  Wd.s4b_currents = function (host) {
    K.widget(host, {
      controls: [
        { id: 'V', type: 'range', label: '$V_{EB}$ (forward bias)', min: 0.57, max: 0.615, step: 0.003, value: 0.6, fmt: function (v) { return v.toFixed(3) + ' V'; } },
        { id: 'Wb', type: 'choice', label: 'Base width $W_B$', options: [[0.5, '0.5 µm'], [1, '1 µm'], [2, '2 µm']], value: 1 }
      ],
      draw: function (st) {
        var W = 640, H = 340, yB = 286, yT = 62, x0 = 44, eW = 92, bW = 100 * st.Wb, s = '';
        var e1 = x0 + eW, b0 = e1 + 10, b1 = b0 + bW, c0 = b1 + 18, c1 = c0 + 52;
        function Y(v) { return yB - v * (yB - yT); }
        var lev = 0.55 * Math.exp((st.V - 0.6) / VT), hE = 0.3 * lev;
        s += K.rect(x0, 12, e1 + 3 - x0, 24, 'f-p') + K.text((x0 + e1) / 2, 29, 'E   p^+', { a: 'middle', c: 'tb' });
        s += K.rect(e1 + 3, 12, b1 + 8 - e1 - 3, 24, 'f-n') + K.text((b0 + b1) / 2, 29, 'B   n', { a: 'middle', c: 'tb' });
        s += K.rect(b1 + 8, 12, c1 - b1 - 8, 24, 'f-p') + K.text((b1 + 8 + c1) / 2, 29, 'C', { a: 'middle', c: 'tb' });
        s += K.rect(e1, 38, 10, yB - 38, 'f-dep') + K.rect(b1, 38, 18, yB - 38, 'f-dep');
        s += K.arrow(x0 - 4, yB, c1 + 14, yB, 'k') + K.arrow(x0, yB + 4, x0, yT - 18, 'k');
        s += tri(b0, Y(lev), b1, yB, b0, yB, 'f-rd') + K.line(b0, Y(lev), b1, yB, 'rd') + K.ho(b0, Y(lev), 4) + K.ho(b1, yB, 4);
        s += tri(x0, Y(0.015), e1, Y(hE), e1, Y(0.015), 'f-bl') + K.line(x0, Y(0.015), e1, Y(hE), 'bl') + K.el(e1, Y(hE), 4);
        s += K.line(c0, yB, c1, Y(0.03), 'bl');
        s += K.text(b0 + 9, Math.max(Y(lev) + 2, yT + 4), "p'_n", { c: 'trd' }) + K.text(e1 - 8, Y(hE) - 9, "n'_p", { a: 'end', c: 'tbl' });
        s += dimH(b0, b1, yB + 16, 'W_B = ' + st.Wb + ' µm', { below: true });
        s += K.text(x0 + 6, yT - 6, 'emitter line drawn taller\nthan it really is', { c: 'sm tm' });
        // bars
        var IC = q8IC(st.V, st.Wb) * 1e3, IB = q8IC(st.V, 1) * 1e3 / 50, IE = IC + IB, top = 2.8, bx = [476, 520, 564], bw = 32;
        function bar(k, v, cls, name, mul) {
          var hpx = Math.max(1.5, Math.min(1, v * (mul || 1) / top) * (yB - yT));
          return K.rect(bx[k], yB - hpx, bw, hpx, cls) + K.text(bx[k] + bw / 2, yB + 20, name, { a: 'middle', c: 'tb' }) +
            K.text(bx[k] + bw / 2, yB - hpx - 7, v < 0.1 ? v.toFixed(3) : v.toFixed(2), { a: 'middle', c: 'sm' });
        }
        s += K.line(458, yB, 620, yB, 'k') + K.text(540, yT - 26, 'currents in mA', { a: 'middle', c: 'sm tm' });
        s += bar(0, IE, 'f-i', 'I_E') + bar(1, IC, 'f-rd', 'I_C') + bar(2, IB, 'f-bl', 'I_B');
        s += K.rect(bx[0], yB - Math.max(1.5, Math.min(1, IE / top) * (yB - yT)), bw, Math.max(1.5, Math.min(1, IE / top) * (yB - yT)), 'th');
        s += K.note(622, yB + 40, 'I_B bar is real size: tiny', { a: 'end' });
        return K.svg(W, H, s, { label: 'Minority carrier lines and the three currents of a pnp transistor' });
      },
      readout: function (st) {
        var IC = q8IC(st.V, st.Wb) * 1e3, IB = q8IC(st.V, 1) * 1e3 / 50;
        return 'Base slope sets $I_C$ = **' + IC.toFixed(2) + ' mA**. Emitter slope sets $I_B$ = **' + IB.toFixed(3) + ' mA**. Add them: $I_E$ = ' + (IC + IB).toFixed(2) + ' mA.' +
          (st.V === 0.6 && st.Wb === 1 ? ' $I_C$ here is the answer to Tutorial 4 Q8.' : '');
      }
    });
  };

  /* =====================================================================================
     LESSON 4.6  Gain and emitter efficiency
     ===================================================================================== */

  // beta is a ratio of two slopes.  o.type, o.steps false = no build-up
  F.s4b_beta = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3];
    var P = prof({ type: o.type, h: 300, yT: 58, b0off: 18, show: { ylab: false } }), g = P.g, Y = P.Y, L = P.L, N = P.N, s = '';
    var fb = N.bCol === 'rd' ? 'f-rd' : 'f-bl', fe = N.eCol === 'rd' ? 'f-rd' : 'f-bl';
    s += K.g(st[0], tri(g.b0, Y(L.bE), g.b1, Y(0), g.b0, Y(0), fb) +
      K.note(g.c1 + 2, Y(0.95), 'big slope: I_C ∝ D × ' + N.b0 + ' / W_B', { a: 'end', to: [g.b0 + 70, Y(0.5)], from: [g.b1 + 10, Y(0.89)] }));
    s += K.g(st[1], tri(g.e0, Y(L.e0), g.e1, Y(L.eJ), g.e1, Y(L.e0), fe) +
      K.note(g.e0 + 6, Y(0.8), 'small slope:\nI_B ∝ D × ' + N.e0 + ' / x_E', { to: [g.e0 + 90, Y(0.15)], from: [g.e0 + 60, Y(0.62)] }));
    s += K.g(st[2], K.text(g.W / 2, 318, 'β = I_C / I_B = base slope ÷ emitter slope', { a: 'middle', c: 'tpu tb' }));
    return K.svg(g.W, 328, P.all + s, { label: 'Current gain as the ratio of the base slope to the emitter slope' });
  };

  // Forward active vs reverse active, one SVG with two translated halves (steps work across both).
  F.s4b_reverse = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3], s = '';
    function half(lv, s0, title) {
      var P = prof({ type: 'npn', w: 330, h: 300, x0: 30, x1: 300, yT: 80, yB: 236, dep: [8, 18], lv: lv, s: { frame: s0, eq: s0, eb: s0, bc: s0, lines: s0 }, show: { ylab: false, eqlab: false, ticks: false, lab: false } });
      return { P: P, svg: P.all + K.g(s0, K.text(165, 60, title, { a: 'middle', c: 'tb' })) };
    }
    var A = half({ eJ: 0.12, bE: 0.92, bC: 0, cJ: 0 }, st[0], 'forward active: works'), B = half({ eJ: 0, bE: 0, bC: 0.82, cJ: 0.92 }, st[1], 'reverse active: poor');
    var a = A.P.g, b = B.P.g, YA = A.P.Y, YB = B.P.Y;
    s += A.svg + '<g transform="translate(350,0)">' + B.svg;
    s += K.g(st[2], tri(b.c0, YB(0.92), b.c1, YB(0.2), b.c0 + 0.01, YB(0.2), 'f-rd') +
      K.note(165, 286, 'many holes go into the light collector:\nbig wasted slope, so γ and β small', { a: 'middle', to: [b.c0 + 30, YB(0.5)], from: [190, 258] }));
    s += '</g>';
    s += K.g(st[2], K.note(165, 286, 'heavy emitter: tiny\nwasted slope, β big', { a: 'middle', to: [a.e0 + 60, YA(0.1)], from: [120, 258] }));
    return K.svg(680, 312, s, { label: 'Minority carrier profiles of an npn in forward active and reverse active mode' });
  };

  /* Widget: emitter doping, base doping, base width -> beta and gamma (npn, Dn = 2 Dp, x_E = 1 um, as in Tutorial 4 Q4) */
  Wd.s4b_gain = function (host) {
    function dop(v) { var e = Math.floor(v + 1e-9), m = Math.pow(10, v - e); return '$' + (m < 1.01 ? '' : m.toFixed(1) + '\\times') + '10^{' + e + '}$ cm$^{-3}$'; }
    function calc(st) { var b = 2 * Math.pow(10, st.lE - st.lB) * (1 / st.Wb); return { b: b, g: b / (1 + b) }; }
    K.widget(host, {
      controls: [
        { id: 'lE', type: 'range', label: 'Emitter doping $N_{DE}$', min: 17, max: 20, step: 0.5, value: 18, fmt: dop },
        { id: 'lB', type: 'range', label: 'Base doping $N_{AB}$', min: 15, max: 18, step: 0.5, value: 16, fmt: dop },
        { id: 'Wb', type: 'choice', label: 'Base width $W_B$', options: [[0.25, '0.25 µm'], [0.5, '0.5 µm'], [1, '1 µm'], [2, '2 µm']], value: 1 }
      ],
      draw: function (st) {
        var W = 640, H = 300, yB = 246, yT = 76, x0 = 40, e1 = 168, b0 = 176, b1 = b0 + 128 * st.Wb, c0 = b1 + 12, c1 = c0 + 28, s = '';
        function Y(v) { return yB - v * (yB - yT); }
        var hE = Math.min(1, Math.pow(10, st.lB - st.lE)), R = calc(st);
        s += K.rect(x0, 12, e1 + 4 - x0, 24, 'f-n') + K.text((x0 + e1) / 2, 29, 'E   n^+', { a: 'middle', c: 'tb' });
        s += K.rect(e1 + 4, 12, b1 + 6 - e1 - 4, 24, 'f-p') + K.text((b0 + b1) / 2, 29, 'B   p', { a: 'middle', c: 'tb' });
        s += K.rect(b1 + 6, 12, c1 - b1 - 6, 24, 'f-n') + K.text((b1 + 6 + c1) / 2, 29, 'C', { a: 'middle', c: 'tb' });
        s += K.rect(e1, 38, b0 - e1, yB - 38, 'f-dep') + K.rect(b1, 38, c0 - b1, yB - 38, 'f-dep');
        s += K.arrow(x0 - 4, yB, c1 + 12, yB, 'k') + K.arrow(x0, yB + 4, x0, yT - 18, 'k');
        s += tri(b0, Y(1), b1, yB, b0, yB, 'f-bl') + K.line(b0, Y(1), b1, yB, 'bl') + K.el(b0, Y(1), 4);
        s += tri(x0, yB, e1, Y(hE), e1, yB, 'f-rd') + K.line(x0, yB, e1, Math.min(yB - 1, Y(hE)), 'rd') + K.ho(e1, Math.min(yB - 1, Y(hE)), 4);
        s += K.text(b0 + 9, Y(1) + 3, "n'_p", { c: 'tbl' }) + K.text(e1 - 8, Math.min(yB - 1, Y(hE)) - 9, "p'_n", { a: 'end', c: 'trd' });
        s += dimH(x0, e1, yB + 16, 'x_E = 1 µm', { below: true }) + dimH(b0, b1, yB + 16, 'W_B', { below: true });
        s += K.text(x0 + 6, 54, 'heights to scale: p\'_n / n\'_p = N_{AB} / N_{DE}', { c: 'sm tm' });
        var px = 560;
        s += K.text(px, 92, 'β', { a: 'middle', c: 'tpu lg' }) + K.text(px, 124, R.b >= 100 ? String(Math.round(R.b)) : R.b.toFixed(1), { a: 'middle', c: 'tb lg' });
        s += K.text(px, 176, 'γ', { a: 'middle', c: 'tpu lg' }) + K.text(px, 208, R.g.toFixed(4), { a: 'middle', c: 'tb lg' });
        if (st.lB <= 15) s += K.note(W - 4, H - 6, 'very light base: high base resistance', { a: 'end' });
        return K.svg(W, H, s, { label: 'npn minority carrier lines with the current gain and emitter efficiency' });
      },
      readout: function (st) {
        var R = calc(st);
        return '$\\beta = \\dfrac{D_n N_{DE} x_E}{D_p N_{AB} W_B}$ = **' + (R.b >= 100 ? Math.round(R.b) : R.b.toFixed(1)) + '**, and $\\gamma = \\dfrac{1}{1 + 1/\\beta}$ = **' + R.g.toFixed(4) + '**.' +
          (R.g < 0.99 ? ' Gain is poor: too many carriers are wasted in the emitter.' : '');
      }
    });
  };

  /* =====================================================================================
     LESSON 4.7  Characteristic curves and real devices
     ===================================================================================== */

  // circuit symbol (copied style from the stage 4 kit).  (x,y) = middle of the base bar.  npn: arrow out of the emitter.
  function sym(x, y, type) {
    var npn = type !== 'pnp', s = '';
    s += K.line(x - 36, y, x, y, 'k') + K.line(x, y - 21, x, y + 21, 'kk');
    s += K.path('M' + x + ' ' + (y - 9) + 'L' + (x + 28) + ' ' + (y - 29) + 'V' + (y - 54), 'k');
    s += K.line(x + 28, y + 29, x + 28, y + 54, 'k');
    s += npn ? K.arrow(x, y + 9, x + 28, y + 29, 'k', 8) : K.arrow(x + 28, y + 29, x + 1.5, y + 10, 'k', 8);
    s += K.text(x - 40, y - 8, 'B', { a: 'end', c: 'tb' }) + K.text(x + 36, y - 40, 'C', { c: 'tb' }) + K.text(x + 36, y + 48, 'E', { c: 'tb' });
    return s;
  }
  // vertical battery in a vertical wire from y1 down to y2 at x.  Long thin plate = +.
  function vbat(x, y1, y2, plusTop, label, left) {
    var m = (y1 + y2) / 2, L = plusTop ? m - 4 : m + 4, S = plusTop ? m + 4 : m - 4, s = '';
    s += K.line(x, y1, x, m - 4, 'k') + K.line(x, m + 4, x, y2, 'k');
    s += K.line(x - 14, L, x + 14, L, 'k') + K.line(x - 8, S, x + 8, S, 'kk');
    s += K.text(x + (left ? 20 : -20), (plusTop ? L : S) - 2, plusTop ? '+' : '−', { a: 'middle', c: 'tb sm' });
    if (label) s += K.text(x + (left ? -20 : 20), m + 5, label, { a: left ? 'end' : 'start', c: 'tpu tb' });
    return s;
  }
  function dot(x, y) { return K.circ(x, y, 3.6, 'h-k'); }
  // a curve as a path string (so it can sit inside K.g)
  function crv(P, fn, a, b, cls, n) {
    var d = '', i, v; n = n || 100;
    for (i = 0; i <= n; i++) { v = a + (b - a) * i / n; d += (i ? 'L' : 'M') + r1(P.X(v)) + ' ' + r1(Math.max(P.o.y - 4, Math.min(P.o.y + P.o.h + 4, P.Y(fn(v))))); }
    return K.path(d, cls || 'kk');
  }
  function ce(k, v, va) { return v <= 0 ? 0 : k * (1 - Math.exp(-v / 0.2)) * (va ? 1 + v / va : 1); }

  // Common base and common emitter: circuits, then output families.  One SVG, two halves.
  F.s4b_config = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3], s = '';
    function half(cb) {
      var h = '', x = 150, y = 104, yR = 206, xL = 60, xR = 262;
      h += K.text(165, 18, cb ? 'Common base' : 'Common emitter', { a: 'middle', c: 'tb' });
      h += sym(x, y, 'npn') + K.path('M' + (x + 28) + ' ' + (y - 54) + 'V30H' + xR + 'V60', 'k') + vbat(xR, 60, 160, true, cb ? 'V_{CB}' : 'V_{CE}', false) + K.line(xR, 160, xR, yR, 'k');
      h += K.path('M' + (x - 36) + ' ' + y + 'H' + xL + 'V' + (cb ? yR : 130), 'k');
      if (!cb) h += vbat(xL, 130, yR, true, 'V_{BE}', true) + K.line(x + 28, y + 54, x + 28, yR, 'k') + dot(x + 28, yR) + K.note(x + 40, yR + 20, 'emitter shared', { a: 'start' });
      else h += vbat(x + 28, y + 54, yR, false, 'V_{BE}', false) + dot(xL, yR) + K.note(xL - 2, yR + 20, 'base shared', { a: 'start' });
      h += K.line(xL, yR, xR, yR, 'k');
      return h;
    }
    function curves(cb) {
      var P = K.plot({ x: 48, y: 262, w: 236, h: 120, xr: cb ? [-0.9, 5] : [0, 5], yr: [0, 1.25], xl: cb ? 'V_{CB}' : 'V_{CE}', yl: 'I_C' }), g = '', k;
      for (k = 1; k <= 5; k++) g += crv(P, cb ? function (v) { return Math.max(0, k / 5 * (1 - Math.exp(-(v + 0.65) / 0.06))); } : function (v) { return ce(k / 5, v); }, cb ? -0.9 : 0, 5, 'k');
      g += K.line(P.X(cb ? -0.3 : 0.7), P.Y(0.015), P.X(5), P.Y(0.015), 'k');
      g += K.arrow(P.X(5) + 18, P.Y(0.2), P.X(5) + 18, P.Y(1.1), 'k') + K.text(P.X(5) + 25, P.Y(0.6), cb ? 'I_E' : 'I_B', { c: 'tb' });
      var sh = K.rect(P.X(cb ? -0.9 : 0), P.Y(1.25), P.X(cb ? 0 : 0.7) - P.X(cb ? -0.9 : 0), P.Y(0) - P.Y(1.25), 'f-dep') +
        K.text(P.X(cb ? -0.45 : 0.35), P.Y(1.25) - 6, 'sat.', { a: 'middle', c: 'sm' }) + K.text(P.X(2.9), P.Y(1.08), 'forward active', { a: 'middle', c: 'sm tm' });
      return K.g(st[2], sh) + K.g(st[1], P.out() + g + K.text(165, 432, cb ? 'input I_E, output I_C ≈ I_E: no gain' : 'input I_B, output I_C = βI_B: gain', { a: 'middle', c: 'nt' }));
    }
    s += K.g(st[0], half(true)) + curves(true);
    s += '<g transform="translate(350,0)">' + K.g(st[0], half(false)) + curves(false) + '</g>';
    return K.svg(680, 444, s, { label: 'Common base and common emitter circuits of an npn BJT with their output curves' });
  };

  // The common emitter family with its three regions.
  F.s4b_regions = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0, 0] : [1, 2, 3, 4], s = '', g = '', k;
    var P = K.plot({ x: 80, y: 40, w: 440, h: 220, xr: [0, 5], yr: [0, 1.25], xl: 'V_{CE}', yl: 'I_C', zero: false, xt: [[0.7, '≈ 0.7 V']] });
    for (k = 1; k <= 4; k++) { g += crv(P, function (v) { return ce(k / 4, v); }, 0, 5, 'k') + K.text(P.X(5) + 8, P.Y(k / 4) + 5, 'I_B = ' + k * 10 + ' µA', { c: 'sm' }); }
    s += P.out();
    s += K.g(st[0], g);
    s += K.g(st[1], K.rect(P.X(0.7), P.Y(1.18), P.X(5) - P.X(0.7), P.Y(0.06) - P.Y(1.18), 'f-gn') + K.text(P.X(2.9), P.Y(1.1), 'ACTIVE', { a: 'middle', c: 'tb tgn' }) +
      K.text(P.X(2.9), P.Y(0.88) + 2, 'E-B forward, B-C reverse: flat, I_C = βI_B', { a: 'middle', c: 'sm' }));
    s += K.g(st[2], K.rect(P.X(0), P.Y(1.18), P.X(0.7) - P.X(0), P.Y(0) - P.Y(1.18), 'f-dep') + K.text(P.X(0.35), P.Y(1.22), 'SATURATION', { a: 'start', c: 'tb' }) +
      K.note(P.X(1.3), P.Y(0.42), 'both junctions forward:\nI_C falls below βI_B', { a: 'start', to: [P.X(0.35), P.Y(0.3)], from: [P.X(1.28), P.Y(0.4)] }));
    s += K.g(st[3], K.rect(P.X(0.7), P.Y(0.06), P.X(5) - P.X(0.7), P.Y(0) - P.Y(0.06), 'f-bl') +
      K.note(P.X(3.4), P.Y(0) + 70, 'CUT-OFF: I_B = 0, both junctions reverse, I_C ≈ 0', { a: 'middle', to: [P.X(4.2), P.Y(0.02)], from: [P.X(4.2), P.Y(0) + 56] }));
    return K.svg(680, 350, s, { label: 'Common emitter output curves with the active, saturation and cut-off regions' });
  };

  // Same word, opposite place: MOSFET saturation vs BJT saturation.
  F.s4b_satcmp = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3], s = '';
    var A = K.plot({ x: 40, y: 60, w: 250, h: 170, xr: [0, 5], yr: [0, 1.25], xl: 'V_{DS}', yl: 'I_D', zero: false });
    var B = K.plot({ x: 390, y: 60, w: 250, h: 170, xr: [0, 5], yr: [0, 1.25], xl: 'V_{CE}', yl: 'I_C', zero: false });
    function mos(k) { var vs = 1.2 * Math.sqrt(k); return function (v) { return v < vs ? k * (2 * v / vs - (v / vs) * (v / vs)) : k; }; }
    var ga = '', gb = '', k;
    for (k = 1; k <= 3; k++) { ga += crv(A, mos(k / 3), 0, 5, 'k'); gb += crv(B, function (v) { return ce(k / 3, v); }, 0, 5, 'k'); }
    s += K.g(st[0], K.text(165, 18, 'MOSFET', { a: 'middle', c: 'tb' }) + A.out() + ga + crv(A, function (v) { return (v / 1.2) * (v / 1.2); }, 0, 1.25, 'gd') +
      K.text(A.X(0.15), A.Y(1.2), 'triode', { c: 'tb' }) + K.rect(A.X(2.2), A.Y(1.2), A.X(5) - A.X(2.2), 22, 'f-rd') + K.text(A.X(3.6), A.Y(1.2) + 16, 'saturation', { a: 'middle', c: 'tb trd' }) +
      K.note(A.X(3.6), A.Y(0) + 46, 'flat part', { a: 'middle' }));
    s += K.g(st[1], K.text(515, 18, 'BJT', { a: 'middle', c: 'tb' }) + B.out() + gb + K.rect(B.X(0), B.Y(1.2), B.X(0.7) - B.X(0), B.Y(0) - B.Y(1.2), 'f-rd') +
      K.text(B.X(0.1), B.Y(1.22) - 2, 'saturation', { c: 'tb trd' }) + K.text(B.X(3.2), B.Y(1.2) + 16, 'active', { a: 'middle', c: 'tb' }) +
      K.note(B.X(0.35), B.Y(0) + 46, 'steep part', { a: 'middle' }));
    s += K.g(st[2], K.note(340, 300, 'same word, opposite part of the graph', { a: 'middle' }));
    return K.svg(680, 310, s, { label: 'The word saturation means the flat part for a MOSFET and the steep part for a BJT' });
  };

  // Base width modulation: the B-C depletion region eats into the base (npn).
  F.s4b_bwm = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3], s = '';
    var x0 = 70, e1 = 170, b0 = 180, mj = 470, d1 = 440, d2 = 380, c1 = 600, yt = 40, yb = 90;
    s += K.rect(x0, yt, e1 + 5 - x0, yb - yt, 'f-n') + K.rect(e1 + 5, yt, mj - e1 - 5, yb - yt, 'f-p') + K.rect(mj, yt, c1 - mj, yb - yt, 'f-n');
    s += K.rect(e1, yt, b0 - e1, yb - yt, 'f-dep') + K.rect(x0, yt, c1 - x0, yb - yt, 'k');
    s += K.text((x0 + e1) / 2, yt + 31, 'E   n^+', { a: 'middle', c: 'tb' }) + K.text(290, yt + 31, 'B   p', { a: 'middle', c: 'tb' }) + K.text(560, yt + 31, 'C   n', { a: 'middle', c: 'tb' });
    s += K.line(mj, yt - 12, mj, 320, 'gd') + K.text(mj, yt - 18, 'metallurgical junction', { a: 'middle', c: 'sm tm' });
    s += K.g(st[0], K.rect(d1, yt, mj + 24 - d1, yb - yt, 'f-dep'));
    s += K.g(st[1], K.rect(d2, yt, d1 - d2, yb - yt, 'f-dep') + K.rect(mj + 24, yt, 22, yb - yt, 'f-dep') +
      K.note(c1 + 6, yb + 24, 'bigger reverse V_{CB}:\nwider depletion,\nit eats into the base', { a: 'end', to: [d2 + 24, yb - 8], from: [c1 - 150, yb + 12] }));
    var yB = 320, yT = 160;
    s += K.arrow(b0 - 14, yB, c1 + 14, yB, 'k') + K.arrow(b0, yB + 4, b0, yT - 18, 'k') + K.text(b0 + 8, yT - 6, 'electrons in the base', { c: 'sm tm' });
    s += K.g(st[0], K.path('M' + b0 + ' ' + yT + 'L' + d1 + ' ' + yB + 'L' + b0 + ' ' + yB + 'Z', 'f-bl') + K.line(b0, yT, d1, yB, 'bl') + K.el(b0, yT) + K.text(b0 - 8, yT + 5, "n'_p", { a: 'end', c: 'tbl' }) +
      K.text(d1 - 46, yB - 50, 'small V_{CB}', { c: 'tbl sm' }) + dimH(b0, d1, yB + 16, 'W_B at small V_{CB}', { below: true }));
    s += K.g(st[1], K.line(b0, yT, d2, yB, 'bl') + K.text(d2 - 110, yB - 30, 'large V_{CB}', { c: 'tbl sm' }) + dimH(b0, d2, yB + 54, 'effective W_B − w_p(V_{CB})', { below: true }));
    s += K.g(st[2], K.note(c1 + 6, 214, 'same n\'_p, shorter base:\nsteeper line, so I_C rises', { a: 'end', to: [d2 - 60, 250], from: [c1 - 186, 222] }));
    return K.svg(680, 400, s, { label: 'Base width modulation: the base-collector depletion region shortens the base' });
  };

  // Early voltage: sloped curves extrapolate back to -V_A.
  F.s4b_early = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3], s = '', VA = 6, g1 = '', g2 = '', g3 = '', k;
    var P = K.plot({ x: 30, y: 46, w: 600, h: 230, xr: [-6.6, 5.4], yr: [0, 1.3], xl: '', yl: 'I_C' });
    for (k = 1; k <= 4; k++) {
      var kk = k / 4 * 0.6;
      g1 += K.line(P.X(0.7), P.Y(kk), P.X(5.4), P.Y(kk), 'gd');
      g2 += crv(P, function (v) { return ce(kk, v, VA); }, 0, 5.4, 'k');
      g3 += K.line(P.X(-VA), P.Y(0), P.X(0.6), P.Y(kk * (1 + 0.6 / VA)), 'gd');
    }
    s += P.out() + K.text(P.X(5.4) + 4, P.Y(0) + 22, 'V_{CE}', { a: 'end', c: 'tb' });
    s += K.g(st[0], g1 + K.text(P.X(5.3), P.Y(0.05), 'dashed: ideal, flat', { a: 'end', c: 'sm tm' }) + g2 +
      K.note(P.X(-3.4), P.Y(1.22), 'real: rises a little', { a: 'start', to: [P.X(1.6), P.Y(ce(0.6, 1.6, VA)) - 4], from: [P.X(-0.6), P.Y(1.16)] }));
    s += K.g(st[1], g3 + K.circ(P.X(-VA), P.Y(0), 5, 'pt') + K.text(P.X(-VA), P.Y(0) + 22, '−V_A', { a: 'middle', c: 'tpu tb' }) +
      K.note(P.X(-5.6), P.Y(0.8), 'extend every curve back:\nthey all meet at the\nEarly voltage −V_A', { to: [P.X(-VA) + 4, P.Y(0) - 6], from: [P.X(-5.2), P.Y(0.56)] }));
    s += K.g(st[2], K.note(P.X(5.4), P.Y(1.4), 'output resistance\nr_{ce} = dV_{CE} / dI_C = 1 / slope', { a: 'end', to: [P.X(4.6), P.Y(ce(0.6, 4.6, VA)) - 4], from: [P.X(4.2), P.Y(1.2)] }));
    return K.svg(660, 316, s, { label: 'Early voltage: the output curves extrapolate to one point on the voltage axis' });
  };

  /* Widget: common emitter operating point.  I_B fixed, sweep V_CE.  Sketch model: knee widened, beta = 100. */
  Wd.s4b_ce = function (host) {
    K.widget(host, {
      controls: [
        { id: 'IB', type: 'choice', label: 'Base current $I_B$', options: [[10, '10 µA'], [20, '20 µA'], [30, '30 µA']], value: 20 },
        { id: 'V', type: 'range', label: '$V_{CE}$', min: 0, max: 5, step: 0.05, value: 3, fmt: function (v) { return v.toFixed(2) + ' V'; } },
        { id: 'E', type: 'toggle', label: 'Base width modulation', value: false }
      ],
      draw: function (st) {
        var W = 660, H = 320, s = '', VA = st.E ? 8 : 0, k;
        var P = K.plot({ x: 50, y: 50, w: 290, h: 200, xr: [0, 5], yr: [0, 4], xl: 'V_{CE} (V)', yl: 'I_C (mA)', zero: false, yt: [[1, '1'], [2, '2'], [3, '3']], xt: [[0.7, '0.7'], [5, '5']] });
        s += K.rect(P.X(0), P.Y(4), P.X(0.7) - P.X(0), P.Y(0) - P.Y(4), 'f-dep') + K.text(P.X(0.35), P.Y(4) - 6, 'sat.', { a: 'middle', c: 'sm' });
        s += P.out();
        for (k = 1; k <= 3; k++) s += crv(P, function (v) { return ce(k, v, VA); }, 0, 5, k * 10 === st.IB ? 'kk' : 'gd');
        var ic = ce(st.IB / 10, st.V, VA), sat = st.V < 0.7;
        s += K.circ(P.X(st.V), P.Y(ic), 6, 'pt');
        s += K.text(150, 22, sat ? 'SATURATION: B-C forward' : 'ACTIVE: B-C reverse', { c: 'tb ' + (sat ? 'trd' : 'tgn') });
        // base profile
        var b0 = 420, b1 = 610, yB = 250, yT = 80, frac = Math.exp(-st.V / 0.2), weff = VA ? (b1 - b0) / (1 + st.V / VA) : (b1 - b0), be = b0 + weff;
        function Y(v) { return yB - v * (yB - yT); }
        s += K.rect(b0 - 10, 36, b1 - b0 + 10, 22, 'f-p') + K.text((b0 + b1) / 2, 52, 'base (p)', { a: 'middle', c: 'tb' });
        s += K.rect(be, 60, b1 + 16 - be, yB - 60, 'f-dep');
        s += K.arrow(b0 - 14, yB, b1 + 30, yB, 'k') + K.arrow(b0, yB + 4, b0, yT - 16, 'k');
        s += K.path('M' + b0 + ' ' + r1(Y(1)) + 'L' + r1(be) + ' ' + r1(Y(frac)) + 'L' + r1(be) + ' ' + yB + 'L' + b0 + ' ' + yB + 'Z', 'f-bl') + K.line(b0, Y(1), be, Y(frac), 'bl') + K.el(b0, Y(1)) + K.el(be, Y(frac));
        s += K.text(b0 + 8, Y(1) + 2, "n'_p", { c: 'tbl' }) + K.text(be + 8, Y(frac) - 8, "n''_p", { c: 'tbl' });
        s += K.text(b0 - 4, yB + 22, 'E side', { c: 'sm tm' }) + K.text(b1 + 14, yB + 22, 'C side', { a: 'end', c: 'sm tm' });
        s += K.text((b0 + b1) / 2, H - 10, 'sketch: the knee is drawn wider than it really is', { a: 'middle', c: 'sm tm' });
        return K.svg(W, H, s, { label: 'Common emitter operating point and the electron profile in the base' });
      },
      readout: function (st) {
        var VA = st.E ? 8 : 0, ic = ce(st.IB / 10, st.V, VA), vbc = 0.7 - st.V;
        return '$V_{BC} = V_{BE} - V_{CE} = 0.7 - ' + st.V.toFixed(2) + ' = ' + vbc.toFixed(2) + '$ V: B-C junction **' + (vbc > 0 ? 'forward' : 'reverse') + '** biased. $I_C$ = **' + ic.toFixed(2) + ' mA**' + (st.V >= 0.7 ? ' ≈ $\\beta I_B$.' : ', below $\\beta I_B$ = ' + (st.IB / 10).toFixed(0) + ' mA.');
      }
    });
  };

  /* =====================================================================================
     LESSON 4.8  Small-signal model
     ===================================================================================== */
  function term(x, y) { return K.circ(x, y, 4.5, 'f-w'); }
  // vertical zig-zag resistor from y1 to y2 at x
  function resV(x, y1, y2, label, side) {
    var m = (y1 + y2) / 2, a = m - 24, b = m + 24, d = 'M' + x + ' ' + y1 + 'V' + a, i;
    for (i = 0; i < 6; i++) d += 'L' + (x + (i % 2 ? -7 : 7)) + ' ' + r1(a + (i + 0.5) * 8);
    d += 'L' + x + ' ' + b + 'V' + y2;
    return K.path(d, 'k') + (label ? K.text(x + (side === 'l' ? -14 : 14), m + 5, label, { a: side === 'l' ? 'end' : 'start', c: 'tb' }) : '');
  }
  function capV(x, y1, y2, label, side) {
    var m = (y1 + y2) / 2;
    return K.line(x, y1, x, m - 4, 'k') + K.line(x, m + 4, x, y2, 'k') + K.line(x - 12, m - 4, x + 12, m - 4, 'kk') + K.line(x - 12, m + 4, x + 12, m + 4, 'kk') +
      (label ? K.text(x + (side === 'l' ? -16 : 16), m + 5, label, { a: side === 'l' ? 'end' : 'start', c: 'tb' }) : '');
  }
  // current source (circle with arrow pointing down) from y1 to y2
  function srcV(x, y1, y2, label, side) {
    var m = (y1 + y2) / 2;
    return K.line(x, y1, x, m - 17, 'k') + K.line(x, m + 17, x, y2, 'k') + K.circ(x, m, 17, 'f-w') + K.arrow(x, m - 10, x, m + 11, 'k', 7) +
      (label ? K.text(x + (side === 'l' ? -24 : 24), m + 5, label, { a: side === 'l' ? 'end' : 'start', c: 'tb' }) : '');
  }
  function ground(x, y) { return K.line(x - 12, y, x + 12, y, 'k') + K.line(x - 8, y + 5, x + 8, y + 5, 'k') + K.line(x - 4, y + 10, x + 4, y + 10, 'k'); }

  // Where each part of the model sits in the device (slide 19 top, npn)
  F.s4b_origin = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0, 0] : [1, 2, 3, 4], s = '', yt = 30, yb = 80;
    var x0 = 40, e1 = 200, b0 = 212, b1 = 380, c0 = 420, c1 = 640;
    s += K.rect(x0, yt, e1 + 6 - x0, yb - yt, 'f-n') + K.rect(e1 + 6, yt, b1 + 20 - e1 - 6, yb - yt, 'f-p') + K.rect(b1 + 20, yt, c1 - b1 - 20, yb - yt, 'f-n');
    s += K.rect(e1, yt, b0 - e1, yb - yt, 'f-dep') + K.rect(b1, yt, c0 - b1, yb - yt, 'f-dep') + K.rect(x0, yt, c1 - x0, yb - yt, 'k');
    s += K.text((x0 + e1) / 2, yt + 31, 'E   n^+', { a: 'middle', c: 'tb' }) + K.text((b0 + b1) / 2, yt + 31, 'B   p', { a: 'middle', c: 'tb' }) + K.text((c0 + c1) / 2, yt + 31, 'C   n', { a: 'middle', c: 'tb' });
    var y1 = 124, y2 = 204;
    s += K.g(st[0], K.line(96, y1, 166, y1, 'k') + K.line(96, y2, 166, y2, 'k') + resV(96, y1, y2, 'R_{π}', 'l') + capV(166, y1, y2, 'C_{diff,BE}', 'r') +
      K.arrow(e1 + 6, yb + 4, 140, y1 - 4, 'og', 5) + K.text(130, 240, 'forward E-B diode', { a: 'middle', c: 'nt' }));
    s += K.g(st[1], K.line(330, y1, 390, y1, 'k') + K.line(330, y2, 390, y2, 'k') + srcV(330, y1, y2, '', '') + resV(390, y1, y2, 'R_o', 'r') + K.text(330, y1 - 10, 'g_m v_{be}', { a: 'middle', c: 'tb' }) +
      K.arrow(300, yb + 4, 322, y1 - 28, 'og', 5) + K.text(360, 240, 'diffusion across the base', { a: 'middle', c: 'nt' }));
    s += K.g(st[2], K.line(510, y1, 580, y1, 'k') + K.line(510, y2, 580, y2, 'k') + resV(510, y1, y2, 'R_{BC}', 'l') + capV(580, y1, y2, 'C_{depl,BC}', 'r') +
      K.arrow(b1 + 20, yb + 4, 540, y1 - 4, 'og', 5) + K.text(560, 240, 'reverse B-C diode', { a: 'middle', c: 'nt' }));
    s += K.g(st[3], K.text(340, 276, 'low frequency: drop the capacitors; R_{BC} is huge, drop it too', { a: 'middle', c: 'tpu' }));
    return K.svg(690, 288, s, { label: 'Where each element of the BJT small-signal model comes from' });
  };

  // The simplified small-signal circuit.  o.small: compact version for the comparison picture, o.mos: MOSFET version
  function ssc(x, o) {
    o = o || {};
    var m = o.mos, st = o.st || [0, 0, 0, 0], k = o.k || 1, yT = o.yT || 90, yB = o.yB || 230, s = '';
    var xT = x, xR = x + 110 * k, xS = x + 300 * k / 1.15, xO = x + 410 * k / 1.15, xC = x + 520 * k / 1.15, xE = (xR + xS) / 2;
    var nB = m ? 'G' : 'B', nC = m ? 'D' : 'C', nE = m ? 'S' : 'E', v = m ? 'v_{gs}' : 'v_{be}';
    var inp = term(xT, yT) + K.text(xT - 10, yT + 5, nB, { a: 'end', c: 'tb' }) + K.line(xT + 4.5, yT, xR, yT, 'k') + K.line(xR, yB, xC - 30, yB, 'k') + K.line(xE, yB, xE, yB + 16, 'k') + ground(xE, yB + 16) + K.text(xE + 16, yB + 26, nE, { c: 'tb' }) +
      K.text(xT + 8, yT + (yB - yT) * 0.22 + 8, '+', { a: 'middle', c: 'tb' }) + K.text(xT + 8, yB - 8, '−', { a: 'middle', c: 'tb' }) + K.text(xT + 14, (yT + yB) / 2 + 5, v, { c: 'tpu tb' });
    inp += m ? K.text(xT + 8, yT - 10, 'open: no gate current', { c: 'sm tm' }) : resV(xR, yT, yB, 'r_{be}', 'r') + K.circ(xR, yT, 3.6, 'h-k') + K.circ(xR, yB, 3.6, 'h-k');
    if (m) inp = inp.replace(K.line(xR, yB, xC - 30, yB, 'k'), K.line(xT, yB, xC - 30, yB, 'k'));
    s += K.g(st[0], inp);
    s += K.g(st[1], srcV(xS, yT, yB, o.compact ? '' : 'β i_b = g_m v_{be}', 'l') + (o.compact ? K.text(xS, yT - 10, m ? 'g_m v_{gs}' : 'g_m v_{be}', { a: 'middle', c: 'tb' }) : '') + K.line(xS, yT, xC - 4.5, yT, 'k') + term(xC, yT) + K.text(xC + 10, yT + 5, nC, { c: 'tb' }) + K.circ(xS, yB, 3.6, 'h-k') + K.circ(xS, yT, 3.6, 'h-k'));
    s += K.g(st[2], resV(xO, yT, yB, m ? 'r_{ds}' : 'r_{ce}', 'r') + K.circ(xO, yT, 3.6, 'h-k') + K.circ(xO, yB, 3.6, 'h-k') + K.line(xO, yB, xC - 30, yB, 'k'));
    if (!m && !o.compact) s += K.g(st[3], K.arrow(xT + 30, yT - 12, xT + 70, yT - 12, 'k', 7) + K.text(xT + 50, yT - 20, 'i_b', { a: 'middle', c: 'tb' }) + K.arrow(xC - 70, yT - 12, xC - 30, yT - 12, 'k', 7) + K.text(xC - 50, yT - 20, 'i_c', { a: 'middle', c: 'tb' }));
    if (m && st[2] === 0) s = s.replace('<polygon', '<polygon');
    return s;
  }
  F.s4b_ssc = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0, 0] : [1, 2, 3, 4], s = ssc(70, { st: st, k: 1.15, yT: 100, yB: 240 });
    s += K.g(st[0], K.note(8, 300, 'r_{be}: the small-signal resistance\nof the forward biased E-B diode', { a: 'start', to: [190, 200], from: [90, 284] }));
    s += K.g(st[1], K.note(330, 36, 'the base current controls the collector current', { a: 'middle', to: [370, 132], from: [330, 42] }));
    s += K.g(st[2], K.note(632, 300, 'r_{ce}: from base width\nmodulation (Early)', { a: 'end', to: [500, 210], from: [560, 284] }));
    return K.svg(640, 334, s, { label: 'Small-signal equivalent circuit of a BJT' });
  };

  // g_m is the slope of I_C against V_BE at the bias point
  F.s4b_gm = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0] : [1, 2, 3], s = '';
    var f = function (v) { return Math.exp((v - 0.7) / 0.026); }, P = K.plot({ x: 80, y: 44, w: 440, h: 230, xr: [0.6, 0.74], yr: [0, 1.6], zero: false, xl: 'V_{BE} (V)', yl: 'I_C', xt: [[0.6, '0.60'], [0.65, '0.65'], [0.7, '0.70']] });
    var v0 = 0.69, i0 = f(v0), sl = i0 / 0.026;
    s += P.out() + K.g(st[0], crv(P, f, 0.6, 0.712, 'kk') + K.circ(P.X(v0), P.Y(i0), 5.5, 'pt') + K.note(P.X(0.605), P.Y(0.75), 'exponential:\nI_C ∝ e^{eV_{BE}/kT}', { a: 'start' }));
    s += K.g(st[1], K.line(P.X(v0 - 0.02), P.Y(i0 - 0.02 * sl), P.X(v0 + 0.025), P.Y(i0 + 0.025 * sl), 'gn') +
      K.line(P.X(v0), P.Y(i0), P.X(v0 + 0.02), P.Y(i0), 'pu') + K.line(P.X(v0 + 0.02), P.Y(i0), P.X(v0 + 0.02), P.Y(i0 + 0.02 * sl), 'pu') +
      K.text(P.X(v0 + 0.01), P.Y(i0) + 18, 'Δv_{be}', { a: 'middle', c: 'tpu' }) + K.text(P.X(v0 + 0.02) + 6, P.Y(i0 + 0.01 * sl) + 5, 'Δi_c', { c: 'tpu' }) +
      K.note(P.X(0.605), P.Y(1.45), 'slope at the bias point\n= g_m = I_C / V_T', { a: 'start', to: [P.X(v0 + 0.012), P.Y(i0 + 0.012 * sl) - 4], from: [P.X(0.64), P.Y(1.3)] }));
    s += K.g(st[2], K.note(P.X(0.742), P.Y(0.3), 'higher up the curve:\nsteeper, so bigger g_m', { a: 'end' }));
    return K.svg(640, 334, s, { label: 'Transconductance as the slope of collector current against base-emitter voltage' });
  };

  // MOSFET vs BJT: the two small-signal circuits and a comparison table
  F.s4b_mosbjt = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0] : [1, 2], s = '', a = [st[0], st[0], st[0], st[0]];
    s += K.text(170, 22, 'MOSFET', { a: 'middle', c: 'tb' }) + K.text(510, 22, 'BJT', { a: 'middle', c: 'tb' });
    s += K.g(st[0], ssc(40, { mos: true, compact: true, k: 0.62, yT: 70, yB: 160 }) + '<g transform="translate(340,0)">' + ssc(40, { compact: true, k: 0.62, yT: 70, yB: 160 }) + '</g>');
    var rows = [['control', 'gate voltage v_{gs}', 'base current i_b (or v_{be})'], ['input resistance', '∞: oxide, no gate current', 'r_{be} = β / g_m: a diode'],
      ['g_m (saturation / active)', 'μC_{ox}(W/L)(V_{GS} − V_{th})', 'I_C / V_T'], ['output resistance', 'channel length modulation', 'base width modulation'],
      ['current carried by', 'channel electrons, drift', 'minority carriers, diffusion']], y = 228, t = '';
    t += K.line(20, y - 20, 660, y - 20, 'gd');
    rows.forEach(function (r, i) {
      var yy = y + i * 34;
      t += K.text(26, yy, r[0], { c: 'tb sm' }) + K.text(250, yy, r[1], { c: 'sm' }) + K.text(470, yy, r[2], { c: 'sm' }) + K.line(20, yy + 14, 660, yy + 14, 'gd');
    });
    s += K.g(st[1], t);
    return K.svg(680, y + 5 * 34 + 4, s, { label: 'MOSFET and BJT small-signal models compared' });
  };

  /* Widget: g_m and r_be from the bias current */
  Wd.s4b_gm = function (host) {
    K.widget(host, {
      controls: [
        { id: 'I', type: 'range', label: 'Bias current $I_C$', min: 0.2, max: 3, step: 0.1, value: 1, fmt: function (v) { return v.toFixed(1) + ' mA'; } },
        { id: 'b', type: 'choice', label: '$\\beta$', options: [[50, '50'], [100, '100'], [200, '200']], value: 100 }
      ],
      draw: function (st) {
        var s = '', P = K.plot({ x: 70, y: 44, w: 360, h: 210, xr: [0.6, 0.74], yr: [0, 3.4], zero: false, xl: 'V_{BE} (V)', yl: 'I_C (mA)', xt: [[0.65, '0.65'], [0.7, '0.70']], yt: [[1, '1'], [2, '2'], [3, '3']] });
        var f = function (v) { return Math.exp((v - 0.7) / 0.026); }, v0 = 0.7 + 0.026 * Math.log(st.I), sl = st.I / 0.026, gm = st.I / 26, rbe = st.b / gm / 1000;
        s += P.out() + crv(P, f, 0.6, 0.7318, 'kk');
        s += K.line(P.X(v0 - 0.02), P.Y(st.I - 0.02 * sl), P.X(v0 + 0.02), P.Y(st.I + 0.02 * sl), 'gn') + K.circ(P.X(v0), P.Y(st.I), 5.5, 'pt');
        s += K.text(560, 70, 'g_m', { a: 'middle', c: 'tpu lg' }) + K.text(560, 100, (gm * 1000).toFixed(1) + ' mS', { a: 'middle', c: 'tb lg' });
        s += K.text(560, 160, 'r_{be}', { a: 'middle', c: 'tpu lg' }) + K.text(560, 190, rbe >= 1 ? rbe.toFixed(2) + ' kΩ' : (rbe * 1000).toFixed(0) + ' Ω', { a: 'middle', c: 'tb lg' });
        s += K.text(560, 236, 'green: tangent, slope = g_m', { a: 'middle', c: 'sm tgn' });
        return K.svg(660, 310, s, { label: 'Bias point on the exponential I_C against V_BE curve, with g_m and r_be' });
      },
      readout: function (st) {
        var gm = st.I / 26, rbe = st.b / gm / 1000;
        return '$g_m = I_C / V_T = ' + st.I.toFixed(1) + '\\ \\text{mA} / 26\\ \\text{mV}$ = **' + (gm * 1000).toFixed(1) + ' mS**. $r_{be} = \\beta / g_m$ = **' + (rbe >= 1 ? rbe.toFixed(2) + ' kΩ' : (rbe * 1000).toFixed(0) + ' Ω') + '**.';
      }
    });
  };

  /* =====================================================================================
     LESSON 4.9  Checkpoint
     ===================================================================================== */
  function inner(svg) { return svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
  function at(x, y, svg) { return '<g transform="translate(' + x + ',' + y + ')">' + inner(svg) + '</g>'; }

  // npn band diagram with the base grounded.  o: {fE, fC (+ = forward), w, h, mini, notes}
  function bjtBand(o) {
    o = o || {};
    var fE = o.fE || 0, fC = o.fC || 0, mini = !!o.mini;
    var regs = [
      { type: 'n', N: 1e18, name: mini ? 'n^+' : 'E   n^+', V: -fE, efName: mini ? ' ' : 'E_{FE}' },
      { type: 'p', N: 1e16, name: mini ? 'p' : 'B   p', frac: 0.62, V: 0, efName: mini ? ' ' : 'E_{FB}' },
      { type: 'n', N: 1e15, name: mini ? 'n' : 'C   n', V: -fC, efName: mini ? ' ' : 'E_{FC}' }
    ];
    return K.stack({ w: o.w || 640, h: o.h || 360, regions: regs, top: mini ? 34 : 54, padL: mini ? 14 : 62, padR: mini ? 14 : 70, ppe: o.ppe,
      show: { ei: false, labels: !mini, carriers: false, barrier: false }, label: 'npn band diagram, base grounded' }, o.extra);
  }
  F.s4b_band = function (o) {
    o = o || {};
    return bjtBand({ fE: 0.45, fC: -0.6, extra: function (B, G) {
      var s = '', J = G.J, xs = G.xs, rg = G.regs;
      s += B.gap(xs[1] - J[0].wl - 16, rg[0]._ef, rg[1]._ef, 'eV_{BE}', { side: 'l' });
      s += B.gap(xs[2] + J[1].wr + 22, rg[1]._ef, rg[2]._ef, 'eV_{CB}', { side: 'l' });
      s += K.arrow(xs[0] + 30, B.Y(G.ec(xs[0] + 30)) - 12, xs[1] + 30, B.Y(G.ec(xs[1] + 30)) - 14, 'bl') + K.text(xs[0] + 30, B.Y(G.ec(xs[0] + 30)) - 22, 'electrons over a lower barrier', { c: 'tbl sm' });
      s += K.note(G.W - 8, G.H - 8, 'B-C: big drop, electrons roll down into the collector', { a: 'end', to: [xs[2] + J[1].wr * 0.45, B.Y(G.ec(xs[2] + J[1].wr * 0.45)) + 4], from: [xs[2] + J[1].wr * 0.45 + 10, G.H - 22] });
      return s;
    } });
  };
  F.s4b_modes4 = function () {
    var M = [['Cut-off: both reverse', -0.25, -0.4], ['Forward active: E-B fwd, B-C rev', 0.4, -0.4], ['Saturation: both forward', 0.4, 0.3], ['Reverse active: E-B rev, B-C fwd', -0.4, 0.4]], s = '';
    M.forEach(function (m, i) {
      var x = (i % 2) * 345, y = Math.floor(i / 2) * 262;
      s += at(x, y + 18, bjtBand({ fE: m[1], fC: m[2], mini: true, w: 330, h: 230, ppe: 58 })) + K.text(x + 165, y + 14, m[0], { a: 'middle', c: 'tb' });
    });
    return K.svg(680, 516, s, { label: 'npn band diagrams in the four modes, base grounded' });
  };
  F.s4b_prof4 = function () {
    var M = [['Cut-off', LV.cutoff], ['Forward active', LV.active], ['Saturation', LV.sat], ['Reverse active', LV.reverse]], s = '';
    M.forEach(function (m, i) {
      var x = (i % 2) * 345, y = Math.floor(i / 2) * 250;
      var P = prof({ type: 'npn', w: 330, h: 240, x0: 30, x1: 300, yT: 78, yB: 214, dep: [8, 18], lv: m[1], show: { ylab: false, eqlab: false, ticks: false, lab: false } });
      s += '<g transform="translate(' + x + ',' + y + ')">' + P.all + K.text(165, 62, m[0], { a: 'middle', c: 'tb' }) + '</g>';
    });
    return K.svg(680, 490, s, { label: 'npn minority carrier profiles in the four modes' });
  };
  F.s4b_profQ = function (o) {
    o = o || {};
    var P = prof({ type: 'npn', w: 400, h: 250, x0: 40, x1: 360, yT: 70, yB: 214, dep: [8, 18], lv: LV[o.mode || 'sat'], show: { ylab: false, ticks: false, lab: false, eqlab: false } });
    return K.svg(400, 250, P.all, { label: 'A minority carrier profile of an npn: which mode?' });
  };

  // Rule 6 three times: a voltage lowers a barrier, carriers spill over.  Hand-drawn conduction band edges.
  F.s4b_barrier3 = function (o) {
    o = o || {};
    var st = o.steps === false ? [0, 0, 0, 0] : [1, 2, 3, 4], s = '';
    function panel(x, title, hi, lo, shape, note) {
      var p = '', y0 = 200, w = 200;
      function path(h) { return shape(x, y0, w, h); }
      p += K.text(x + w / 2, 40, title, { a: 'middle', c: 'tb' });
      p += K.path(path(hi), 'gd') + K.path(path(lo), 'kk');
      p += K.el(x + 14, y0 - 8) + K.el(x + 28, y0 - 8) + K.el(x + 42, y0 - 8) + K.el(x + 21, y0 - 18) + K.el(x + 35, y0 - 18);
      p += K.arrow(x + 50, y0 - 30, x + w * 0.62, y0 - lo - 14, 'bl');
      p += K.text(x + w / 2, 292, note, { a: 'middle', c: 'nt' });
      return p;
    }
    var diode = function (x, y, w, h) { return 'M' + x + ' ' + y + 'H' + (x + 70) + 'C' + (x + 100) + ' ' + y + ' ' + (x + 100) + ' ' + (y - h) + ' ' + (x + 130) + ' ' + (y - h) + 'H' + (x + w); };
    var mos = function (x, y, w, h) { return 'M' + x + ' ' + y + 'H' + (x + 50) + 'C' + (x + 70) + ' ' + y + ' ' + (x + 70) + ' ' + (y - h) + ' ' + (x + 90) + ' ' + (y - h) + 'H' + (x + 120) + 'C' + (x + 140) + ' ' + (y - h) + ' ' + (x + 140) + ' ' + (y + 30) + ' ' + (x + 160) + ' ' + (y + 30) + 'H' + (x + w); };
    var bjt = function (x, y, w, h) { return 'M' + x + ' ' + y + 'H' + (x + 50) + 'C' + (x + 66) + ' ' + y + ' ' + (x + 66) + ' ' + (y - h) + ' ' + (x + 82) + ' ' + (y - h) + 'H' + (x + 120) + 'C' + (x + 140) + ' ' + (y - h) + ' ' + (x + 140) + ' ' + (y + 60) + ' ' + (x + 160) + ' ' + (y + 60) + 'H' + (x + w); };
    s += K.g(st[0], panel(10, 'pn diode', 110, 50, diode, 'V_F lowers the barrier'));
    s += K.g(st[1], panel(240, 'MOSFET (S → channel → D)', 110, 40, mos, 'V_{GS} lowers the barrier'));
    s += K.g(st[2], panel(470, 'BJT (E → B → C)', 110, 50, bjt, 'V_{BE} lowers the barrier'));
    s += K.g(st[3], K.text(340, 322, 'grey: no voltage.  black: with voltage.  Lower barrier: exponentially more electrons get over.', { a: 'middle', c: 'tpu' }));
    return K.svg(690, 334, s, { label: 'Rule 6 in the diode, the MOSFET and the BJT: a voltage lowers a barrier' });
  };
})();
