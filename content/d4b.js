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
})();
