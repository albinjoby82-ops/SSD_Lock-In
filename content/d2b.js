/* Stage 2, second half: figures and widgets for lessons 2.5 to 2.9.
   Minority carrier injection, the diode current, the depletion region, the small-signal model.
   Reusable drawing helpers defined here (other stages may call them):
     F.s2b_prof(o)   minority carrier profile of a short pn diode: the pattern the BJT uses again
     F.s2b_depl(o)   aligned graphs of charge, field, potential and bands through a depletion region
*/
(function () {
  var F = SSD.figs, Wd = SSD.widgets;
  var VT = 0.026, NI = 1.45e10, QE = 1.6e-19, EPS = 8.85e-14 * 11.9;   // F/cm, with the tutorial's eps_r = 11.9
  function r(v) { return Math.round(v * 10) / 10; }
  // a number for an SVG label:  47000 -> '4.7×10^{4}'
  function sv(v, sig) {
    if (v === 0) return '0'; sig = sig || 2;
    var neg = v < 0 ? '−' : '', a = Math.abs(v), e = Math.floor(Math.log(a) / Math.LN10 + 1e-9), m = a / Math.pow(10, e);
    if (e >= -2 && e <= 3) return neg + String(parseFloat(a.toPrecision(sig)));
    var ms = m.toFixed(sig - 1); if (parseFloat(ms) >= 10) { ms = (1).toFixed(sig - 1); e++; }
    return neg + (parseFloat(ms) === 1 ? '' : ms + '×') + '10^{' + e + '}';
  }
  function lg(v) { return K.clamp(Math.log(Math.max(v, 1e-30)) / Math.LN10 / 19, 0, 1); }   // sketch height on a log scale: 10^19 fills the plot
  function poly(pts, cls) { return K.path('M' + pts.map(function (p) { return r(p[0]) + ' ' + r(p[1]); }).join('L') + 'Z', cls); }

  /* ---------- prof: minority carrier profile of a short pn diode (p left, n right) ----------
     Returns {s: svg body, x0, x1, xl, xr, xj, yt, yb, Y(f)} so a figure can add its own notes.
     o: x, y, w, h   plot box; the baseline is at y + h
        gap, gl      width in px of the depletion strip (56) and the part of it on the p side (0.5)
        n: [contact, edge]   heights 0..1 of the blue line n_p(x) in the p region
        p: [edge, contact]   heights 0..1 of the red line p_n(x) in the n region
        n0, p0       heights of the dotted equilibrium levels (default: the contact values)
        maj: [pp, nn] heights of the flat majority lines (omit to hide them)
        lab: {nE, pE, n0, p0, pp, nn, axN, axP, bp, bn, cl, cr, wl, wr}   label text ('' hides one)
        edgeIn       true puts the edge labels inside the depletion strip (use a wide gap)
        shade        true tints the two excess triangles
        len: ['L_n', 'L_p']  length arrows under the axis
        bar: false   hides the device bar;  frame: true draws only bar, strip and axes
        s: {bar, axes, eq, edge, line, maj, shade, len}   see-card step of each part */
  function prof(o) {
    var x0 = o.x, x1 = o.x + o.w, yt = o.y, yb = o.y + o.h, gap = o.gap == null ? 56 : o.gap, gl = o.gl == null ? 0.5 : o.gl;
    var xl = (o.xj != null ? o.xj : (x0 + x1) / 2) - gap * gl, xr = xl + gap, xj = xl + gap * gl;
    var S = Object.assign({ bar: 0, axes: 0, eq: 0, edge: 0, line: 0, maj: 0, shade: 0, len: 0 }, o.s || {});
    var L = Object.assign({ nE: "n'_p", pE: "p'_n", n0: 'n_{p0}', p0: 'p_{n0}', pp: 'p_p', nn: 'n_n', axN: 'n_p(x)', axP: 'p_n(x)', bp: 'p-type', bn: 'n-type', cl: 'contact', cr: 'contact', wl: '−w_p', wr: 'w_n' }, o.lab || {});
    function Y(f) { return yb - f * o.h; }
    var s = '', t = '';
    if (o.bar !== false) {
      var by = o.barY != null ? o.barY : yt - 74;
      t = K.rect(x0 - 14, by, 14, 26, 'f-metal') + K.rect(x1, by, 14, 26, 'f-metal') + K.rect(x0, by, xj - x0, 26, 'f-p') + K.rect(xj, by, x1 - xj, 26, 'f-n') +
        K.rect(xl, by, gap, 26, 'f-dep') + K.text((x0 + xl) / 2, by + 18, L.bp, { a: 'middle', c: 'tb' }) + K.text((xr + x1) / 2, by + 18, L.bn, { a: 'middle', c: 'tb' });
      s += K.g(S.bar, t);
    }
    t = K.rect(xl, yt - 20, gap, o.h + 20, 'f-dep') + K.line(x0, yb, x1, yb, 'k') + K.arrow(xl, yb, xl, yt - 24, 'k') + K.arrow(xr, yb, xr, yt - 24, 'k') +
      K.line(x0, yb - 5, x0, yb + 5, 'k') + K.line(x1, yb - 5, x1, yb + 5, 'k') +
      (L.axN ? K.text(xl - 7, yt - 28, L.axN, { a: 'end', c: 'tbl tb' }) : '') + (L.axP ? K.text(xr + 7, yt - 28, L.axP, { c: 'trd tb' }) : '') +
      K.text(x0, yb + 20, L.cl, { a: 'middle', c: 'sm' }) + K.text(x1, yb + 20, L.cr, { a: 'middle', c: 'sm' }) + K.text(xl, yb + 20, L.wl, { a: 'middle', c: 'sm' }) + K.text(xr, yb + 20, L.wr, { a: 'middle', c: 'sm' });
    s += K.g(S.axes, t);
    var G = { s: s, x0: x0, x1: x1, xl: xl, xr: xr, xj: xj, yt: yt, yb: yb, Y: Y };
    if (o.len) s += K.g(S.len, K.darrow(x0 + 2, yb + 38, xl - 2, yb + 38, 'th', 5) + K.text((x0 + xl) / 2, yb + 56, o.len[0], { a: 'middle' }) + K.darrow(xr + 2, yb + 38, x1 - 2, yb + 38, 'th', 5) + K.text((xr + x1) / 2, yb + 56, o.len[1], { a: 'middle' }));
    if (o.frame) { G.s = s; return G; }
    var n = o.n, p = o.p, n0 = o.n0 == null ? n[0] : o.n0, p0 = o.p0 == null ? p[1] : o.p0;
    s += K.g(S.eq, K.line(x0, Y(n0), xl, Y(n0), 'gd') + K.line(xr, Y(p0), x1, Y(p0), 'gd') +
      (L.n0 ? K.text(x0 - 8, Y(n0) + 5, L.n0, { a: 'end', c: 'tbl' }) : '') + (L.p0 ? K.text(x1 + 8, Y(p0) + 5, L.p0, { c: 'trd' }) : ''));
    if (o.shade) s += K.g(S.shade, poly([[x0, Y(n0)], [xl, Y(n0)], [xl, Y(n[1])]], 'f-bl') + poly([[xr, Y(p0)], [xr, Y(p[0])], [x1, Y(p0)]], 'f-rd'));
    s += K.g(S.line, K.line(x0, Y(n[0]), xl, Y(n[1]), 'bl') + K.line(xr, Y(p[0]), x1, Y(p[1]), 'rd'));
    t = K.el(xl, Y(n[1]), 5) + K.ho(xr, Y(p[0]), 5);
    if (L.nE) t += o.edgeIn ? K.text(xl + 10, Y(n[1]) + 5, L.nE, { c: 'tbl tb' }) : K.text(xl - 9, Y(n[1]) - 8, L.nE, { a: 'end', c: 'tbl tb' });
    if (L.pE) t += o.edgeIn ? K.text(xr - 10, Y(p[0]) + 5, L.pE, { a: 'end', c: 'trd tb' }) : K.text(xr + 9, Y(p[0]) - 8, L.pE, { c: 'trd tb' });
    s += K.g(S.edge, t);
    if (o.maj) s += K.g(S.maj, K.line(x0, Y(o.maj[0]), xl, Y(o.maj[0]), 'rd') + K.line(xr, Y(o.maj[1]), x1, Y(o.maj[1]), 'bl') +
      (L.pp ? K.text((x0 + xl) / 2, Y(o.maj[0]) - 8, L.pp, { a: 'middle', c: 'trd' }) : '') + (L.nn ? K.text((xr + x1) / 2, Y(o.maj[1]) - 8, L.nn, { a: 'middle', c: 'tbl' }) : ''));
    G.s = s; return G;
  }
  // the profile as a figure of its own.  o: everything prof takes, plus W, H, label and extra(G) -> more svg
  F.s2b_prof = function (o) {
    o = Object.assign({ x: 96, y: 100, w: 448, h: 190, n: [0.16, 0.8], p: [0.6, 0.08] }, o || {});
    var G = prof(o);
    return K.svg(o.W || 640, o.H || o.y + o.h + (o.len ? 66 : 30), G.s + (o.extra ? o.extra(G) : ''), { label: o.label || 'Minority carrier concentration against distance in a short pn diode' });
  };

  /* ================= Lesson 2.5: minority carrier injection ================= */

  // large text for a symbol that is being explained (the kit's size option is overridden by the stylesheet)
  function big(x, y, main, sub, px, cls) {
    return '<text x="' + r(x) + '" y="' + r(y) + '" text-anchor="middle" class="' + (cls || 'tb') + '" style="font-size:' + px + 'px">' + main + (sub ? '<tspan dy="' + r(px * 0.24) + '" style="font-size:' + r(px * 0.68) + 'px">' + sub + '</tspan>' : '') + '</text>';
  }

  // the four concentrations and their names
  F.s2b_names = function () {
    var G = prof({ x: 110, y: 100, w: 420, h: 196, frame: true, lab: { axN: '', axP: '' } }), s = G.s, Y = G.Y;
    var a = 0.72, b = 0.9, c = 0.3, d = 0.12, ml = (G.x0 + G.xl) / 2, mr = (G.xr + G.x1) / 2;
    s += K.text(G.xj, G.yt - 30, 'carriers per cm^3 (sketch, not to scale)', { a: 'middle', c: 'sm tm' });
    s += K.g(1, K.line(G.x0, Y(a), G.xl, Y(a), 'rd') + K.text(ml, Y(a) - 9, 'p_p = N_A', { a: 'middle', c: 'trd tb' }) + K.text(ml, Y(a) + 18, 'holes: majority', { a: 'middle', c: 'sm tm' }));
    s += K.g(2, K.line(G.x0, Y(c), G.xl, Y(c), 'bl') + K.text(ml, Y(c) - 9, 'n_{p0} = n_i^2 / N_A', { a: 'middle', c: 'tbl tb' }) + K.text(ml, Y(c) + 18, 'electrons: minority', { a: 'middle', c: 'sm tm' }));
    s += K.g(3, K.line(G.xr, Y(b), G.x1, Y(b), 'bl') + K.text(mr, Y(b) - 9, 'n_n = N_D', { a: 'middle', c: 'tbl tb' }) + K.text(mr, Y(b) + 18, 'electrons: majority', { a: 'middle', c: 'sm tm' }) +
      K.line(G.xr, Y(d), G.x1, Y(d), 'rd') + K.text(mr, Y(d) - 9, 'p_{n0} = n_i^2 / N_D', { a: 'middle', c: 'trd tb' }) + K.text(mr, Y(d) - 30, 'holes: minority', { a: 'middle', c: 'sm tm' }));
    // how to read a name
    var nx = 300, ny = G.yb + 96;
    s += K.g(4, K.line(60, G.yb + 40, 580, G.yb + 40, 'gd') + big(nx, ny, 'n', 'p0', 34) +
      K.note(nx - 60, ny - 22, 'the letter: which carrier\n(n electrons, p holes)', { a: 'end', to: [nx - 28, ny - 10], from: [nx - 56, ny - 14] }) +
      K.note(nx + 70, ny - 26, 'the subscript: which side it is on', { to: [nx + 14, ny - 2], from: [nx + 66, ny - 22] }) +
      K.note(nx + 70, ny + 12, '0: no voltage applied (equilibrium)', { to: [nx + 32, ny + 6], from: [nx + 66, ny + 8] }));
    return K.svg(640, G.yb + 122, s, { label: 'The four carrier concentrations of a pn diode and their names' });
  };

  // forward bias: carriers get over the lowered barrier and arrive as minority carriers
  F.s2b_inject = function () {
    return K.stack({ w: 640, h: 396, top: 96, bot: 74, regions: [{ type: 'p', N: 1e16, V: 0.42, name: 'p-type (+)' }, { type: 'n', N: 1e17, name: 'n-type (−)' }], show: { ei: false } }, function (B, G) {
      var q = G.J[0], xp = q.x - q.wl, xn = q.x + q.wr, yc = B.Y(G.regs[0]._ec), yv = B.Y(G.regs[1]._ev), ycn = B.Y(G.regs[1]._ec), yvp = B.Y(G.regs[0]._ev), s = '';
      var pile = [[8, 9], [8, 21], [21, 9], [21, 21], [36, 9], [54, 9], [78, 9], [110, 9]];
      var e2 = K.arrow(xn + 150, ycn - 36, xp, yc - 32, 'bl') + K.text(xn + 156, ycn - 31, 'electrons', { c: 'tbl' });
      pile.forEach(function (d) { e2 += K.el(xp - d[0], yc - d[1], 4); });
      e2 += K.text(xp - 52, yc - 34, "n'_p", { a: 'middle', c: 'tbl tb lg' });
      var h3 = K.arrow(xp - 150, yvp + 36, xn, yv + 32, 'rd') + K.text(xp - 156, yvp + 41, 'holes', { a: 'end', c: 'trd' });
      pile.forEach(function (d) { h3 += K.ho(xn + d[0], yv + d[1], 4); });
      h3 += K.text(xn + 52, yv + 46, "p'_n", { a: 'middle', c: 'trd tb lg' });
      s += K.g(2, e2) + K.g(3, h3);
      s += K.g(4, K.note(G.x0 + 2, 62, 'minority carriers here:\nthey pile up at the edge', { to: [xp - 84, yc - 16], from: [G.x0 + 150, 78] }) +
        K.note(G.x1 - 2, yv + 62, 'minority holes pile up at this edge', { a: 'end', to: [xn + 84, yv + 16], from: [G.x1 - 120, yv + 48] }));
      return s;
    });
  };

  // forward bias: straight lines from the edge value to the contact value
  F.s2b_line = function () {
    return F.s2b_prof({ gap: 124, n: [0.16, 0.84], p: [0.64, 0.08], shade: true, len: ['L_n', 'L_p'], s: { edge: 1, eq: 2, line: 3, shade: 4, len: 3 }, label: 'Minority carrier profiles of a short diode in forward bias', extra: function (G) {
      var Y = G.Y, s = '';
      s += K.g(1, K.note(34, Y(0.84) - 22, 'injection sets\nthe edge value\n(Rule 6)', { to: [G.xl - 44, Y(0.84) - 12], from: [136, Y(0.84) - 12] }));
      s += K.g(2, K.note(606, G.yt - 2, 'a contact holds the\nequilibrium value', { a: 'end', to: [G.x1, Y(0.08) - 6], from: [G.x1 + 20, G.yt + 24] }));
      s += K.g(3, K.note(G.xr + 112, Y(0.62), 'straight line', { to: [G.xr + 80, Y(0.39) - 2], from: [G.xr + 120, Y(0.62) + 6] }));
      s += K.g(4, K.darrow(G.xl + 14, Y(0.16), G.xl + 14, Y(0.84), 'th', 5) + K.text(G.xl + 21, Y(0.5) + 5, 'Δn_p') + K.darrow(G.xr - 14, Y(0.08), G.xr - 14, Y(0.64), 'th', 5) + K.text(G.xr - 21, Y(0.3) + 5, 'Δp_n', { a: 'end' }));
      s += K.g(3, K.text((G.x0 + G.xl) / 2, G.yt - 80, 'field ≈ 0', { a: 'middle', c: 'tgn' }) + K.text((G.xr + G.x1) / 2, G.yt - 80, 'field ≈ 0', { a: 'middle', c: 'tgn' }));
      return s;
    } });
  };

  // reverse bias: the edge value drops to about zero
  F.s2b_rev = function () {
    return F.s2b_prof({ gap: 124, y: 124, n: [0.52, 0.02], p: [0.02, 0.34], lab: { nE: '', pE: '', bp: 'p-type (−)', bn: 'n-type (+)' }, len: ['L_n', 'L_p'], s: { edge: 2, line: 3, len: 3 }, label: 'Minority carrier profiles of a short diode in reverse bias', extra: function (G) {
      var Y = G.Y, s = '', by = G.yt - 74;
      s += K.g(1, K.arrow(G.xl + 6, by + 8, G.xr - 6, by + 8, 'bl', 6) + K.arrow(G.xr - 6, by + 19, G.xl + 6, by + 19, 'rd', 6) +
        K.note(G.xj, by - 12, 'the field sweeps minority carriers across', { a: 'middle' }));
      s += K.g(2, K.text(G.xl + 10, G.yb - 30, "n''_p ≈ 0", { c: 'tbl tb' }) + K.text(G.xr - 10, G.yb - 8, "p''_n ≈ 0", { a: 'end', c: 'trd tb' }));
      s += K.g(3, K.note(8, Y(0.52) - 46, 'slopes the other way\nfrom forward bias', { to: [G.x0 + 66, Y(0.32) - 4], from: [60, Y(0.52) - 22] }));
      return s;
    } });
  };

  // quasi Fermi levels of the minority carriers in forward bias (slide 53, reader fig. 24)
  F.s2b_qfl = function () {
    return K.stack({ w: 640, h: 330, top: 50, bot: 30, regions: [{ type: 'p', N: 1e16, V: 0.4, name: 'p-type (+)' }, { type: 'n', N: 1e17, name: 'n-type (−)' }], show: { ei: false, carriers: false, barrier: false }, s: { ef: 1 } }, function (B, G) {
      var q = G.J[0], xp = q.x - q.wl, xn = q.x + q.wr, yfp = B.Y(G.regs[0]._ef), yfn = B.Y(G.regs[1]._ef), s = '';
      s += K.g(1, B.gap(G.x1 - 40, G.regs[0]._ef, G.regs[1]._ef, 'eV', { side: 'l' }) + K.line(xn, yfp, G.x1 - 30, yfp, 'gd'));
      s += K.g(2, K.line(G.x0, yfp, xp, yfn, 'bld') + K.el(xp, yfn, 4) + K.note(G.x0 + 14, yfn - 32, 'quasi E_{Fn}: more electrons\nhere than at equilibrium', { to: [G.x0 + 150, yfp + (yfn - yfp) * 150 / (xp - G.x0) - 4], from: [G.x0 + 120, yfn - 8] }));
      s += K.g(3, K.line(xn, yfp, G.x1, yfn, 'rdd') + K.ho(xn, yfp, 4) + K.note(xn + 16, yfp + 24, 'quasi E_{Fp}: more holes\nhere than at equilibrium', { to: [xn + 70, yfp + (yfn - yfp) * 70 / (G.x1 - xn) + 4], from: [xn + 76, yfp + 10] }));
      return s;
    });
  };

  /* Tutorial 2 Q9 diode (N_A = 10^15, N_D = 10^18) at bias V: carrier lines on a log-scale sketch, like the official answer.
     o: {V, title, W, notes:true, sub:true}.  Heights: log10(c)/19, so 10^19 fills the plot. */
  function q9(V, o) {
    o = o || {};
    var NA = 1e15, ND = 1e18, np0 = NI * NI / NA, pn0 = NI * NI / ND, f = Math.exp(V / VT), npE = np0 * f, pnE = pn0 * f;
    var flat = Math.abs(V) < 1e-6, rev = V < -0.15;
    var G = prof({ x: 156, y: o.y || 104, w: 400, h: 196, gap: 150, n: [lg(np0), lg(npE)], p: [lg(pnE), lg(pn0)], maj: [lg(NA), lg(ND)], shade: !flat && V > 0, len: ['L_n', 'L_p'],
      lab: { nE: '', pE: '', n0: 'n_{p0} = ' + sv(np0), p0: 'p_{n0} = ' + sv(pn0, 3), pp: 'p_p = 10^{15}', nn: 'n_n = 10^{18}', bp: V > 0 ? 'p (+)' : V < 0 ? 'p (−)' : 'p-type', bn: V > 0 ? 'n (−)' : V < 0 ? 'n (+)' : 'n-type' } });
    var Y = G.Y, t = G.s;
    if (!flat) {
      var a = rev ? (V <= -0.5 ? "n''_p ≈ 0" : "n''_p = " + sv(npE)) : "n'_p = " + sv(npE), b = rev ? (V <= -0.5 ? "p''_n ≈ 0" : "p''_n = " + sv(pnE)) : "p'_n = " + sv(pnE);
      if (V < 0 && !rev) { a = 'edge ' + sv(npE); b = 'edge ' + sv(pnE); }
      t += K.text(G.xl + 9, Math.min(Y(lg(npE)) + 5, G.yb - 10), a, { c: 'tbl tb' }) + K.text(G.xr - 9, Math.min(Y(lg(pnE)) + 5, G.yb - 28), b, { a: 'end', c: 'trd tb' });
    }
    if (o.title) t += K.text(G.xj, 16, o.title, { a: 'middle', c: 'tb' });
    if (o.sub !== false) t += K.text(670, 16, 'log scale sketch', { a: 'end', c: 'sm tm' });
    if (o.notes) {
      if (flat) t += K.note(G.xj, G.yb - 60, 'no bias:\nno excess,\nall lines flat', { a: 'middle' });
      else if (V > 0) t += K.note(G.xj, G.yb - 46, 'majority lines\nstay flat', { a: 'middle' });
      else if (rev) t += K.note(G.xj, G.yb - 120, 'minority carriers\nswept away:\nedge ≈ 0', { a: 'middle' });
      else t += K.note(G.xj, G.yb - 120, 'edges fall below\nequilibrium', { a: 'middle' });
    }
    return { s: t, G: G, np0: np0, pn0: pn0, npE: npE, pnE: pnE };
  }
  F.s2b_q9 = function (o) {
    o = o || {}; var V = o.V || 0, R = q9(V, { title: o.title, notes: true, y: 104 });
    return K.svg(680, R.G.yb + 66, R.s, { label: 'Carrier concentrations against distance for the Tutorial 2 Q9 diode at ' + V + ' V' });
  };

  // widget: bias slider, both minority profiles of the Q9 diode
  Wd.s2b_bias = function (host) {
    K.widget(host, {
      controls: [{ id: 'V', type: 'range', label: 'Bias $V$ (p side)', min: -1, max: 0.55, step: 0.05, value: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(2) + ' V'; } }],
      draw: function (st) {
        var V = Math.round(st.V * 100) / 100, R = q9(V, { notes: true, y: 104, title: V > 0 ? 'Forward bias' : V < 0 ? 'Reverse bias' : 'No bias' });
        return K.svg(680, R.G.yb + 66, R.s, { label: 'Minority carrier profiles at the chosen bias' });
      },
      readout: function (st) {
        var V = Math.round(st.V * 100) / 100, f = Math.exp(V / VT), np0 = NI * NI / 1e15, pn0 = NI * NI / 1e18;
        var head = '$e^{eV/kT} = ' + K.sci(f, 2) + '$. ';
        if (V === 0) return head + 'No bias: the edge values equal $n_{p0}$ and $p_{n0}$. **No excess**, no slope, no current.';
        var line = 'Edge values: $n_p = ' + K.sci(np0 * f, 2) + '$, $p_n = ' + K.sci(pn0 * f, 2) + '\\ \\text{cm}^{-3}$. ';
        if (V > 0) return head + line + 'Forward: the edges rise, so the lines **slope down** to the contacts.' + (np0 * f > 1e14 ? ' $n_p$ is getting close to $p_p$: low injection is starting to fail.' : '');
        if (V > -0.15) return head + line + 'Small reverse bias: the edges fall **below** equilibrium. Go further and they reach about 0.';
        return head + line + 'Reverse: the edges drop to **about 0**. The lines slope the other way, but the slope is tiny.';
      }
    });
  };

  // stored excess charge = e × triangle area (one side shown)
  F.s2b_charge = function () {
    var P = K.plot({ x: 120, y: 56, w: 380, h: 190, xr: [0, 1], yr: [0, 1], yl: 'p_n(x)', zero: false, xt: [[0, 'edge w_n'], [1, 'contact']] }), s = '';
    var top = 0.85, base = 0.14;
    P.add(K.line(P.X(0), P.Y(base), P.X(1), P.Y(base), 'gd') + K.text(P.X(1) + 8, P.Y(base) + 5, 'p_{n0}', { c: 'trd' }));
    P.add(K.g(2, K.path('M' + P.X(0) + ' ' + P.Y(base) + 'L' + P.X(0) + ' ' + P.Y(top) + 'L' + P.X(1) + ' ' + P.Y(base) + 'Z', 'f-rd')));
    P.add(K.g(1, K.line(P.X(0), P.Y(top), P.X(1), P.Y(base), 'rd') + K.ho(P.X(0), P.Y(top), 5) + K.text(P.X(0) + 10, P.Y(top) - 6, "p'_n", { c: 'trd tb' })));
    P.add(K.g(2, K.darrow(P.X(0) - 22, P.Y(base), P.X(0) - 22, P.Y(top), 'pu') + K.text(P.X(0) - 30, P.Y((top + base) / 2) + 5, 'Δp_n', { a: 'end', c: 'tpu' }) +
      K.darrow(P.X(0), P.Y(0) + 34, P.X(1), P.Y(0) + 34, 'pu') + K.text(P.X(0.5), P.Y(0) + 54, 'L_p', { a: 'middle', c: 'tpu' })));
    P.add(K.g(2, K.text(P.X(0.05), P.Y(0.36), 'excess holes:\na triangle', { c: 'nt' })));
    P.add(K.g(3, K.text(P.X(0.25), P.Y(0) + 84, 'area = ½ × Δp_n × L_p', { a: 'middle', c: 'tb' }) + K.text(P.X(0.8), P.Y(0) + 84, 'Q = e × area', { a: 'middle', c: 'tb' })));
    return K.svg(640, 340, P.out() + s, { label: 'Excess minority charge as the area of a triangle' });
  };

  /* ================= Lesson 2.6: the diode current ================= */

  // current from the slope of each minority line
  F.s2b_slope = function () {
    return F.s2b_prof({ y: 150, gap: 100, n: [0.12, 0.8], p: [0.62, 0.08], len: ['L_n', 'L_p'], s: { line: 1, edge: 1, eq: 1, len: 1 }, H: 406, label: 'Diffusion currents from the slopes of the minority carrier lines', extra: function (G) {
      var Y = G.Y, by = G.yt - 74, s = '';
      s += K.g(2, K.line(G.x0, Y(0.12), G.xl, Y(0.12), 'gd') + K.darrow(G.xl - 10, Y(0.12), G.xl - 10, Y(0.8), 'pu') + K.text(G.xl - 16, Y(0.46) + 5, 'Δn_p', { a: 'end', c: 'tpu' }) +
        K.note(G.x0 + 8, Y(0.9) + 2, 'slope = Δn_p / L_n', { to: [G.x0 + 92, Y(0.47) - 4], from: [G.x0 + 60, Y(0.9) + 8] }) +
        K.arrow(G.xl - 20, by - 12, G.x0 + 10, by - 12, 'bl', 6) + K.text((G.x0 + G.xl) / 2, by - 20, 'e^− diffuse to the contact', { a: 'middle', c: 'tbl sm' }));
      s += K.g(3, K.darrow(G.xr + 10, Y(0.08), G.xr + 10, Y(0.62), 'pu') + K.text(G.xr + 16, Y(0.35) + 5, 'Δp_n', { c: 'tpu' }) +
        K.note(G.x1 - 4, Y(0.9) + 2, 'slope = Δp_n / L_p', { a: 'end', to: [G.xr + 110, Y(0.36) - 4], from: [G.x1 - 60, Y(0.9) + 8] }) +
        K.arrow(G.xr + 20, by - 12, G.x1 - 10, by - 12, 'rd', 6) + K.text((G.xr + G.x1) / 2, by - 20, 'h^+ diffuse to the contact', { a: 'middle', c: 'trd sm' }));
      s += K.g(4, K.arrow(G.x0 + 40, 30, G.x1 - 40, 30, 'kk', 9) + K.text(G.xj, 20, 'both give current I from p to n', { a: 'middle', c: 'tb' }));
      return s;
    } });
  };

  // the I-V characteristic, labelled (a sketch: the reverse current is drawn far bigger than it is)
  F.s2b_iv = function () {
    var P = K.plot({ x: 80, y: 40, w: 480, h: 240, xr: [-1, 0.85], yr: [-0.12, 1], yl: 'I' });
    P.add(K.text(P.X(0.85) + 18, P.Y(0) + 5, 'V', { c: 'tb' }));
    function f(V) { return V >= 0 ? 0.002 * (Math.exp(V / 0.1158) - 1) : -0.045 * (1 - Math.exp(V / 0.04)); }
    P.add(K.g(1, '')); P.curve(f, 0, 0.74, 'kk');
    P.add(K.g(2, K.path('M' + P.X(-1) + ' ' + P.Y(-0.045) + 'L' + P.X(-0.15) + ' ' + P.Y(-0.045) + 'Q' + P.X(-0.03) + ' ' + P.Y(-0.045) + ' ' + P.X(0) + ' ' + P.Y(0), 'kk')));
    P.add(K.g(1, K.line(P.X(0.7), P.Y(0) - 4, P.X(0.7), P.Y(0) + 4, 'k') + K.text(P.X(0.7), P.Y(0) + 20, '≈ 0.7 V', { a: 'middle', c: 'sm' }) +
      K.note(P.X(0.04), P.Y(0.62), 'forward:\ngrows as e^{eV/kT}\n(Rule 6)', { to: [P.X(0.665), P.Y(0.42)], from: [P.X(0.4), P.Y(0.56)] })));
    P.add(K.g(2, K.text(P.X(-0.03), P.Y(-0.045) + 20, '−I_0', { a: 'end', c: 'tb' }) +
      K.note(P.X(-0.95), P.Y(0.26), 'reverse: flat at −I_0,\nthe saturation current', { to: [P.X(-0.6), P.Y(-0.04)], from: [P.X(-0.8), P.Y(0.2)] })));
    P.add(K.g(3, K.note(P.X(-0.95), P.Y(0.62), 'I_0 is set by the few\nminority carriers n_{p0}, p_{n0}', {})));
    return K.svg(640, 340, P.out(), { label: 'Current against voltage for a pn diode' });
  };

  // widget: V slider, a dot on the real I-V curve of the Q9 diode, and the matching profile
  Wd.s2b_iv = function (host) {
    var A = 1.6e-19 * (35 * NI * NI / 1e15 / 5e-3 + 12.5 * NI * NI / 1e18 / 8e-3);   // J_0 in A/cm^2
    function J(V) { return A * (Math.exp(V / VT) - 1); }
    K.widget(host, {
      controls: [{ id: 'V', type: 'range', label: 'Bias $V$', min: -0.4, max: 0.55, step: 0.05, value: 0.3, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(2) + ' V'; } }],
      draw: function (st) {
        var V = Math.round(st.V * 100) / 100, top = J(0.55);
        var P = K.plot({ x: 90, y: 46, w: 500, h: 160, xr: [-0.4, 0.6], yr: [-0.08 * top, top], xl: 'V (volts)', yl: 'J (A/cm^2)', xt: [[-0.4, '−0.4'], [0.2, '0.2'], [0.4, '0.4']] });
        P.curve(J, -0.4, 0.55, 'kk'); P.dot(V, J(V), 'pt');
        P.add(K.text(P.X(V) + (V > 0.2 ? -12 : 10), P.Y(J(V)) - 12, 'J = ' + sv(J(V)) + ' A/cm^2', { a: V > 0.2 ? 'end' : 'start', c: 'tb sm' }));
        var R = q9(V, { notes: false, sub: false, y: 110 });
        return K.svg(680, 270, P.out(), { label: 'Current density against voltage with the chosen point' }) + K.svg(680, R.G.yb + 62, R.s, { label: 'Matching minority carrier profiles' });
      },
      readout: function (st) {
        var V = Math.round(st.V * 100) / 100, f = Math.exp(V / VT), np0 = NI * NI / 1e15, pn0 = NI * NI / 1e18;
        var Jn = 1.6e-19 * 35 * np0 * (f - 1) / 5e-3, Jp = 1.6e-19 * 12.5 * pn0 * (f - 1) / 8e-3;
        if (V === 0) return 'No bias: no slope, **no current**.';
        return '$J_n = ' + K.sci(Jn, 2) + '$, $J_p = ' + K.sci(Jp, 2) + '\\ \\text{A/cm}^2$. ' + (V > 0 ? 'Electrons carry about **' + Math.round(Jn / Jp) + ' times** more current.' : 'Reverse: $J$ is stuck at about $-J_0 = ' + K.sci(-A, 2) + '\\ \\text{A/cm}^2$.');
      }
    });
  };

  // unequal doping: the lightly doped side gets the big injection, so its minority current wins
  F.s2b_unequal = function () {
    return F.s2b_prof({ y: 110, gap: 80, n: [0.03, 0.86], p: [0.12, 0.02], len: ['L_n', 'L_p'], H: 420, label: 'Minority carrier lines when the two sides have unequal doping',
      lab: { bp: 'p: N_A = 10^{15}', bn: 'n: N_D = 10^{18}', nE: "n'_p = 4.7×10^{13}", pE: "p'_n = 4.7×10^{10}", n0: '', p0: '' }, s: { line: 2, edge: 2, eq: 2 }, extra: function (G) {
        var Y = G.Y, s = '';
        s += K.g(1, K.note(G.xj, G.yb + 82, 'c_0 = n_i^2 / N is bigger on the lightly doped side,\nso that side gets the bigger injection (Rule 6)', { a: 'middle' }));
        s += K.g(3, K.note(G.x0 + 10, Y(0.62), 'steep:\nbig J_n', { to: [G.x0 + 100, Y(0.47)], from: [G.x0 + 50, Y(0.55)] }) +
          K.note(G.x1 - 4, Y(0.48), 'almost flat:\ntiny J_p', { a: 'end', to: [G.x1 - 46, Y(0.045) - 3], from: [G.x1 - 36, Y(0.41)] }));
        return s;
      } });
  };

  // shorter region: same edge value, steeper line, more current
  F.s2b_length = function () {
    var P = K.plot({ x: 110, y: 50, w: 400, h: 200, yr: [0, 1], xr: [0, 1], yl: 'p_n(x)', zero: false, xt: [[0, 'edge'], [0.5, 'L_p / 2'], [1, 'L_p']] });
    var top = 0.85, base = 0.06;
    P.add(K.line(P.X(0), P.Y(base), P.X(1), P.Y(base), 'gd') + K.text(P.X(1) + 8, P.Y(base) + 5, 'p_{n0}', { c: 'trd' }));
    P.add(K.g(1, K.line(P.X(0), P.Y(top), P.X(1), P.Y(base), 'rd') + K.ho(P.X(0), P.Y(top), 5) + K.text(P.X(0) + 10, P.Y(top) - 8, "p'_n", { c: 'trd tb' }) + K.rect(P.X(1) - 3, P.Y(0) - 40, 6, 40, 'f-metal') + K.note(P.X(0.8), P.Y(0.5), 'contact', { to: [P.X(1) - 5, P.Y(0) - 32], from: [P.X(0.86), P.Y(0.45)] })));
    P.add(K.g(2, K.line(P.X(0), P.Y(top), P.X(0.5), P.Y(base), 'rdd') + K.rect(P.X(0.5) - 3, P.Y(0) - 40, 6, 40, 'f-metal') +
      K.note(P.X(0.3), P.Y(0.97), 'contact moved in: same height, half the run', { to: [P.X(0.36), P.Y(0.33)], from: [P.X(0.34), P.Y(0.92)] })));
    P.add(K.g(3, K.text(P.X(0.5), P.Y(0) + 56, 'slope × 2  so  J_p × 2', { a: 'middle', c: 'tb' })));
    return K.svg(640, 330, P.out(), { label: 'Halving the n region doubles the hole slope' });
  };

  /* ================= Lesson 2.7: inside the depletion region ================= */

  // a pn bar with fixed ions in the depletion region (p left).  returns svg
  function ionBar(xL, xR, xj, wp, wn, y, h, o) {
    o = o || {}; var s = '', k, c;
    s += K.rect(xL, y, xj - xL, h, 'f-p') + K.rect(xj, y, xR - xj, h, 'f-n') + K.rect(xj - wp, y, wp + wn, h, 'f-dep') + K.rect(xL, y, xR - xL, h, 'th');
    var rows = h >= 40 ? [y + h / 2 - 9, y + h / 2 + 9] : [y + h / 2];
    c = Math.max(1, Math.floor(wp / 17)); for (k = 0; k < c; k++) rows.forEach(function (yy) { s += K.ion(xj - wp + (k + 0.5) * wp / c, yy, '-'); });
    c = Math.max(1, Math.floor(wn / 17)); for (k = 0; k < c; k++) rows.forEach(function (yy) { s += K.ion(xj + (k + 0.5) * wn / c, yy, '+'); });
    if (o.carriers !== false) {
      var nh = Math.max(1, Math.floor((xj - wp - xL - 16) / 26)), ne = Math.max(1, Math.floor((xR - xj - wn - 16) / 26));
      for (k = 0; k < nh; k++) s += K.ho(xL + 14 + k * 26 + (k % 2) * 6, y + h / 2 + ((k % 2) ? 8 : -8));
      for (k = 0; k < ne; k++) s += K.el(xj + wn + 14 + k * 26 + (k % 2) * 6, y + h / 2 + ((k % 2) ? 8 : -8));
    }
    if (o.names !== false) s += K.text((xL + xj - wp) / 2, y - 6, o.pName || 'p', { a: 'middle', c: 'tb' }) + K.text((xR + xj + wn) / 2, y - 6, o.nName || 'n', { a: 'middle', c: 'tb' });
    return s;
  }

  /* depl: aligned stack through a pn junction (p left): device bar, rho(x), field, V(x), band diagram.
     o: {NA, ND, V, W:640, s:{bar,rho,field,pot,band}, notes:true, fixedW: px of total depletion width (else from V0 - V)}
     Returns {s, H, xj, wp, wn} */
  function depl(o) {
    o = o || {};
    var NA = o.NA || 1e17, ND = o.ND || 1e16, V = o.V || 0, S = Object.assign({ bar: 0, rho: 0, field: 0, pot: 0, band: 0 }, o.s || {});
    var phiP = VT * Math.log(NA / NI), phiN = VT * Math.log(ND / NI), V0 = phiP + phiN, dV = Math.max(V0 - V, 0.05);
    var xL = 84, xR = (o.W || 640) - 50, Wpx = o.fixedW || K.clamp(190 * Math.sqrt(dV / 0.85), 40, 380);
    var wp = Math.max(9, Wpx * ND / (NA + ND)), wn = Math.max(9, Wpx * NA / (NA + ND));
    var xj = K.clamp(o.xj || 330, xL + wp + 40, xR - wn - 40), xa = xj - wp, xb = xj + wn, s = '', y = 30, t;
    // normalised potential shape: 0 on the p side, 1 on the n side, quadratic each side, matching at x = 0
    var fp = wp / (wp + wn);
    function f(x) { if (x <= xa) return 0; if (x >= xb) return 1; return x < xj ? fp * Math.pow((x - xa) / wp, 2) : 1 - (1 - fp) * Math.pow((xb - x) / wn, 2); }
    function fn(fun, a, b, cls) { var d = '', x; for (x = a; x < b; x += 2) d += (d ? 'L' : 'M') + r(x) + ' ' + r(fun(x)); return K.path(d + 'L' + r(b) + ' ' + r(fun(b)), cls); }
    function lab(yy, txt) { return K.text(12, yy, txt, { c: 'tb' }); }
    function place(list, x, an) {   // labels [y, text, class] pushed at least 16 px apart
      list.sort(function (p, q) { return p[0] - q[0]; });
      var ys = list.map(function (l) { return l[0] + 5; }), k;
      for (k = 1; k < ys.length; k++) if (ys[k] - ys[k - 1] < 16) ys[k] = ys[k - 1] + 16;
      return list.map(function (l, i) { return K.text(x, ys[i], l[1], { a: an, c: l[2] }); }).join('');
    }
    var guides = '';
    // 1. bar
    s += K.g(S.bar, ionBar(xL, xR, xj, wp, wn, y + 4, 34, { pName: 'p (N_A)', nName: 'n (N_D)' }));
    y += 60;
    // 2. charge density
    var ry = y + 64, big = Math.max(NA, ND), hA = 52 * K.clamp(NA / big, 0.14, 1), hD = 52 * K.clamp(ND / big, 0.14, 1);
    t = lab(y + 8, 'ρ(x)') + K.arrow(xL, ry, xR + 12, ry, 'k') + K.text(xR + 14, ry + 18, 'x', { c: 'tm' }) +
      K.rect(xa, ry, wp, hA, 'f-p') + K.path('M' + r(xa) + ' ' + ry + 'L' + r(xa) + ' ' + r(ry + hA) + 'L' + r(xj) + ' ' + r(ry + hA) + 'L' + r(xj) + ' ' + r(ry - hD) + 'L' + r(xb) + ' ' + r(ry - hD) + 'L' + r(xb) + ' ' + ry, 'kk') +
      K.rect(xj, ry - hD, wn, hD, 'f-n') +
      K.text(xb + 8, Math.min(ry - hD + 5, ry - 8), '+eN_D', { c: 'tb' }) + K.text(xa - 8, ry + hA + 5, '−eN_A', { a: 'end', c: 'tb' });
    if (o.notes !== false) t += K.note(xL + 4, ry + 26, 'areas equal:\nN_A w_p = N_D w_n', {}) + K.note(xL + 4, ry - 30, 'ρ = 0 in the\nneutral regions', {});
    s += K.g(S.rho, t); y = ry + 70;
    // 3. field
    var fy = y + 14, Fh = 74;
    function E(x) { return x <= xa || x >= xb ? fy : x < xj ? fy + Fh * (x - xa) / wp : fy + Fh * (xb - x) / wn; }
    t = lab(y + 8, 'ℰ(x)') + K.arrow(xL, fy, xR + 12, fy, 'k') + fn(E, xL, xR, 'gn kk') + (xa - xL > xR - xb ? K.text(xa - 8, fy + Fh + 4, 'ℰ_{max} = −eN_D w_n / ε', { a: 'end', c: 'tgn' }) : K.text(xb + 8, fy + Fh + 4, 'ℰ_{max} = −eN_D w_n / ε', { c: 'tgn' }));
    if (o.notes !== false) t += K.note(xL + 4, fy + 24, 'ℰ = 0 outside.\nInside: slope = ρ / ε', {});
    s += K.g(S.field, t); y = fy + Fh + 34;
    // 4. potential
    var Vh = K.clamp(dV * 50, 32, 150), vy = y + 16 + Vh;
    t = lab(y + 8, 'V(x)') + K.arrow(xL, vy, xR + 12, vy, 'k') + fn(function (x) { return vy - Vh * f(x); }, xL, xR, 'kk') +
      K.line(xb, vy - Vh, xR, vy - Vh, 'kk') + K.darrow(xR - 14, vy, xR - 14, vy - Vh, 'pu') + K.text(xR - 20, vy - Vh / 2 + 5, V ? 'V_0 − V' : 'V_0', { a: 'end', c: 'tpu' });
    if (o.notes !== false) t += K.note(xL + 4, vy - Vh - 2, 'quadratic', { to: [xj - 4, vy - Vh * f(xj - 4) - 4], from: [xL + 74, vy - Vh - 6] });
    s += K.g(S.pot, t); y = vy + 24;
    // 5. bands: E_C = shape of -eV(x)
    var ppe = 50, ecP = y + 28, drop = ppe * dV, gap = ppe * 1.12, efP = ecP + ppe * (0.56 + phiP), efN = efP - ppe * V;
    function ec(x) { return ecP + drop * f(x); }
    var bh = drop + gap + 44;
    t = lab(y + 8, 'E(x)') + fn(ec, xL, xR, 'k') + fn(function (x) { return ec(x) + gap; }, xL, xR, 'k') +
      K.line(xL, efP, Math.abs(V) > 0.01 ? xb : xR, efP, 'ef') + (Math.abs(V) > 0.01 ? K.line(xa, efN, xR, efN, 'ef') : '') +
      place([[ecP, 'E_C', ''], [ecP + gap, 'E_V', '']].concat(Math.abs(V) > 0.01 ? [[efP, 'E_{Fp}', 'tb']] : []), xL - 6, 'end') +
      place([[ec(xR), 'E_C', ''], [ec(xR) + gap, 'E_V', ''], [Math.abs(V) > 0.01 ? efN : efP, Math.abs(V) > 0.01 ? 'E_{Fn}' : 'E_F', 'tb']], xR + 6, 'start');
    if (o.notes !== false) t += K.note(xL + 4, ecP + 24, 'same shape as V(x), upside down', {});
    s += K.g(S.band, t); y += bh;
    // guides through every panel and the depletion shading
    guides = K.rect(xa, 70, wp + wn, y - 70, 'f-dep') + K.line(xa, 70, xa, y, 'gd') + K.line(xj, 70, xj, y, 'gd') + K.line(xb, 70, xb, y, 'gd') +
      K.text(xa - 2, 82, '−w_p', { a: 'end', c: 'sm' }) + K.text(wp < 26 ? xj + 3 : wn < 26 ? xj - 3 : xj, 82, '0', { a: wp < 26 ? 'start' : wn < 26 ? 'end' : 'middle', c: 'sm' }) + K.text(xb + 2, 82, 'w_n', { c: 'sm' });
    return { s: K.g(S.rho, guides) + s, H: y + 6, xj: xj, wp: wp, wn: wn, V0: V0 };
  }
  F.s2b_depl = function (o) {
    o = Object.assign({ NA: 1e17, ND: 1e16, V: 0 }, o || {});
    var R = depl(o);
    return K.svg(o.W || 640, R.H, R.s, { label: 'Charge, electric field, potential and band diagram through a pn junction, aligned' });
  };
  F.s2b_stack = function () { return F.s2b_depl({ NA: 1e17, ND: 1e16, s: { bar: 1, rho: 2, field: 3, pot: 4, band: 5 } }); };

  // widget: two dopings and a bias redraw the aligned stack
  Wd.s2b_depl = function (host) {
    var opts = [[15, '10^{15}'], [16, '10^{16}'], [17, '10^{17}'], [18, '10^{18}'], [19, '10^{19}']].map(function (o) { return [o[0], '$' + o[1] + '$']; });
    K.widget(host, {
      controls: [{ id: 'a', type: 'choice', label: '$N_A$ (p side)', options: opts, value: 17 }, { id: 'd', type: 'choice', label: '$N_D$ (n side)', options: opts, value: 16 },
        { id: 'V', type: 'range', label: 'Bias $V$', min: -2, max: 0.6, step: 0.1, value: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' V'; } }],
      draw: function (st) {
        var NA = Math.pow(10, st.a), ND = Math.pow(10, st.d), V0 = VT * Math.log(NA * ND / NI / NI), V = Math.min(st.V, V0 - 0.1);
        var R = depl({ NA: NA, ND: ND, V: V, notes: false });
        return K.svg(640, R.H, R.s, { label: 'Depletion region stack for the chosen doping and bias' });
      },
      readout: function (st) {
        var NA = Math.pow(10, st.a), ND = Math.pow(10, st.d), V0 = VT * Math.log(NA * ND / NI / NI), V = Math.min(st.V, V0 - 0.1);
        var k = 2 * EPS * (V0 - V) / QE, wp = Math.sqrt(k * ND / (NA * (NA + ND))), wn = Math.sqrt(k * NA / (ND * (NA + ND))), Em = QE * ND * wn / EPS;
        return '$V_0 = ' + V0.toFixed(2) + '\\ \\text{V}$. $w_p = ' + K.sci(wp * 1e4, 2) + '\\ \\mu\\text{m}$, $w_n = ' + K.sci(wn * 1e4, 2) + '\\ \\mu\\text{m}$. $|\\mathcal{E}_{max}| = ' + K.sci(Em, 2) + '\\ \\text{V/cm}$.' +
          (st.V > V0 - 0.1 ? ' (Bias held below $V_0$.)' : '') + (NA !== ND ? ' The depletion region sits mostly in the **' + (NA > ND ? 'n' : 'p') + '** side, the lighter one.' : '');
      }
    });
  };

  // depletion approximation: the real carrier densities fall fast, so call them zero
  F.s2b_approx = function () {
    var xL = 84, xR = 590, xj = 330, wp = 60, wn = 90, s = '';
    s += K.g(1, ionBar(xL, xR, xj, wp, wn, 34, 40, { pName: 'p-type', nName: 'n-type' }) + K.note(xj, 100, 'fixed ions left behind: depletion region', { a: 'middle' }));
    var P = K.plot({ x: xL, y: 150, w: xR - xL, h: 160, xr: [xL, xR], yr: [0, 1], zero: false, yl: 'carriers (log scale sketch)' });
    function sig(x, c, k) { return 1 / (1 + Math.exp(-(x - c) / k)); }
    var p = function (x) { return 0.08 + 0.8 * (1 - sig(x, xj - 10, 9)); }, n = function (x) { return 0.08 + 0.72 * sig(x, xj + 18, 11); };
    P.add(K.rect(xj - wp, 150, wp + wn, 160, 'f-dep'));
    P.add(K.g(2, '')); P.curve(p, xL, xR, 'rd', 160); P.curve(n, xL, xR, 'bl', 160);
    P.add(K.g(2, K.text(xL + 40, P.Y(0.88) - 8, 'holes p', { c: 'trd' }) + K.text(xR - 40, P.Y(0.8) - 8, 'electrons n', { a: 'end', c: 'tbl' }) +
      K.note(xj - 40, P.Y(0.62), 'they fall off\nexponentially', { a: 'end', to: [xj - 15, P.Y(0.57)], from: [xj - 38, P.Y(0.6)] })));
    P.add(K.g(3, K.line(xj - wp, P.Y(0.02), xj + wn, P.Y(0.02), 'og') + K.note(xj, P.Y(0) + 30, 'depletion approximation: n = p = 0 here', { a: 'middle' })));
    return K.svg(640, 360, P.out() + s, { label: 'Free carriers falling to almost zero across the depletion region' });
  };

  // bias changes the width: zero, forward, reverse
  F.s2b_widths = function () {
    var xL = 150, xR = 560, xj = 330, s = '';
    [['no bias', 70, 44, 0], ['forward', 40, 26, 2], ['reverse', 120, 74, 3]].forEach(function (b, k) {
      var y = 26 + k * 78;
      s += K.g(b[3], K.text(xL - 12, y + 26, b[0], { a: 'end', c: 'tb' }) + ionBar(xL, xR, xj, b[1] * 0.4, b[2] * 1.6 * 0.6 + b[1] * 0.2, y, 40, { carriers: false, names: k === 0 }) +
        K.text(xR + 8, y + 26, k === 0 ? 'W_0' : k === 1 ? 'W < W_0' : 'W > W_0', { c: 'tb' }));
    });
    s += K.g(2, K.note(xj, 26 + 78 + 58, 'barrier smaller: fewer ions needed', { a: 'middle' }));
    s += K.g(3, K.note(xj, 26 + 156 + 58, 'barrier bigger: more ions uncovered', { a: 'middle' }));
    return K.svg(640, 270, s, { label: 'Depletion width at zero, forward and reverse bias' });
  };

  /* ================= Lesson 2.8: small-signal model and uses ================= */

  // schematic parts (horizontal): resistor zigzag and capacitor
  function res(x1, x2, y) {
    var n = 6, d = 'M' + r(x1) + ' ' + r(y), k, w = (x2 - x1 - 16) / n;
    d += 'L' + r(x1 + 8) + ' ' + r(y);
    for (k = 0; k < n; k++) d += 'L' + r(x1 + 8 + (k + 0.5) * w) + ' ' + r(y + (k % 2 ? 8 : -8));
    return K.path(d + 'L' + r(x2 - 8) + ' ' + r(y) + 'L' + r(x2) + ' ' + r(y), 'kk');
  }
  function cap(x1, x2, y) { var m = (x1 + x2) / 2; return K.line(x1, y, m - 5, y, 'kk') + K.line(m + 5, y, x2, y, 'kk') + K.line(m - 5, y - 16, m - 5, y + 16, 'kk') + K.line(m + 5, y - 16, m + 5, y + 16, 'kk'); }

  // the tangent at the bias point
  F.s2b_tangent = function () {
    var P = K.plot({ x: 90, y: 40, w: 440, h: 240, xr: [0, 1], yr: [0, 1], zero: false, yl: 'i_D' });
    P.add(K.text(P.X(1) + 18, P.Y(0) + 5, 'v_D', { c: 'tb' }));
    function f(v) { return 0.004 * (Math.exp(v / 0.155) - 1); }
    var V = 0.72, I = f(V), g = f(V) / 0.155 + 0.004 / 0.155 * 0;
    P.curve(f, 0, 0.86, 'kk');
    P.add(K.g(1, K.line(P.X(0), P.Y(I), P.X(V), P.Y(I), 'gd') + K.line(P.X(V), P.Y(0), P.X(V), P.Y(I), 'gd') + K.circ(P.X(V), P.Y(I), 5, 'pt') +
      K.text(P.X(0) - 8, P.Y(I) + 5, 'I_D', { a: 'end', c: 'tb' }) + K.text(P.X(V) - 26, P.Y(0) + 20, 'V_D', { a: 'end', c: 'tb' }) +
      K.note(P.X(0.32), P.Y(0.62), 'DC bias point', { to: [P.X(V) - 6, P.Y(I) - 3], from: [P.X(0.5), P.Y(0.6)] })));
    var wv = '', wi = '', k;
    for (k = 0; k <= 40; k++) { var t = k / 40, dv = 0.035 * Math.sin(t * 4 * Math.PI); wv += (k ? 'L' : 'M') + r(P.X(V + dv)) + ' ' + r(P.Y(0) + 6 + t * 44); wi += (k ? 'L' : 'M') + r(P.X(0.78 + t * 0.2)) + ' ' + r(P.Y(I + g * dv)); }
    P.add(K.g(2, K.path(wv, 'th') + K.path(wi, 'th') + K.text(P.X(V) + 34, P.Y(0) + 44, 'small v_d', { c: 'tb' }) + K.text(P.X(0.98) + 6, P.Y(I) - 26, 'small i_d', { c: 'tb', a: 'end' })));
    P.add(K.g(3, K.line(P.X(V - 0.14), P.Y(I - g * 0.14), P.X(V + 0.1), P.Y(I + g * 0.1), 'pu') +
      K.note(P.X(0.1), P.Y(0.9), 'tangent: over a small range\nthe curve is a straight line,\nso it acts as a resistor r_d', { to: [P.X(V + 0.06), P.Y(I + g * 0.06)], from: [P.X(0.5), P.Y(0.86)] })));
    return K.svg(640, 360, P.out(), { label: 'Diode I-V curve with the tangent at the bias point' });
  };

  // widget: move the bias point, watch the tangent and r_d
  Wd.s2b_rd = function (host) {
    var I0 = 1e-14;
    function I(v) { return I0 * (Math.exp(v / VT) - 1); }
    K.widget(host, {
      controls: [{ id: 'V', type: 'range', label: 'Bias $V_D$', min: 0.58, max: 0.7, step: 0.01, value: 0.64, fmt: function (v) { return v.toFixed(2) + ' V'; } }],
      draw: function (st) {
        var top = I(0.72) * 1e3, P = K.plot({ x: 90, y: 40, w: 460, h: 220, xr: [0.5, 0.74], yr: [0, top], zero: false, yl: 'I (mA)', xt: [[0.55, '0.55'], [0.6, '0.60'], [0.65, '0.65'], [0.7, '0.70']] });
        P.add(K.text(P.X(0.74) + 18, P.Y(0) + 5, 'V', { c: 'tb' }));
        P.curve(function (v) { return I(v) * 1e3; }, 0.5, 0.72, 'kk');
        var V = st.V, Id = I(V) * 1e3, g = Id / VT, a = Math.max(0.5, V - 0.06), b = Math.min(0.74, V + 0.05);
        P.add(K.line(P.X(a), P.Y(Math.max(0, Id + g * (a - V))), P.X(b), P.Y(Math.min(top, Id + g * (b - V))), 'pu'));
        P.dot(V, Id, 'pt');
        return K.svg(640, 320, P.out(), { label: 'Tangent at the chosen bias point' });
      },
      readout: function (st) {
        var Id = I(st.V);
        return '$I_D = ' + K.sci(Id * 1e3, 2) + '\\ \\text{mA}$. $r_d = \\dfrac{kT}{eI_D} = ' + K.sci(VT / Id, 2) + '\\ \\Omega$. Steeper tangent, **smaller** $r_d$.';
      }
    });
  };

  // depletion capacitance: a parallel plate whose gap is the depletion width
  F.s2b_cdep = function () {
    var a = function (W, ttl, k) {
      var xL = 30, xR = 300, xj = 165, wp = W * 0.45, wn = W * 0.55, s = '';
      s += K.text((xL + xR) / 2, 20, ttl, { a: 'middle', c: 'tb' }) + ionBar(xL, xR, xj, wp, wn, 54, 40, { carriers: false });
      s += K.darrow(xj - wp, 112, xj + wn, 112, 'pu') + K.text(xj, 132, 'W', { a: 'middle', c: 'tpu' });
      s += K.text(xj, 160, k ? 'wider gap: smaller C' : 'narrow gap: bigger C', { a: 'middle', c: 'nt' });
      return K.svg(330, 172, s, { label: ttl });
    };
    return K.pair(a(70, 'small reverse bias |V_1|', 0), a(150, 'bigger reverse bias |V_2| > |V_1|', 1));
  };

  // diffusion capacitance: the stored minority charge grows with V
  F.s2b_cdiff = function () {
    return F.s2b_prof({ gap: 70, n: [0.06, 0.52], p: [0.4, 0.04], shade: true, len: ['L_n', 'L_p'], lab: { nE: '', pE: '', n0: '', p0: '' }, s: { shade: 1, line: 1, edge: 1 }, label: 'Excess minority charge growing as the forward bias rises', extra: function (G) {
      var Y = G.Y, s = '';
      s += K.g(1, K.text(G.x0 + 100, Y(0.12) + 2, 'Q_n', { a: 'middle', c: 'tbl tb' }) + K.text(G.xr + 60, Y(0.1) + 2, 'Q_p', { a: 'middle', c: 'trd tb' }));
      s += K.g(1, K.text(G.xl - 10, Y(0.22), 'at V', { a: 'end', c: 'tbl tb' }) + K.text(G.xr + 10, Y(0.2), 'at V', { c: 'trd tb' }));
      s += K.g(2, K.line(G.x0, Y(0.06), G.xl, Y(0.86), 'bld') + K.line(G.xr, Y(0.7), G.x1, Y(0.04), 'rdd') +
        K.text(G.xl - 10, Y(0.86) - 6, 'V + dV', { a: 'end', c: 'tbl tb' }) + K.text(G.xr + 10, Y(0.7) - 6, 'V + dV', { c: 'trd tb' }));
      s += K.g(3, K.text(G.x0 + 118, Y(0.45) + 5, 'dQ_n', { a: 'middle', c: 'tpu tb' }) + K.text(G.x1 - 100, Y(0.31) + 5, 'dQ_p', { a: 'middle', c: 'tpu tb' }));
      return s;
    } });
  };

  // the small-signal equivalent circuit
  F.s2b_circuit = function () {
    var y = 140, xA = 40, xb1 = 250, xb2 = 480, xK = 600, s = '';
    s += K.circ(xA, y, 5, 'f-w') + K.text(xA, y + 26, 'p side', { a: 'middle', c: 'sm' }) + K.circ(xK, y, 5, 'f-w') + K.text(xK, y + 26, 'n side', { a: 'middle', c: 'sm' });
    s += K.g(1, K.line(xA + 5, y, 90, y, 'kk') + res(90, 180, y) + K.line(180, y, xb1, y, 'kk') + K.text(135, y - 18, 'R_s', { a: 'middle', c: 'tb' }) +
      K.note(135, y + 44, 'contacts and\nneutral regions', { a: 'middle' }));
    s += K.g(2, K.line(xb1, 60, xb1, 220, 'kk') + K.line(xb2, 60, xb2, 220, 'kk') + K.line(xb2, y, xK - 5, y, 'kk') + K.circ(xb1, y, 3.5, 'k') + K.circ(xb2, y, 3.5, 'k') +
      K.line(xb1, 60, 320, 60, 'kk') + res(320, 410, 60) + K.line(410, 60, xb2, 60, 'kk') + K.text(365, 40, 'r_d = 1/g_d', { a: 'middle', c: 'tb' }));
    s += K.g(3, K.line(xb1, y, 345, y, 'kk') + cap(345, 385, y) + K.line(385, y, xb2, y, 'kk') + K.text(365, y - 24, 'C_{diff}', { a: 'middle', c: 'tb' }));
    s += K.g(4, K.line(xb1, 220, 345, 220, 'kk') + cap(345, 385, 220) + K.line(385, 220, xb2, 220, 'kk') + K.text(365, 252, 'C_{depl}', { a: 'middle', c: 'tb' }));
    s += K.g(3, K.note(xb2 + 12, 82, 'most important\nin forward bias', {}));
    s += K.g(4, K.note(xb2 + 12, 206, 'most important\nin reverse bias', {}));
    return K.svg(640, 270, s, { label: 'Small-signal equivalent circuit of a pn diode' });
  };

  // LED: forward bias, injected electrons recombine with holes and give out light
  F.s2b_led = function () {
    return K.stack({ w: 640, h: 340, top: 50, regions: [{ type: 'p', N: 1e17, V: 0.6, name: 'p (+)', dots: 2 }, { type: 'n', N: 1e17, name: 'n (−)' }], show: { ei: false }, barrier: [''] }, function (B, G) {
      var q = G.J[0], x = q.x - q.wl - 28, yc = B.Y(G.regs[0]._ec), yv = B.Y(G.regs[0]._ev), s = '', d = '', k;
      s += K.g(1, K.arrow(q.x + q.wr + 40, B.Y(G.regs[1]._ec) - 26, x + 16, yc - 20, 'bl') + K.text(q.x + q.wr + 46, B.Y(G.regs[1]._ec) - 32, 'electrons injected', { c: 'tbl' }));
      s += K.g(2, K.el(x, yc - 8) + K.ho(x, yv + 8) + K.arrow(x, yc - 2, x, yv + 1, 'bl') + K.note(x - 14, (yc + yv) / 2 + 5, 'recombines\nwith a hole', { a: 'end' }));
      for (k = 0; k <= 60; k++) d += (k ? 'L' : 'M') + r(x + 12 + k * 1.6) + ' ' + r((yc + yv) / 2 + 6 * Math.sin(k / 3));
      s += K.g(3, K.path(d, 'pu') + K.arrow(x + 106, (yc + yv) / 2, x + 118, (yc + yv) / 2, 'pu') + K.text(x + 70, (yc + yv) / 2 + 28, 'light, hν ≈ E_G', { a: 'middle', c: 'tpu' }));
      return s;
    });
  };

  // solar cell: light makes pairs in the depletion region, the field separates them
  F.s2b_solar = function () {
    return K.stack({ w: 640, h: 340, top: 50, regions: [{ type: 'p', N: 1e15, name: 'p', dots: 3 }, { type: 'n', N: 1e15, name: 'n', dots: 3 }], show: { ei: false, barrier: false } }, function (B, G) {
      var q = G.J[0], x = q.x - 20, ec = G.ec(x), ev = G.ev(x), s = '', d = '', k;
      for (k = 0; k <= 50; k++) d += (k ? 'L' : 'M') + r(x - 150 + k * 2.6) + ' ' + r(52 + k * 0.9 + 6 * Math.sin(k / 2.5));
      s += K.g(1, K.path(d, 'pu') + K.arrow(x - 22, 96, x - 10, 98, 'pu') + K.text(x - 150, 46, 'light hν > E_G', { c: 'tpu' }));
      s += K.g(2, K.el(x, B.Y(ec) - 8) + K.ho(x, B.Y(ev) + 8) + K.arrow(x, B.Y(ev) - 2, x, B.Y(ec) + 2, 'bl') + K.note(x - 12, (B.Y(ec) + B.Y(ev)) / 2 - 12, 'a pair is\ngenerated', { a: 'end' }));
      s += K.g(3, K.arrow(x + 8, B.Y(ec) - 10, q.x + q.wr + 50, B.Y(G.regs[1]._ec) - 10, 'bl') + K.text(G.x1, B.Y(G.regs[1]._ec) - 38, 'electron rolls down to n', { a: 'end', c: 'tbl' }) +
        K.arrow(x - 8, B.Y(ev) + 10, q.x - q.wl - 50, B.Y(G.regs[0]._ev) + 10, 'rd') + K.text(G.x0, B.Y(G.regs[0]._ev) + 44, 'hole floats up to p', { c: 'trd' }));
      return s;
    });
  };

  // rectification: only the forward halves pass
  F.s2b_rect = function () {
    var P = K.plot({ x: 70, y: 40, w: 500, h: 200, xr: [0, 2], yr: [-1.1, 1.1], yt: [[0, '0']] });
    P.add(K.text(P.X(2) + 18, P.Y(0) + 5, 't', { c: 'tb' }));
    P.curve(function (t) { return Math.sin(2 * Math.PI * t); }, 0, 2, 'gd', 200);
    P.add(K.g(2, '')); P.curve(function (t) { return Math.max(0, Math.sin(2 * Math.PI * t)) * 0.9; }, 0, 2, 'kk', 200);
    P.add(K.g(1, K.text(P.X(0.9), P.Y(-0.85) + 5, 'input voltage', { c: 'tm' })));
    P.add(K.g(2, K.note(P.X(0.05), P.Y(1.1) - 12, 'forward half: the diode conducts', {}) + K.note(P.X(1.75), P.Y(-1.1) + 22, 'reverse half: only −I_0 ≈ 0', { a: 'middle' })));
    return K.svg(640, 290, P.out(), { label: 'Half-wave rectification: input sine and output current' });
  };

  /* ================= Lesson 2.9: Stage 2 checkpoint ================= */

  // before contact: separate n and p blocks, E_F at different heights
  F.s2b_ckSep = function () {
    var B = K.band({ yTop: 70, eTop: 1.25, ppe: 150 }), s = '';
    [['n-type', 0.98, 'n', 90], ['p-type', 0.15, 'p', 380]].forEach(function (b) {
      var x = b[3], w = 170;
      s += K.rect(x, 14, w, 24, b[2] === 'n' ? 'f-n' : 'f-p') + K.text(x + w / 2, 31, b[0], { a: 'middle', c: 'tb' });
      s += B.level(1.12, x, x + w) + B.level(0, x, x + w) + B.level(b[1], x, x + w, 'ef');
      s += B.label(x - 6, 1.12, 'E_C', { a: 'end' }) + B.label(x - 6, 0, 'E_V', { a: 'end' }) + B.label(x + w + 6, b[1], 'E_F', { c: 'tb' });
    });
    s += K.note(320, B.Y(0.62), 'E_F higher in n:\nelectrons will flow n → p', { a: 'middle' });
    return K.svg(640, 270, s, { label: 'n-type and p-type silicon before contact' });
  };

  // a pn junction at zero bias with its field
  F.s2b_ckPn0 = function () {
    return K.stack({ w: 640, h: 340, top: 64, regions: [{ type: 'p', N: 1e17, name: 'p-type' }, { type: 'n', N: 1e16, name: 'n-type' }], show: { ei: false } }, function (B, G) {
      var q = G.J[0];
      return K.arrow(q.x + q.wr - 4, 50, q.x - q.wl + 4, 50, 'gn') + K.text(q.x, 44, 'ℰ_0', { a: 'middle', c: 'tgn' }) +
        K.note(G.x0 + 10, G.H - 10, 'E_F flat (Rule 2)', {}) + K.note(G.x1 - 10, G.H - 10, 'bands bend only in the depletion region', { a: 'end' });
    });
  };

  // metal on p-Si and on n-Si with phi_m > phi_s
  F.s2b_ckMetal = function () {
    var a = K.surface({ w: 330, h: 300, type: 'p', N: 1e16, psi: -0.25, names: ['metal', '', 'p-Si: ohmic'], metalW: 80, padR: 48 });
    var b = K.surface({ w: 330, h: 300, type: 'n', N: 1e16, psi: -0.45, names: ['metal', '', 'n-Si: Schottky'], metalW: 80, padR: 48 });
    return K.pair(a, b);
  };

  // reverse bias band diagram with both quasi Fermi levels
  F.s2b_ckRev = function () {
    return K.stack({ w: 640, h: 360, regions: [{ type: 'p', N: 1e17, V: -0.5, name: 'p (−)' }, { type: 'n', N: 1e16, name: 'n (+)' }], show: { ei: false }, barrier: ['e(V_0 + |V|)'] }, function (B, G) {
      var x = G.J[0].x + G.J[0].wr + 80;
      return K.line(G.J[0].x + G.J[0].wr, B.Y(G.regs[0]._ef), x + 10, B.Y(G.regs[0]._ef), 'gd') + B.gap(x, G.regs[0]._ef, G.regs[1]._ef, '', {}) + K.text(x + 8, B.Y(G.regs[0]._ef) - 6, 'eV', { c: 'tpu' });
    });
  };

  /* ==END== */
})();
