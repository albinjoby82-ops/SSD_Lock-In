/* Stage 2, first half: figures and widgets for lessons 2.1 to 2.4. Junctions with no current formula yet. */
(function () {
  var F = SSD.figs, Wd = SSD.widgets, kT = 0.026, NI = 1.45e10;

  function sstep(t) { t = Math.max(0, Math.min(1, t)); return 0.5 - 0.5 * Math.cos(Math.PI * t); }
  // E_C - E_F (eV) for n or p silicon, measured from E_i (same model as K.stack)
  function ecef(type, N) { return type === 'n' ? 0.56 - kT * Math.log(N / NI) : 0.56 + kT * Math.log(N / NI); }
  F.s2a_ecef = ecef;

  /* One material drawn against the vacuum level (not to scale above E_C).
     o: {x, w, yv, ec, ef, ev (pixels), name, fill, phi, chi (label text), side:'l'|'r'|'', s:{vac,bands,chi,phi}, vacLine:false} */
  function block(o) {
    var x0 = o.x, x1 = o.x + o.w, S = o.s || {}, s = '', L = o.side === 'r' ? x1 + 8 : x0 - 8, an = o.side === 'r' ? 'start' : 'end';
    s += K.g(S.bands, K.rect(x0, 12, o.w, 24, o.fill) + K.text(x0 + o.w / 2, 29, o.name, { a: 'middle', c: 'tb' }));
    if (o.vacLine !== false) s += K.g(S.vac, K.line(x0, o.yv, x1, o.yv, 'k'));
    var b = K.line(x0, o.ec, x1, o.ec) + K.line(x0, o.ev, x1, o.ev) + K.line(x0, o.ef, x1, o.ef, 'ef');
    if (o.side) {
      var yc = o.ec + 5, yf = o.ef + 5, yv2 = o.ev + 5;
      if (yf - yc < 17) { yc = o.ec + 1; yf = yc + 17; }
      if (yv2 - yf < 17) { yv2 = o.ev + 9; yf = yv2 - 17; }
      b += K.text(L, yc, 'E_C', { a: an }) + K.text(L, yf, 'E_F', { a: an, c: 'tb' }) + K.text(L, yv2, 'E_V', { a: an });
    }
    s += K.g(S.bands, b);
    if (o.chi != null) s += K.g(S.chi, K.arrow(x1 - 26, o.yv, x1 - 26, o.ec, 'pu') + K.text(x1 - 33, o.yv + 0.72 * (o.ec - o.yv), o.chi, { a: 'end', c: 'tpu' }));
    if (o.phi != null) s += K.g(S.phi, K.arrow(x0 + 24, o.yv, x0 + 24, o.ef, 'pu') + K.text(x0 + 31, o.yv + 0.36 * (o.ec - o.yv), o.phi, { c: 'tpu' }));
    return s;
  }

  /* 2.1 card 1: the vacuum level is a shared ruler.  o.nums: Tutorial 2 Q1 numbers */
  F.s2a_vac = function (o) {
    o = o || {}; var W = 640, H = o.nums ? 312 : 300, x = 210, w = 220, yv = 66, ec = 182, ef = 197, ev = 282, s = '';
    var st = o.nums ? { vac: 0, bands: 0, chi: 0, phi: 0 } : { vac: 1, bands: 1, chi: 2, phi: 3 };
    s += block({ x: x, w: w, yv: yv, ec: ec, ef: ef, ev: ev, name: o.nums ? 'n-Si, N_D = 3×10^{17} cm^{-3}' : 'n-Si', fill: 'f-n', side: 'l', s: st,
      phi: o.nums ? 'φ = 4.17 eV' : 'φ', chi: o.nums ? 'χ = 4.05 eV' : 'χ' });
    s += K.g(st.vac, K.text(x - 8, yv + 5, 'E_{vac}', { a: 'end', c: 'tb' }));
    if (o.nums) {
      s += K.note(x + w + 22, ec - 26, 'E_C − E_F = 0.12 eV', { to: [x + w - 60, ef - 6], from: [x + w + 20, ec - 22] });
      s += K.note(x + w + 22, ev - 6, 'E_V is χ + E_G = 5.17 eV\nbelow E_{vac}', { to: [x + w - 8, ev - 2], from: [x + w + 20, ev - 4] });
      s += K.text(x + w / 2, H - 2, 'gap above E_C not to scale', { a: 'middle', c: 'tm sm' });
    } else {
      s += K.g(1, K.note(x + w + 22, yv - 12, 'electron free, at rest,\njust outside the material', { to: [x + w - 4, yv - 2], from: [x + w + 20, yv - 8] }));
      s += K.g(2, K.note(x + w + 22, yv + 64, 'χ: E_{vac} down to E_C\nfixed for a material\n(Si: 4.05 eV)', { to: [x + w - 22, yv + 70], from: [x + w + 20, yv + 70] }));
      s += K.g(3, K.note(x + w + 22, ef + 30, 'φ: E_{vac} down to E_F\nchanges with doping', { to: [x + 28, ef - 30], from: [x + w + 20, ef + 34] }));
    }
    return K.svg(W, H, s, { label: 'n-type silicon drawn against the vacuum level with electron affinity and work function' });
  };

  /* 2.1: Tutorial 2 Q2, n-Si and p-Si before contact on one energy axis */
  F.s2a_before = function (o) {
    o = o || {}; var W = 640, H = 330, yv = 66, ec = 180, ppe = 108, ev = ec + 1.12 * ppe, s = '';
    var efn = ec + 0.12 * ppe, efp = ec + 0.95 * ppe;
    s += K.line(100, yv, 590, yv, 'k') + K.text(92, yv + 5, 'E_{vac}', { a: 'end', c: 'tb' });
    s += block({ x: 100, w: 200, yv: yv, ec: ec, ef: efn, ev: ev, name: 'n-Si', fill: 'f-n', side: 'l', vacLine: false, phi: o.nums ? 'φ = 4.17 eV' : 'φ_n', chi: o.nums ? 'χ = 4.05 eV' : 'χ' });
    s += block({ x: 390, w: 200, yv: yv, ec: ec, ef: efp, ev: ev, name: 'p-Si', fill: 'f-p', side: 'r', vacLine: false, phi: o.nums ? 'φ = 5.0 eV' : 'φ_p', chi: o.nums ? 'χ = 4.05 eV' : 'χ' });
    s += K.line(300, ec, 390, ec, 'gd') + K.line(300, ev, 390, ev, 'gd');
    s += K.note(345, H - 8, 'same χ and E_G: E_C and E_V line up. Only E_F is different.', { a: 'middle' });
    return K.svg(W, H, s, { label: 'n-type and p-type silicon before contact against one vacuum level' });
  };

  /* 2.1: filled and empty levels (Tutorial 2 Q3).  o: {k: electrons moved 0..2, arrow:true, W} */
  F.s2a_levels = function (o) {
    o = o || {}; var k = o.k || 0, W = 600, H = 300, n1 = 5 + k, n2 = 9 - k, s = '', i;
    var A = [130, 250], Bx = [350, 470], y0 = 262, sp = 15, NL = 12;
    function Y(i) { return y0 - sp * i; }
    s += K.arrow(60, 270, 60, 70, 'k') + K.text(60, 60, 'Energy', { a: 'middle', c: 'tb' });
    [[A, n1, 'material 1', 'E_{F1}', 'end'], [Bx, n2, 'material 2', 'E_{F2}', 'start']].forEach(function (m, j) {
      var xa = m[0][0], xb = m[0][1], c = (xa + xb) / 2;
      for (i = 0; i < NL; i++) s += K.line(xa, Y(i), xb, Y(i), 'th');
      for (i = 0; i < m[1]; i++) s += K.el(c + (i % 2 ? 16 : -16), Y(i), 4.5);
      var yf = Y(m[1] - 1) - 7.5;
      s += K.line(xa - 6, yf, xb + 6, yf, 'ef') + K.text(m[4] === 'end' ? xa - 12 : xb + 12, yf + 5, m[3], { a: m[4], c: 'tb' });
      s += K.text(c, H - 6, m[2], { a: 'middle', c: 'tb' });
    });
    if (o.arrow !== false && k < 2) {
      var fx = 410 + ((n2 - 1) % 2 ? 16 : -16), fy = Y(n2 - 1), tx = 190 + (n1 % 2 ? 16 : -16), ty = Y(n1);
      s += K.path('M' + (fx - 8) + ' ' + (fy - 4) + 'Q300 ' + (Math.min(fy, ty) - 50) + ' ' + (tx + 10) + ' ' + (ty - 6), 'bl') + K.arrow(tx + 16, ty - 9, tx + 8, ty - 5, 'bl', 5);
      s += K.text(300, 72, 'drops into an empty level', { a: 'middle', c: 'tbl' });
    }
    if (k >= 2) s += K.note(300, 50, 'E_{F1} = E_{F2}: flow stops', { a: 'middle' });
    return K.svg(W, H, s, { label: 'Filled and empty energy levels of two materials' });
  };

  Wd.s2a_fill = function (host) {
    K.widget(host, {
      controls: [{ id: 'k', type: 'range', label: 'After contact', min: 0, max: 2, step: 1, value: 0, fmt: function (v) { return ['not touching yet', '1 electron moved', '2 electrons moved'][v]; } }],
      draw: function (st) { return F.s2a_levels({ k: st.k }); },
      readout: function (st) {
        return ['Material 2 has **filled** levels opposite **empty** lower levels in material 1.',
          'One electron dropped across. $E_{F1}$ went **up**, $E_{F2}$ came **down**.',
          'Now no filled level sits above an empty one. The Fermi levels are **level**, so the flow stops.'][st.k];
      }
    });
  };

  /* 2.1: why the bands bend.  Top: the blocks and the charge.  Bottom: the band result. */
  F.s2a_charge = function () {
    var W = 640, H = 440, xa = 80, xj = 320, xb = 560, s = '', i;
    s += K.g(1, K.rect(xa, 20, xj - xa, 110, 'f-n') + K.rect(xj, 20, xb - xj, 110, 'f-p') + K.line(xj, 20, xj, 130, 'k') +
      K.text((xa + xj) / 2, 40, 'n-Si', { a: 'middle', c: 'tb' }) + K.text((xj + xb) / 2, 40, 'p-Si', { a: 'middle', c: 'tb' }));
    var e = '', h = '';
    for (i = 0; i < 10; i++) { e += K.el(100 + (i % 5) * 34, 66 + Math.floor(i / 5) * 32 + (i % 2) * 8); h += K.ho(410 + (i % 5) * 34, 66 + Math.floor(i / 5) * 32 + (i % 2) * 8); }
    s += K.g(1, e + h);
    s += K.g(2, K.arrow(262, 58, 380, 58, 'bl') + K.text(321, 14, 'electrons cross from n to p', { a: 'middle', c: 'tbl' }));
    var ions = '';
    for (i = 0; i < 3; i++) { ions += K.ion(290, 80 + i * 18, '+') + K.ion(306, 80 + i * 18, '+') + K.ion(334, 80 + i * 18, '-') + K.ion(350, 80 + i * 18, '-'); }
    s += K.g(3, ions + K.note(260, 160, 'n side lost electrons:\nleft positive', { a: 'end', to: [286, 124], from: [262, 148] }) +
      K.note(380, 160, 'p side gained electrons:\nnow negative', { to: [354, 124], from: [378, 148] }));
    s += K.g(4, K.arrow(286, 150, 356, 150, 'gn') + K.text(321, 194, 'field', { a: 'middle', c: 'tgn' }) + K.line(321, 154, 321, 180, 'gd'));
    var B = K.band({ yTop: 266, eTop: 0.95, ppe: 82 });
    function ec(x) { return 0.12 + 0.83 * sstep((x - 285) / 70); }
    function ev(x) { return ec(x) - 1.12; }
    s += K.g(5, B.fn(ec, xa, xb) + B.fn(ev, xa, xb) + B.level(0, xa, xb, 'ef') +
      B.label(xa - 7, 0.12, 'E_C', { a: 'end' }) + B.label(xa - 7, -1.0, 'E_V', { a: 'end' }) + B.label(xb + 7, 0, 'E_F', { c: 'tb' }) +
      B.label(xb + 7, 0.95, 'E_C') + B.label(xb + 7, -0.17 - 0.06, 'E_V') +
      K.note(xb - 4, B.Y(0.95) - 40, 'negative side: high energy for\nelectrons, so its bands go up', { a: 'end', to: [500, B.Y(0.95) - 4], from: [500, B.Y(0.95) - 18] }));
    return K.svg(W, H, s, { label: 'Electrons cross from n to p, leaving charge that makes a field and bends the bands' });
  };

  /* 2.1: THE RECIPE.  o: {nums:true (Q4 numbers), flip:true (p on the left), steps:false (all at once)}
     Each side: E_C - E_F in eV (n: 0.12, p: 0.95). */
  F.s2a_recipe = function (o) {
    o = o || {}; var W = 640, H = 380, x0 = 90, x1 = 560, xj = 325, b0 = 285, b1 = 365, s = '';
    var Ln = !o.flip, L = Ln ? { t: 'n', ec: 0.12 } : { t: 'p', ec: 0.95 }, R = Ln ? { t: 'p', ec: 0.95 } : { t: 'n', ec: 0.12 };
    var S = o.steps === false ? [0, 0, 0, 0, 0] : [0, 1, 2, 3, 4];
    var B = K.band({ yTop: 96, eTop: 0.95, ppe: 128 });
    function ec(x) { return L.ec + (R.ec - L.ec) * sstep((x - b0) / (b1 - b0)); }
    function ev(x) { return ec(x) - 1.12; }
    var nm = function (r) { return r.t === 'n' ? 'n-Si' : 'p-Si'; }, fl = function (r) { return r.t === 'n' ? 'f-n' : 'f-p'; };
    s += K.rect(x0, 12, xj - x0, 24, fl(L)) + K.text((x0 + xj) / 2, 29, nm(L), { a: 'middle', c: 'tb' }) + K.rect(xj, 12, x1 - xj, 24, fl(R)) + K.text((xj + x1) / 2, 29, nm(R), { a: 'middle', c: 'tb' });
    // 1: E_F
    var pSideRight = R.t === 'p';
    s += K.g(S[1], B.level(0, x0, x1, 'ef') + (pSideRight ? B.label(x1 + 7, 0.03, 'E_F', { c: 'tb' }) : B.label(x0 - 7, 0.03, 'E_F', { a: 'end', c: 'tb' })) +
      (o.steps === false ? '' : K.note(pSideRight ? x0 + 6 : x1 - 6, B.Y(0) + 34, '1. E_F: one flat line', { a: pSideRight ? 'start' : 'end' })));
    // 2: far-away flat bands
    function side(r, xa, xb, left) {
      var t = B.level(r.ec, xa, xb) + B.level(r.ec - 1.12, xa, xb), lx = left ? x0 - 7 : x1 + 7, an = left ? 'end' : 'start';
      t += B.label(lx, r.ec + (r.t === 'n' ? 0.02 : 0), 'E_C', { a: an }) + B.label(lx, r.ec - 1.12 - (r.t === 'p' ? 0.04 : 0), 'E_V', { a: an });
      var gx = left ? xa + 40 : xb - 40, gtxt = o.nums ? (r.t === 'n' ? '0.12 eV' : '0.17 eV') : '';
      if (r.t === 'n') t += K.darrow(gx, B.Y(r.ec), gx, B.Y(0), 'pu', 4) + (gtxt ? K.text(gx + (left ? 8 : -8), B.Y(r.ec) - 4, gtxt, { a: left ? 'start' : 'end', c: 'tpu sm' }) : '');
      else t += K.darrow(gx, B.Y(0), gx, B.Y(r.ec - 1.12), 'pu', 4) + (gtxt ? K.text(gx + (left ? 8 : -8), B.Y(r.ec - 1.12) + 16, gtxt, { a: left ? 'start' : 'end', c: 'tpu sm' }) : '');
      return t;
    }
    s += K.g(S[2], side(L, x0, b0, true) + side(R, b1, x1, false));
    if (o.steps !== false) {
      var nx = Ln ? x0 + 4 : x1 - 4, px = Ln ? x1 - 4 : x0 + 4;
      s += K.g(S[2], K.note(nx, B.Y(0) + 60, '2. n side: E_C close above E_F', { a: Ln ? 'start' : 'end' }) +
        K.note(px, B.Y(-0.17) + 34, '2. p side: E_V close below E_F', { a: Ln ? 'end' : 'start' }));
    }
    // 3: join with a smooth bend
    s += K.g(S[3], B.fn(ec, b0, b1) + B.fn(ev, b0, b1) + (o.steps === false ? '' : K.note(xj, H - 6, '3. join with a smooth S bend, only near the join', { a: 'middle' })));
    // 4: the step
    var hi = Math.max(L.ec, R.ec), lo = Math.min(L.ec, R.ec), ax = Ln ? b1 + 44 : b0 - 44;
    var vac = function (x) { return B.Y(ec(x)) - 46; }, d = '', x;
    for (x = x0; x <= x1; x += 4) d += (d ? 'L' : 'M') + x + ' ' + vac(x).toFixed(1);
    var stepTxt = 'eV_0 = φ_p − φ_n' + (o.nums ? ' = 0.83 eV' : '');
    s += K.g(S[4], K.line(Ln ? b0 : b1, B.Y(lo), ax + (Ln ? 12 : -12), B.Y(lo), 'gd') + K.darrow(ax, B.Y(lo), ax, B.Y(hi), 'pu') +
      K.text(ax + (Ln ? 9 : -9), (B.Y(lo) + B.Y(hi)) / 2 + 5, stepTxt, { a: Ln ? 'start' : 'end', c: 'tpu' }) +
      K.path(d, 'gd') + K.text(Ln ? x0 - 7 : x1 + 7, vac(Ln ? x0 : x1) + 5, 'E_{vac}', { a: Ln ? 'end' : 'start', c: 'tm' }) +
      K.note(Ln ? x1 - 4 : x0 + 4, vac(Ln ? x1 : x0) + 20, 'E_{vac} bends with E_C', { a: Ln ? 'end' : 'start' }));
    return K.svg(W, H, s, { label: 'Drawing recipe for two materials in contact with no voltage' });
  };

  /* 2.1 widget: change the doping on each side, touch them together. */
  Wd.s2a_join = function (host) {
    var e = function (v) { return '$10^{' + v + '}\\ \\text{cm}^{-3}$'; };
    K.widget(host, {
      controls: [
        { id: 'nd', type: 'range', label: 'n side $N_D$', min: 15, max: 18, step: 1, value: 17, fmt: e },
        { id: 'na', type: 'range', label: 'p side $N_A$', min: 15, max: 18, step: 1, value: 16, fmt: e },
        { id: 'on', type: 'toggle', label: 'In contact', value: false }],
      draw: function (st) {
        var ND = Math.pow(10, st.nd), NA = Math.pow(10, st.na);
        if (st.on) return K.stack({ w: 640, h: 330, regions: [{ type: 'n', N: ND, name: 'n-Si' }, { type: 'p', N: NA, name: 'p-Si' }], show: { ei: false, depl: false }, labels: 'both', barrier: ['eV_0'] });
        var yv = 60, ec = 150, ppe = 110, ev = ec + 1.12 * ppe, s = '';
        s += K.line(100, yv, 590, yv, 'k') + K.text(92, yv + 5, 'E_{vac}', { a: 'end', c: 'tb' });
        s += block({ x: 100, w: 200, yv: yv, ec: ec, ef: ec + ecef('n', ND) * ppe, ev: ev, name: 'n-Si', fill: 'f-n', side: 'l', vacLine: false, phi: 'φ_n' });
        s += block({ x: 390, w: 200, yv: yv, ec: ec, ef: ec + ecef('p', NA) * ppe, ev: ev, name: 'p-Si', fill: 'f-p', side: 'r', vacLine: false, phi: 'φ_p' });
        s += K.note(345, ev + 30, 'not touching: two different E_F', { a: 'middle' });
        return K.svg(640, 330, s, { label: 'n-Si and p-Si before contact' });
      },
      readout: function (st) {
        var ND = Math.pow(10, st.nd), NA = Math.pow(10, st.na), pn = 4.05 + ecef('n', ND), pp = 4.05 + ecef('p', NA);
        return '$\\phi_n = ' + pn.toFixed(2) + '$ eV, $\\phi_p = ' + pp.toFixed(2) + '$ eV. ' +
          (st.on ? 'Step in the bands $eV_0 = \\phi_p - \\phi_n = $ **' + (pp - pn).toFixed(2) + ' eV**.' : 'Electrons will flow from **n** (higher $E_F$) to **p**. Turn on "In contact".');
      }
    });
  };

  /* ================= Lesson 2.3: pn junction, no voltage ================= */

  /* Junction formation in the bond-free block picture.  p on the left, n on the right (slides). */
  F.s2a_form = function (o) {
    o = o || {}; var W = 640, H = 340, xa = 60, xj = 320, xb = 580, y0 = 50, y1 = 180, dl = 262, dr = 378, s = '', i, j;
    var S = o.steps === false ? [0, 0, 0, 0, 0, 0] : [0, 1, 2, 3, 4, 5];
    s += K.rect(xa, y0, xj - xa, y1 - y0, 'f-p') + K.rect(xj, y0, xb - xj, y1 - y0, 'f-n') + K.line(xj, y0, xj, y1, 'k');
    s += K.text((xa + xj) / 2 - 40, y0 - 10, 'p-Si', { a: 'middle', c: 'tb' }) + K.text((xj + xb) / 2 + 40, y0 - 10, 'n-Si', { a: 'middle', c: 'tb' });
    var c = '';
    for (j = 0; j < 4; j++) for (i = 0; i < 8; i++) {
      var hx = xa + 18 + i * 31 + (j % 2) * 12, ex = xj + 18 + i * 31 + (j % 2) * 12;
      if (Math.abs(hx - dl) > 9) c += K.ho(hx, y0 + 22 + j * 30);
      if (Math.abs(ex - dr) > 9) c += K.el(ex, y0 + 22 + j * 30);
    }
    s += c;
    s += K.g(S[2], K.arrow(150, 206, 250, 206, 'rd') + K.text(150, 226, 'holes diffuse p → n', { c: 'trd' }) +
      K.arrow(490, 206, 390, 206, 'bl') + K.text(490, 226, 'electrons diffuse n → p', { a: 'end', c: 'tbl' }));
    var ions = '';
    for (j = 0; j < 4; j++) { ions += K.ion(dl + 16, y0 + 22 + j * 30, '-') + K.ion(dl + 40, y0 + 22 + j * 30, '-') + K.ion(dr - 40, y0 + 22 + j * 30, '+') + K.ion(dr - 16, y0 + 22 + j * 30, '+'); }
    s += K.g(S[3], K.rect(dl, y0, xj - dl, y1 - y0, 'f-p') + K.rect(xj, y0, dr - xj, y1 - y0, 'f-n') + K.rect(dl, y0, dr - dl, y1 - y0, 'f-dep') +
      K.line(xj, y0, xj, y1, 'k') + K.line(dl, y0 - 4, dl, y1 + 4, 'gd') + K.line(dr, y0 - 4, dr, y1 + 4, 'gd') + ions +
      K.text(xj, y0 - 26, 'depletion region', { a: 'middle', c: 'tb' }) + K.line(dl, y0 - 20, dr, y0 - 20, 'gd'));
    s += K.g(S[3], K.text(dl - 6, y1 + 18, 'N_A^−', { a: 'end', c: 'tb' }) + K.text(dr + 6, y1 + 18, 'N_D^+', { c: 'tb' }));
    s += K.g(S[4], K.arrow(dr - 6, 262, dl + 6, 262, 'gn') + K.text(xj, 254, 'internal field', { a: 'middle', c: 'tgn' }) +
      K.arrow(dl - 20, 290, dl - 100, 290, 'rd') + K.text(dl - 104, 295, 'holes drift back', { a: 'end', c: 'trd' }) +
      K.arrow(dr + 20, 290, dr + 100, 290, 'bl') + K.text(dr + 104, 295, 'electrons drift back', { c: 'tbl' }));
    s += K.g(S[5], K.note(xj, H - 8, 'drift = diffusion for each carrier: zero net current', { a: 'middle' }));
    return K.svg(W, H, s, { label: 'Formation of a pn junction: diffusion, uncovered ions, internal field' });
  };

  /* Particle flow and current at zero bias (slide 10).  p left, n right. */
  F.s2a_flows = function () {
    var W = 640, H = 330, s = '', ax = 150, cx = 420, L = 64;
    s += K.rect(ax - 10, 14, 90, 24, 'f-p') + K.text(ax + 35, 31, 'p', { a: 'middle', c: 'tb' }) + K.rect(ax + 80, 14, 90, 24, 'f-n') + K.text(ax + 125, 31, 'n', { a: 'middle', c: 'tb' });
    s += K.rect(cx - 10, 14, 90, 24, 'f-p') + K.text(cx + 35, 31, 'p', { a: 'middle', c: 'tb' }) + K.rect(cx + 80, 14, 90, 24, 'f-n') + K.text(cx + 125, 31, 'n', { a: 'middle', c: 'tb' });
    s += K.text(ax + 80, 66, 'Particle flow', { a: 'middle', c: 'tb' }) + K.text(cx + 80, 66, 'Current', { a: 'middle', c: 'tb' });
    var rows = [['electron diffusion', -1, 'bl', 'tbl'], ['electron drift', 1, 'bl', 'tbl'], ['hole diffusion', 1, 'rd', 'trd'], ['hole drift', -1, 'rd', 'trd']];
    var flows = '', curr = '';
    rows.forEach(function (r, k) {
      var y = 96 + k * 34, d = r[1], q = r[2] === 'bl' ? -1 : 1, dc = d * q;
      flows += (d > 0 ? K.arrow(ax, y, ax + L, y, r[2]) : K.arrow(ax + L, y, ax, y, r[2])) + K.text(ax + L + 10, y + 5, r[0], { c: r[3] });
      curr += (dc > 0 ? K.arrow(cx, y, cx + L, y, r[2]) : K.arrow(cx + L, y, cx, y, r[2])) + K.text(cx + L + 10, y + 5, r[0] + ' current', { c: r[3] + ' sm' });
    });
    s += K.g(1, flows) + K.g(2, curr);
    s += K.g(2, K.note(cx - 6, 254, 'electron current points opposite\nto electron flow (negative charge)', { a: 'end', to: [cx + 4, 98], from: [cx - 30, 240] }));
    s += K.g(3, K.note(W / 2, H - 30, 'each carrier: drift current cancels diffusion current', { a: 'middle' }) + K.text(W / 2, H - 8, 'J_n = 0 and J_p = 0', { a: 'middle', c: 'tb' }));
    return K.svg(W, H, s, { label: 'Particle flow and current directions in a pn junction at zero bias' });
  };

  /* pn junction band diagram at zero bias, p left, n right.  o: {NA, ND, steps:false} */
  F.s2a_pnband = function (o) {
    o = o || {}; var st = o.steps === false;
    return K.stack({ w: 640, h: 370, top: 70, regions: [{ type: 'p', N: o.NA || 1e17, name: 'p-type' }, { type: 'n', N: o.ND || 1e16, name: 'n-type' }],
      s: st ? {} : { ef: 1, bands: 2, ei: 2, carriers: 2, depl: 3, barrier: 4 }, labels: 'both' }, function (B, G) {
      var q = G.J[0], xl = q.x - q.wl, xr = q.x + q.wr, xm = (xl + xr) / 2, out = '';
      out += K.g(st ? 0 : 3, K.arrow(xr - 2, 56, xl + 2, 56, 'gn') + K.text(xm, 50, 'field', { a: 'middle', c: 'tgn' }) +
        K.note(xm, G.H - 8, 'depletion region: bands bend only here', { a: 'middle' }));
      var xe = G.x1 - 60, ye = B.Y(G.regs[1]._ec);
      out += K.g(st ? 0 : 4, K.note(xr + 56, ye - 96, 'electron must climb eV_0\nto reach the p side', { to: [xr + 62, ye - 16], from: [xr + 70, ye - 74] }) +
        K.note(xl - 20, B.Y(G.regs[0]._ev) + 52, 'hole must climb down eV_0\nto reach the n side', { a: 'end', to: [xl - 50, B.Y(G.regs[0]._ev) + 14], from: [xl - 50, B.Y(G.regs[0]._ev) + 36] }));
      return out;
    });
  };

  /* Carrier concentrations across the junction, log scale, depletion approximation. */
  F.s2a_profile = function () {
    var W = 640, H = 334, P = K.plot({ x: 90, y: 40, w: 470, h: 240, xr: [-1, 1], yr: [0, 18], zero: false, yl: 'carriers (cm^{-3}), log scale',
      yt: [[4, '10^4'], [8, '10^8'], [12, '10^{12}'], [16, '10^{16}']] });
    var xl = -0.25, xr = 0.12, lp = 16, ln = 17, np0 = Math.log10(1.45e10 * 1.45e10 / 1e16), pn0 = Math.log10(1.45e10 * 1.45e10 / 1e17);
    P.add(K.rect(P.X(xl), 40, P.X(xr) - P.X(xl), 240, 'f-dep'));
    P.add(K.path('M' + P.X(-1) + ' ' + P.Y(lp) + 'L' + P.X(xl) + ' ' + P.Y(lp) + 'L' + P.X(xl) + ' ' + P.Y(pn0) + 'L' + P.X(1) + ' ' + P.Y(pn0), 'rd kk'));
    P.add(K.path('M' + P.X(-1) + ' ' + P.Y(np0) + 'L' + P.X(xr) + ' ' + P.Y(np0) + 'L' + P.X(xr) + ' ' + P.Y(ln) + 'L' + P.X(1) + ' ' + P.Y(ln), 'bl kk'));
    P.add(K.text(P.X(-0.62), P.Y(lp) - 8, 'p_p ≈ N_A', { a: 'middle', c: 'trd' }) + K.text(P.X(0.56), P.Y(ln) - 8, 'n_n ≈ N_D', { a: 'middle', c: 'tbl' }));
    P.add(K.text(P.X(-0.62), P.Y(np0) - 8, 'n_{p0} = n_i^2 / N_A', { a: 'middle', c: 'tbl' }) + K.text(P.X(0.56), P.Y(pn0) + 22, 'p_{n0} = n_i^2 / N_D', { a: 'middle', c: 'trd' }));
    P.add(K.text(P.X(-0.62), 300, 'p side: holes majority', { a: 'middle', c: 'sm' }) + K.text(P.X(0.56), 300, 'n side: electrons majority', { a: 'middle', c: 'sm' }));
    P.add(K.note(P.X((xl + xr) / 2), 324, 'grey: depletion region, almost no free carriers', { a: 'middle' }));
    return K.svg(W, H, P.out(), { label: 'Majority and minority carrier concentrations across a pn junction' });
  };

  /* V_0 as the sum of the two (E_F - E_i) gaps.  o: {NA, ND, nums:'Q5'} */
  F.s2a_v0sum = function (o) {
    o = o || {}; var NA = o.NA || 1e17, ND = o.ND || 1e16, a = kT * Math.log(NA / NI), b = kT * Math.log(ND / NI);
    return K.stack({ w: 640, h: 370, top: 60, regions: [{ type: 'p', N: NA, name: 'p-type' }, { type: 'n', N: ND, name: 'n-type' }],
      show: { carriers: false, barrier: false }, s: o.steps === false ? {} : { ei: 1 }, labels: 'both' }, function (B, G) {
      var P = G.regs[0], N = G.regs[1], out = '';
      out += K.g(o.steps === false ? 0 : 2, B.gap(G.x0 + 40, P._ef, P._ei, 'kT ln(N_A/n_i)', {}));
      out += K.g(o.steps === false ? 0 : 2, B.gap(G.x1 - 40, N._ei, N._ef, 'kT ln(N_D/n_i)', { side: 'l' }));
      var q = G.J[0], xg = q.x + q.wr + 40;
      out += K.g(o.steps === false ? 0 : 3, K.line(q.x - q.wl, B.Y(P._ei), xg + 10, B.Y(P._ei), 'gd') + K.darrow(xg, B.Y(N._ei), xg, B.Y(P._ei), 'pu') + K.text(xg + 8, B.Y(P._ei) - 8, 'eV_0 = the sum', { c: 'tpu' }));
      return out;
    });
  };

  /* Tutorial 2 Q5: n left, p right, E_G ~ 1 eV, official numbers as labels. */
  F.s2a_q5 = function () {
    return K.stack({ w: 640, h: 380, top: 60, eg: 1.0, padL: 70, padR: 70, regions: [{ type: 'n', phi: 0.41, name: 'n region', N: 1e17 }, { type: 'p', phi: -0.41, name: 'p region', N: 1e17 }],
      show: { carriers: false }, barrier: ['eV_0 = 0.82 eV'], labels: 'both' }, function (B, G) {
      var n = G.regs[0], p = G.regs[1], out = '', x0 = G.x0, x1 = G.x1;
      out += K.darrow(x0 + 25, B.Y(n._ec), x0 + 25, B.Y(n._ev), 'pu') + K.text(x0 + 32, B.Y(n._ev) - 10, 'E_G ≈ 1 eV', { c: 'tpu' });
      out += B.gap(x0 + 150, n._ef, n._ei, '0.41 eV');
      out += K.darrow(x0 + 100, B.Y(n._ec), x0 + 100, B.Y(n._ef), 'pu', 4) + K.text(x0 + 93, B.Y(n._ec) - 7, '0.15 eV', { a: 'end', c: 'tpu sm' });
      out += K.darrow(x1 - 25, B.Y(p._ec), x1 - 25, B.Y(p._ev), 'pu') + K.text(x1 - 32, B.Y(p._ec) + 20, 'E_G ≈ 1 eV', { a: 'end', c: 'tpu' });
      out += B.gap(x1 - 120, p._ei, p._ef, '0.41 eV', { side: 'l' });
      out += K.darrow(x1 - 180, B.Y(p._ef), x1 - 180, B.Y(p._ev), 'pu', 4) + K.text(x1 - 180, B.Y(p._ev) + 18, '0.14 eV', { a: 'middle', c: 'tpu sm' });
      return out;
    });
  };

  /* What V_0 means: only the tail of the electrons gets over the barrier. */
  F.s2a_tail = function () {
    return K.stack({ w: 640, h: 404, top: 60, regions: [{ type: 'p', N: 1e17, name: 'p-type' }, { type: 'n', N: 1e17, name: 'n-type' }],
      show: { carriers: false, depl: false }, s: { barrier: 0 }, labels: 'both' }, function (B, G) {
      var n = G.regs[1], p = G.regs[0], out = '', x0 = G.x1 - 30, E, d1 = '', d2 = '', h1 = '', h2 = '';
      function wid(dE) { return 110 * Math.exp(-dE / 0.3); }
      for (E = n._ec; E <= p._ec + 0.12; E += 0.01) { var w = wid(E - n._ec); (E < p._ec ? (d1 += (d1 ? 'L' : 'M') + (x0 - w).toFixed(1) + ' ' + B.Y(E).toFixed(1)) : (d2 += (d2 ? 'L' : 'M') + (x0 - w).toFixed(1) + ' ' + B.Y(E).toFixed(1))); }
      var xh = G.x0 + 30;
      for (E = p._ev; E >= n._ev - 0.12; E -= 0.01) { var w2 = wid(p._ev - E); (E > n._ev ? (h1 += (h1 ? 'L' : 'M') + (xh + w2).toFixed(1) + ' ' + B.Y(E).toFixed(1)) : (h2 += (h2 ? 'L' : 'M') + (xh + w2).toFixed(1) + ' ' + B.Y(E).toFixed(1))); }
      out += K.path(d1 + 'L' + x0 + ' ' + B.Y(p._ec).toFixed(1) + 'L' + x0 + ' ' + B.Y(n._ec).toFixed(1) + 'Z', 'f-bl') + K.path(d1, 'bl');
      out += K.path(d2, 'bl kk') + K.line(x0, B.Y(p._ec), x0, B.Y(p._ec + 0.12), 'bl');
      out += K.path(h1 + 'L' + xh + ' ' + B.Y(n._ev).toFixed(1) + 'L' + xh + ' ' + B.Y(p._ev).toFixed(1) + 'Z', 'f-rd') + K.path(h1, 'rd');
      out += K.path(h2, 'rd kk');
      out += K.line(G.J[0].x - 40, B.Y(p._ec), x0, B.Y(p._ec), 'gd') + K.line(G.J[0].x + 40, B.Y(n._ev), xh + 120, B.Y(n._ev), 'gd');
      out += K.note(x0 - 30, B.Y(p._ec) - 26, 'only this thin tail is above\nthe barrier: it gets across', { a: 'end', to: [x0 - 6, B.Y(p._ec + 0.05)], from: [x0 - 26, B.Y(p._ec) - 20] });
      out += K.note(xh + 70, B.Y(n._ev) + 34, 'same for holes: only the deep\ntail gets across', { to: [xh + 6, B.Y(n._ev - 0.05)], from: [xh + 66, B.Y(n._ev) + 30] });
      return out;
    });
  };

  /* 2.3 widget: two doping sliders, pn junction redrawn, V_0 read out. */
  Wd.s2a_dope = function (host) {
    var e = function (v) { return '$10^{' + v + '}\\ \\text{cm}^{-3}$'; };
    K.widget(host, {
      controls: [
        { id: 'na', type: 'range', label: 'p side $N_A$', min: 14, max: 19, step: 1, value: 16, fmt: e },
        { id: 'nd', type: 'range', label: 'n side $N_D$', min: 14, max: 19, step: 1, value: 16, fmt: e }],
      draw: function (st) {
        return K.stack({ w: 640, h: 340, regions: [{ type: 'p', N: Math.pow(10, st.na), name: 'p-type' }, { type: 'n', N: Math.pow(10, st.nd), name: 'n-type' }], labels: 'both', barrier: ['eV_0'] });
      },
      readout: function (st) {
        var a = kT * Math.log(Math.pow(10, st.na) / NI), b = kT * Math.log(Math.pow(10, st.nd) / NI);
        return '$V_0 = 0.026\\ln\\!\\left(\\dfrac{N_A N_D}{n_i^2}\\right) = ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = $ **' + (a + b).toFixed(2) + ' V**. ' +
          (st.na === st.nd ? 'Equal doping: the depletion region is the same width on both sides.' : 'The depletion region reaches further into the **lighter** doped side.');
      }
    });
  };

  /* ================= Lesson 2.4: pn junction with a voltage ================= */

  /* Diode blocks with a battery.  o: {mode:'f'|'r'|0, steps:true, flows:'f'|'r', volt:true} */
  F.s2a_circuit = function (o) {
    o = o || {}; var W = 640, H = o.flows ? 300 : 250, m = o.mode || 0, s = '', i;
    var y0 = 110, y1 = 190, xa = 80, xb = 560, xj = 320, hw = m === 'f' ? 28 : m === 'r' ? 70 : 46, dl = xj - hw, dr = xj + hw;
    var S = o.steps ? [0, 1, 2, 3] : [0, 0, 0, 0];
    // wires and battery
    var bx = 314, plusLeft = m !== 'r';
    s += K.line(xa + 10, y0, xa + 10, 50, 'k') + K.line(xa + 10, 50, bx - 6, 50, 'k') + K.line(bx + 18, 50, xb - 10, 50, 'k') + K.line(xb - 10, 50, xb - 10, y0, 'k');
    s += K.line(plusLeft ? bx - 6 : bx + 18, 34, plusLeft ? bx - 6 : bx + 18, 66, 'kk') + K.line(plusLeft ? bx + 18 : bx - 6, 42, plusLeft ? bx + 18 : bx - 6, 58, 'kk');
    s += K.text(plusLeft ? bx - 18 : bx + 30, 30, '+', { a: 'middle', c: 'tb' }) + K.text(plusLeft ? bx + 30 : bx - 18, 30, '−', { a: 'middle', c: 'tb' });
    s += K.text(bx + 6, 14, m === 'f' ? 'forward bias: + on p' : m === 'r' ? 'reverse bias: + on n' : 'V', { a: 'middle', c: 'tb' });
    s += K.rect(xa, y0, dl - xa, y1 - y0, 'f-p') + K.rect(dr, y0, xb - dr, y1 - y0, 'f-n') + K.rect(dl, y0, dr - dl, y1 - y0, 'f-dep') + K.rect(xa, y0, xb - xa, y1 - y0, 'th');
    s += K.text(xa + 12, y1 - 10, 'p', { c: 'tb' }) + K.text(xb - 12, y1 - 10, 'n', { a: 'end', c: 'tb' });
    var nI = Math.max(1, Math.floor(hw / 22)), ions = '';
    for (i = 0; i < nI; i++) for (var j = 0; j < 3; j++) { ions += K.ion(xj - 12 - i * 20, y0 + 22 + j * 20, '-') + K.ion(xj + 12 + i * 20, y0 + 22 + j * 20, '+'); }
    if (!o.flows) s += K.g(S[2], ions);
    if (o.volt !== false) s += K.g(S[3], K.text((xa + dl) / 2, y0 - 10, 'V ≈ 0', { a: 'middle', c: 'tpu' }) + K.text((dr + xb) / 2, y0 - 10, 'V ≈ 0', { a: 'middle', c: 'tpu' }) +
      K.darrow(dl, y0 - 16, dr, y0 - 16, 'pu', 5) + K.text(xj, y0 - 24, 'all of V', { a: 'middle', c: 'tpu' }));
    if (!o.flows) s += K.g(S[2], K.note(xj, y1 + 26, 'depletion region: almost no free carriers, so very resistive', { a: 'middle' }));
    if (o.flows === 'f') {
      s += K.arrow(dl - 60, y0 + 30, dr + 60, y0 + 30, 'rd') + K.text(dr + 66, y0 + 35, 'h^+ diffuse', { c: 'trd' });
      s += K.arrow(dr + 60, y0 + 56, dl - 60, y0 + 56, 'bl') + K.text(dl - 66, y0 + 61, 'e^− diffuse', { a: 'end', c: 'tbl' });
      s += K.arrow(dl, y1 + 30, dr, y1 + 30, 'kk') + K.text(xj, y1 + 52, 'current I: p → n (holes and electrons both add to it)', { a: 'middle', c: 'tb' });
      s += K.note(xj, H - 8, 'diffusion flux is much larger than the drift flux back', { a: 'middle' });
    }
    if (o.flows === 'r') {
      s += K.arrow(dr + 60, y0 + 30, dl - 60, y0 + 30, 'rd') + K.text(dl - 66, y0 + 35, 'h^+ (few)', { a: 'end', c: 'trd' });
      s += K.arrow(dl - 60, y0 + 56, dr + 60, y0 + 56, 'bl') + K.text(dr + 66, y0 + 61, 'e^− (few)', { c: 'tbl' });
      s += K.arrow(dr - 10, y1 + 30, dl + 10, y1 + 30, 'gn') + K.text(xj, y1 + 52, 'field = internal + applied', { a: 'middle', c: 'tgn' });
      s += K.note(xj, H - 8, 'minority carriers: only a few available, so the current is tiny', { a: 'middle' });
    }
    return K.svg(W, H, s, { label: 'pn diode with a battery, showing where the voltage drops' });
  };

  /* pn junction band diagram under bias.  V > 0 forward (+ on p), V < 0 reverse (+ on n).
     o: {V, steps:true, flows:true, NA, ND, h} */
  F.s2a_bias = function (o) {
    o = o || {}; var V = o.V == null ? 0.4 : o.V, fw = V > 0, st = !!o.steps;
    var regs = [{ type: 'p', N: o.NA || 1e17, name: 'p-type', V: fw ? V : 0 }, { type: 'n', N: o.ND || 1e16, name: 'n-type', V: fw ? 0 : -V }];
    var lab = Math.abs(V) < 0.001 ? 'eV_0' : fw ? 'e(V_0 − V)' : 'e(V_0 + |V|)';
    var rev = !fw && Math.abs(V) > 0.001;
    return K.stack({ w: 640, h: o.h || 380, top: 62, regions: regs, labels: 'both', barrier: [rev ? '' : lab], show: { ei: false, minority: !fw && Math.abs(V) > 0.001 },
      s: st ? { ef: 1, bands: 2, depl: 2, carriers: 2, barrier: 3 } : {} }, function (B, G) {
      var P = G.regs[0], N = G.regs[1], q = G.J[0], xl = q.x - q.wl, xr = q.x + q.wr, out = '';
      if (rev) out += K.g(st ? 3 : 0, K.line(xl, B.Y(P._ec), xr + 26, B.Y(P._ec), 'gd') + K.darrow(xr + 16, B.Y(N._ec), xr + 16, B.Y(P._ec), 'pu') +
        K.text(xr + 23, B.Y(P._ec) + 20, lab, { c: 'tpu' }));
      if (Math.abs(V) > 0.001) {
        var hi = Math.max(P._ef, N._ef), lo = Math.min(P._ef, N._ef), xg = fw ? xl - 22 : xr + 64;
        out += K.g(st ? 1 : 0, (fw ? K.line(xg - 10, B.Y(N._ef), xl, B.Y(N._ef), 'gd') : K.line(xr, B.Y(P._ef), xg + 10, B.Y(P._ef), 'gd')) + B.gap(xg, lo, hi, fw ? 'eV' : 'e|V|', { side: fw ? 'l' : 'r' }) +
          (st ? K.note(G.x0 + 8, G.H - 8, fw ? 'Rule 5: + on p, so the p side moves down by eV' : 'Rule 5: + on n, so the n side moves down by e|V|') : ''));
      }
      if (o.flows !== false && Math.abs(V) > 0.001) {
        var yA = B.Y(P._ec) - 16, yB = B.Y(N._ev) + 18;
        if (fw) {
          out += K.g(st ? 4 : 0, K.arrow(xr + 30, yA, xl - 30, yA, 'bl') + K.text(xl - 34, yA - 8, 'many electrons diffuse over', { a: 'end', c: 'tbl sm' }) +
            K.arrow(xl - 30, yB, xr + 30, yB, 'rd') + K.text(xr + 34, yB + 16, 'many holes diffuse over', { c: 'trd sm' }));
        } else {
          var along = function (f, xa, xb, dy) { var d = '', n = 24, k, x; for (k = 0; k <= n; k++) { x = xa + (xb - xa) * k / n; d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + (B.Y(f(x)) + dy).toFixed(1); } return d; };
          var xe0 = xl - 30, xe1 = xr + 24, xh0 = xr + 40, xh1 = xl + 14;
          out += K.g(st ? 4 : 0, K.path(along(G.ec, xe0, xe1 - 8, -10), 'bl') + K.arrow(xe1 - 8, B.Y(G.ec(xe1 - 8)) - 10, xe1, B.Y(G.ec(xe1)) - 10, 'bl') +
            K.text(xl - 34, B.Y(P._ec) - 22, 'few minority electrons roll down', { a: 'end', c: 'tbl sm' }) +
            K.path(along(G.ev, xh0, xh1 + 8, 10), 'rd') + K.arrow(xh1 + 8, B.Y(G.ev(xh1 + 8)) + 10, xh1, B.Y(G.ev(xh1)) + 10, 'rd') +
            K.text(xr + 34, B.Y(N._ev) + 30, 'few minority holes float up', { c: 'trd sm' }));
        }
      }
      if (st) out += K.g(3, K.note(xr + 8, 56, fw ? 'depletion region narrower' : 'depletion region wider', {}));
      return out;
    });
  };

  /* Depletion width at zero, forward and reverse bias (slides 45 to 48). */
  F.s2a_widths = function () {
    var W = 640, H = 330, s = '';
    [['zero bias', 46, 'ℰ_0', 'W_0', 0], ['forward bias', 24, 'ℰ_0 − ℰ_{ext}', 'thinner', 1], ['reverse bias', 74, 'ℰ_0 + ℰ_{ext}', 'wider', 2]].forEach(function (r, k) {
      var y = 24 + k * 102, xj = 360, xa = 150, xb = 570, hw = r[1];
      s += K.g(k + 1, K.text(xa - 10, y + 30, r[0], { a: 'end', c: 'tb' }) + K.rect(xa, y, xj - hw - xa, 50, 'f-p') + K.rect(xj + hw, y, xb - xj - hw, 50, 'f-n') +
        K.rect(xj - hw, y, 2 * hw, 50, 'f-dep') + K.rect(xa, y, xb - xa, 50, 'th') +
        K.arrow(xj + hw, y + 64, xj - hw, y + 64, 'gn') + K.text(xj + hw + 8, y + 69, r[2], { c: 'tgn' }) + K.text(xj - hw - 8, y + 69, r[3], { a: 'end', c: 'tpu' }));
    });
    return K.svg(W, H, s, { label: 'Depletion width at zero, forward and reverse bias' });
  };

  /* 2.4 widget: bias slider with barrier, width and four flow arrows. */
  Wd.s2a_bias = function (host) {
    var V0 = kT * Math.log(1e17 * 1e16 / (NI * NI));
    K.widget(host, {
      controls: [{ id: 'v', type: 'range', label: 'Voltage on p (n at 0 V)', min: -1, max: 0.6, step: 0.1, value: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' V'; } }],
      draw: function (st) {
        var V = Math.round(st.v * 10) / 10, band = F.s2a_bias({ V: V, h: 340, flows: false });
        var dif = Math.max(2, Math.min(230, 40 * Math.exp(V / 0.06))), dr = 40, s = '', y;
        var rows = [['electron diffusion (n → p)', dif, -1, 'bl', 'tbl'], ['electron drift (p → n)', dr, 1, 'bl', 'tbl'], ['hole diffusion (p → n)', dif, 1, 'rd', 'trd'], ['hole drift (n → p)', dr, -1, 'rd', 'trd']];
        rows.forEach(function (r, k) {
          y = 22 + k * 28; var c = 380;
          s += K.text(250, y + 5, r[0], { a: 'end', c: r[4] + ' sm' });
          s += r[1] < 4 ? K.text(c, y + 5, 'almost none', { a: 'middle', c: 'tm sm' }) : r[2] > 0 ? K.arrow(c - r[1] / 2, y, c + r[1] / 2, y, r[3]) : K.arrow(c + r[1] / 2, y, c - r[1] / 2, y, r[3]);
        });
        return band + K.svg(640, 122, s, { label: 'Particle flows across the junction' });
      },
      readout: function (st) {
        var V = Math.round(st.v * 10) / 10, B = V0 - V, w = Math.sqrt(Math.max(B, 0.02) / V0);
        var mode = V > 0 ? '**Forward bias.** ' : V < 0 ? '**Reverse bias.** ' : '**Zero bias.** ';
        var tail = V > 0 ? 'Diffusion wins: a **large** current flows p → n.' : V < 0 ? 'Diffusion is blocked. Only minority carriers drift: a **tiny** current.' : 'Drift cancels diffusion: no current.';
        return mode + 'Barrier $= ' + B.toFixed(2) + '$ eV (it was $eV_0 = ' + V0.toFixed(2) + '$ eV). Depletion width $\\approx ' + w.toFixed(2) + '\\times W_0$. ' + tail;
      }
    });
  };

  /* ================= Lesson 2.2: metal on silicon ================= */

  function msPsi0(type, rel) { return type === 'n' ? (rel === '<' ? 0.15 : -0.45) : (rel === '>' ? -0.15 : 0.45); }
  function msOhmic(type, rel) { return (type === 'n' && rel === '<') || (type === 'p' && rel === '>'); }
  F.s2a_msOhmic = msOhmic;

  /* One metal | semiconductor contact.  o: {type:'n'|'p', rel:'<'|'>', V (volts on the metal), w, h, verdict:true, tag:'name text', extra(B,G)} */
  F.s2a_ms = function (o) {
    o = o || {}; var t = o.type || 'n', rel = o.rel || '>', V = o.V || 0, ps0 = msPsi0(t, rel), psi = ps0 + V, ohm = msOhmic(t, rel);
    if (!ohm && psi * ps0 <= 0.0009) psi = ps0 > 0 ? 0.03 : -0.03;
    var W = o.w || 330, H = o.h || 280;
    return K.surface({ type: t, N: 1e16, psi: psi, VG: V, w: W, h: H, metalW: o.metalW || 80, padR: 44, top: 48, show: { surfaceCarriers: ohm, carriers: o.carriers !== false },
      names: ['metal', '', o.tag || (t + '-Si, φ_m ' + rel + ' φ_s')] }, function (B, G) {
      var out = '';
      if (o.verdict !== false) out += K.text(G.x1 + 36, G.H - 8, ohm ? 'ohmic: ' + (t === 'n' ? 'electrons' : 'holes') + ' pile up' : 'Schottky: majority carriers depleted', { a: 'end', c: 'nt' });
      if (Math.abs(V) > 0.001) out += B.gap(G.xm1 - 12, Math.min(G.efm, 0), Math.max(G.efm, 0), V > 0 ? 'eV' : 'e|V|', { side: 'l' }) + K.line(G.xm1 - 22, B.Y(0), G.xs, B.Y(0), 'gd');
      if (o.eg) { var gx = G.x1 - 24, ym = (B.Y(G.ecB) + B.Y(G.evB)) / 2; out += K.darrow(gx, B.Y(G.ecB), gx, B.Y(G.evB), 'pu') + K.text(gx - 7, ym - 12, 'E_G', { a: 'end', c: 'tpu' }); }
      if (o.extra) out += o.extra(B, G) || '';
      return out;
    });
  };

  /* Metal and semiconductor before contact, against E_vac.  o: {type:'n'|'p'} with phi_m > phi_s. */
  F.s2a_msBefore = function (o) {
    o = o || {}; var p = o.type === 'p', W = 330, H = 300, yv = 52, ec = 128, ppe = 112, ev = ec + 1.12 * ppe, s = '';
    var efs = p ? ev - 0.21 * ppe : ec + 0.21 * ppe, efm = efs + (p ? 0.22 : 0.34) * ppe, xm0 = 40, xm1 = 140, xs0 = 180, xs1 = 290;
    s += K.text(W / 2, 20, 'before contact', { a: 'middle', c: 'tb' });
    s += K.line(xm0, yv, xs1, yv, 'k') + K.text(xm0 - 4, yv - 8, 'E_{vac}', { c: 'tb' });
    s += K.rect(xm0, efm, xm1 - xm0, H - 22 - efm, 'f-metalfill') + K.line(xm0, efm, xm1, efm, 'ef') + K.text(xm0 + 4, efm + 18, 'E_{Fm}', { c: 'tb' });
    s += K.text((xm0 + xm1) / 2, H - 4, 'metal', { a: 'middle', c: 'tb' }) + K.text((xs0 + xs1) / 2, H - 4, p ? 'p-Si' : 'n-Si', { a: 'middle', c: 'tb' });
    s += K.line(xs0, ec, xs1, ec) + K.line(xs0, ev, xs1, ev) + K.line(xs0, efs, xs1, efs, 'ef');
    s += K.text(xs1 + 6, ec + 5, 'E_C') + K.text(xs1 + 6, ev + (p ? 9 : 5), 'E_V') + K.text(xs1 + 6, efs + (p ? -5 : 9), 'E_F', { c: 'tb' });
    s += K.arrow(xm1 - 24, yv, xm1 - 24, efm, 'pu') + K.text(xm1 - 30, (yv + efm) / 2, 'φ_m', { a: 'end', c: 'tpu' });
    s += K.arrow(xs0 + 22, yv, xs0 + 22, efs, 'pu') + K.text(xs0 + 28, (yv + ec) / 2, 'φ_s', { c: 'tpu' });
    return K.svg(W, H, s, { label: 'Metal and semiconductor before contact' });
  };

  /* 2.2 card 1: metal on n-Si with phi_m > phi_s, before and after (build-up across both). */
  F.s2a_msStory = function () {
    var before = F.s2a_msBefore({ type: 'n' }).replace('<svg ', '<svg ');
    var after = K.surface({ type: 'n', N: 1e16, psi: -0.34, w: 340, h: 300, metalW: 80, padR: 44, top: 96, names: ['metal', '', 'n-Si'], show: { carriers: false },
      s: { metal: 3, bands: 3, ei: 3, ef: 3, depl: 2, names: 2 } }, function (B, G) {
      var out = '', i, ch = '';
      for (i = 0; i < 3; i++) ch += K.ion(G.xs + 14 + i * 20, 80, '+') + K.el(G.xm1 - 10 - i * 14, 80);
      out += K.g(2, ch + K.arrow(G.xs + 110, 56, G.xs + 6, 56, 'bl') + K.text(G.xs + 116, 61, 'e^− into metal', { c: 'tbl sm' }));
      out += K.g(3, K.line(G.xs, B.Y(G.ecB + 0.34), G.x1, B.Y(G.ecB + 0.34), 'gd') + B.gap(G.x1 - 14, G.ecB, G.ecB + 0.34, 'e(φ_m − φ_s)', { side: 'l' }));
      out += K.g(3, K.text(G.x1 + 36, G.H - 8, 'bands bend up: a barrier', { a: 'end', c: 'nt' }));
      return out;
    });
    return K.pair(K.g(0, before), after);
  };

  /* Four cases. */
  F.s2a_four = function (o) {
    o = o || {}; var st = o.steps !== false;
    var cases = [['n', '<'], ['n', '>'], ['p', '>'], ['p', '<']];
    return K.pair.apply(null, cases.map(function (c, k) {
      var svg = F.s2a_ms({ type: c[0], rel: c[1], w: 330, h: 270 });
      return st ? svg.replace(/(<svg[^>]*>)([\s\S]*)(<\/svg>)$/, function (m, a, b, z) { return a + '<g data-s="' + (k + 1) + '">' + b + '</g>' + z; }) : svg;
    }));
  };

  /* Schottky contact (n-Si) under forward and reverse bias. */
  F.s2a_schBias = function (o) {
    o = o || {}; var st = o.steps !== false;
    var fwd = F.s2a_ms({ type: 'n', rel: '>', V: 0.25, w: 330, h: 280, tag: 'forward: metal +', verdict: false, extra: function (B, G) {
      var y = B.Y(G.ec(G.xs + G.d + 20)) - 12;
      return K.arrow(G.xs + G.d + 40, y, G.xs + 6, y, 'bl') + K.text(G.x1 + 36, G.H - 8, 'barrier lower: electrons flow', { a: 'end', c: 'nt' });
    } });
    var rev = F.s2a_ms({ type: 'n', rel: '>', V: -0.3, w: 330, h: 280, tag: 'reverse: metal −', verdict: false, extra: function (B, G) {
      return K.text(G.x1 + 36, G.H - 8, 'barrier higher: almost no current', { a: 'end', c: 'nt' });
    } });
    function wrap(svg, k) { return st ? svg.replace(/(<svg[^>]*>)([\s\S]*)(<\/svg>)$/, function (m, a, b, z) { return a + '<g data-s="' + k + '">' + b + '</g>' + z; }) : svg; }
    return K.pair(wrap(fwd, 1), wrap(rev, 2));
  };

  /* I-V curves: ohmic and Schottky. */
  F.s2a_iv = function (o) {
    o = o || {}; var st = o.steps !== false;
    function plot(kind) {
      var P = K.plot({ x: 40, y: 56, w: 240, h: 160, xr: [-1, 1], yr: [-1, 1], xl: 'V', yl: 'I' });
      if (kind === 'o') P.curve(function (v) { return 0.8 * v; }, -1, 1, 'kk');
      else P.curve(function (v) { return 0.01 * (Math.exp(v / 0.13) - 1); }, -1, 0.6, 'kk');
      P.text(kind === 'o' ? -0.1 : 1, kind === 'o' ? 0.6 : -0.55, kind === 'o' ? 'straight line: V = IR' : 'current one way only', { a: 'end', c: 'nt' });
      return K.text(160, 18, kind === 'o' ? 'Ohmic contact' : 'Schottky contact', { a: 'middle', c: 'tb' }) + P.out();
    }
    return K.pair(K.svg(320, 262, K.g(st ? 1 : 0, plot('o')), { label: 'Ohmic I-V' }), K.svg(320, 262, K.g(st ? 2 : 0, plot('s')), { label: 'Schottky I-V' }));
  };

  /* Tutorial 2 Q6 b and c: p-Si ohmic contact with a voltage on the metal. */
  F.s2a_q6 = function (o) {
    var V = o.V;
    return F.s2a_ms({ type: 'p', rel: '>', V: V, w: 420, h: 300, metalW: 100, carriers: false, eg: true, tag: V < 0 ? 'metal −, p-Si +' : 'metal +, p-Si −', verdict: false, extra: function (B, G) {
      var out = '', y = B.Y(G.evB) + 14, xa = G.xs + 8, xb = G.x1 - 20;
      out += V < 0 ? K.ho(xb + 8, y) + K.arrow(xb, y, xa, y, 'rd') : K.arrow(xa, y, xb, y, 'rd') + K.ho(xa - 2, y);
      out += K.text(G.x1 + 36, G.H - 6, V < 0 ? 'holes flow into the metal: current flows' : 'holes flow out of the metal: current flows', { a: 'end', c: 'nt' });
      return out;
    } });
  };

  /* 2.2 widget: pick the type and the work function relation, add a voltage, name the contact. */
  Wd.s2a_ms = function (host) {
    K.widget(host, {
      controls: [
        { id: 't', type: 'choice', label: 'Silicon', options: [['n', 'n-type'], ['p', 'p-type']], value: 'n' },
        { id: 'r', type: 'choice', label: 'Work functions', options: [['>', '$\\phi_m > \\phi_s$'], ['<', '$\\phi_m < \\phi_s$']], value: '>' },
        { id: 'v', type: 'range', label: 'Voltage on the metal', min: -0.4, max: 0.4, step: 0.1, value: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' V'; } }],
      draw: function (st) {
        var V = Math.round(st.v * 10) / 10, ohm = msOhmic(st.t, st.r), ps0 = msPsi0(st.t, st.r);
        var band = F.s2a_ms({ type: st.t, rel: st.r, V: V, w: 420, h: 300, metalW: 90, verdict: false }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
        var P = K.plot({ x: 460, y: 60, w: 150, h: 180, xr: [-0.5, 0.5], yr: [-1, 1], xl: 'V on metal', yl: 'I' }), fwdSign = ps0 < 0 ? 1 : -1;
        var Ifn = ohm ? function (v) { return 1.8 * v; } : function (v) { return Math.max(-0.05, 0.01 * (Math.exp(fwdSign * v / 0.07) - 1)) * fwdSign; };
        if (ohm) P.curve(Ifn, -0.5, 0.5, 'kk'); else P.curve(Ifn, fwdSign > 0 ? -0.5 : -0.32, fwdSign > 0 ? 0.32 : 0.5, 'kk');
        P.dot(V, Math.max(-1.05, Math.min(1.05, Ifn(V))));
        return K.svg(640, 300, band + P.out(), { label: 'Contact band diagram and its current against voltage' });
      },
      readout: function (st) {
        var V = Math.round(st.v * 10) / 10, ohm = msOhmic(st.t, st.r), ps0 = msPsi0(st.t, st.r), maj = st.t === 'n' ? 'electrons' : 'holes';
        var flow = st.r === '>' ? 'Electrons flow from the Si into the metal.' : 'Electrons flow from the metal into the Si.';
        if (ohm) return flow + ' The majority carriers (' + maj + ') **pile up** at the junction: **ohmic contact**. Current flows both ways.';
        var fw = (ps0 < 0 && V > 0) || (ps0 > 0 && V < 0);
        return flow + ' The majority carriers (' + maj + ') are **depleted**: a barrier, so a **Schottky contact**. ' + (V === 0 ? 'Move the slider.' : fw ? 'This is **forward** bias: the barrier drops and current flows.' : '**Reverse** bias: the barrier grows, almost no current.');
      }
    });
  };
})();
