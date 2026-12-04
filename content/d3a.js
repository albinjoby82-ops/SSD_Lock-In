/* Stage 3, first half: figures and widgets for lessons 3.1 to 3.4 (MOSFET structure, MOS capacitor, C-V, switching on). */
(function () {
  var F = SSD.figs, Wd = SSD.widgets;
  var FIELD = 'ℰ';                                   // script E for electric field, as on the slides
  var NA = 1e16, TOX = 50e-7;                              // MOS pictures: p-Si 1e16 cm^-3, 50 nm oxide (reader fig. 2) so the oxide drop is visible

  /* ================= Lesson 3.2: the MOS capacitor ================= */

  /* Before contact: metal, oxide and p-Si drawn apart, all measured down from the vacuum level (slide 8).
     o: {phim} metal work function in eV (default equal to the Si one: flat band). */
  F.s3a_apart = function (o) {
    o = o || {};
    var W = 640, H = 410, B = K.band({ yTop: 58, eTop: 0, ppe: 46 }), s = '';
    var chiSi = 4.05, ecS = -chiSi, evS = ecS - 1.12, efS = evS + 0.2, phiS = -efS;
    var phim = o.phim || phiS, efm = -phim, ecO = -0.95, evO = -7.0;
    var m0 = 56, m1 = 176, o0 = 268, o1 = 348, s0 = 440, s1 = 560;
    s += K.g(o.s1 || 1, B.level(0, 20, W - 20, 'gd') + K.text(W - 20, B.Y(0) - 8, 'E_{vac}', { a: 'end', c: 'tb' }));
    // metal
    s += K.g(o.s1 || 1, K.rect(m0, 12, m1 - m0, 24, 'f-metal') + K.text((m0 + m1) / 2, 29, 'metal', { a: 'middle', c: 'tb' }) +
      K.rect(m0, B.Y(efm), m1 - m0, H - 10 - B.Y(efm), 'f-metalfill') + B.level(efm, m0, m1, 'ef') + B.label(m0 - 6, efm, 'E_{Fm}', { a: 'end', c: 'tb' }) +
      B.gap(m0 + 30, 0, efm, 'eφ_m', {}));
    // oxide
    s += K.g(o.s2 || 2, K.rect(o0, 12, o1 - o0, 24, 'f-ox') + K.text((o0 + o1) / 2, 29, 'oxide', { a: 'middle', c: 'tb' }) +
      K.rect(o0, B.Y(ecO), o1 - o0, B.Y(evO) - B.Y(ecO), 'f-oxband') + B.level(ecO, o0, o1) + B.level(evO, o0, o1) +
      B.label(o1 + 6, ecO - 0.05, 'E_{cox}') + B.label(o1 + 6, evO, 'E_{vox}') + B.gap(o0 + 24, 0, ecO, '', {}) + K.text(o0 + 32, B.Y(ecO / 2) + 5, 'eχ_{SiO2}', { c: 'tpu sm' }) +
      K.note(o0 + 40, B.Y(-4.2), 'huge gap:\nan insulator', { a: 'middle' }));
    // p-type silicon
    s += K.g(o.s3 || 3, K.rect(s0, 12, s1 - s0, 24, 'f-p') + K.text((s0 + s1) / 2, 29, 'p-type Si', { a: 'middle', c: 'tb' }) +
      B.level(ecS, s0, s1) + B.level(evS, s0, s1) + B.level(efS, s0, s1, 'ef') +
      B.label(s1 + 6, ecS, 'E_{cSi}') + K.text(s1 + 6, B.Y(efS) - 3, 'E_{FSi}', { c: 'tb' }) + K.text(s1 + 6, B.Y(evS) + 15, 'E_{vSi}') +
      B.gap(s0 + 24, 0, ecS, 'eχ_{Si}', {}) + B.gap(s0 + 96, 0, efS, 'eφ_{Si}', {}) +
      B.hos(function () { return evS; }, s0 + 10, s0 + 90, 3));
    // flat band
    if (Math.abs(phim - phiS) < 0.01) s += K.g(o.s4 || 4, K.line(m1, B.Y(efm), s0, B.Y(efS), 'gd') +
      K.note(W / 2 + 60, H - 8, 'φ_m = φ_{Si}: the two Fermi levels already line up', { a: 'middle', to: [408, B.Y(efm) + 3], from: [408, H - 24] }));
    return K.svg(W, H, s, { label: 'Metal, oxide and p-type silicon before contact, measured from the vacuum level' });
  };

  /* The MOS band diagram, gate to bulk, for one gate voltage.
     o: {VG, w, h, tox, field:true, gap:true, labels:true, ei:false, thr:false (threshold markers), s:{...} steps, notes(B,G)} */
  F.s3a_mosBand = function (o) {
    o = o || {};
    var VG = o.VG != null ? o.VG : 0, m = K.mosSolve({ VG: VG, NA: NA, tox: o.tox || TOX });
    var W = o.w || 640, H = o.h || 340, S = o.s || {};
    return K.surface({ type: 'p', N: NA, ox: true, psi: m.psi, VG: VG, vox: m.vox, w: W, h: H, padL: o.padL || 92, padR: 66, metalW: o.metalW || 100, oxW: 64, top: 62,
      names: ['metal', 'oxide', 'p-type Si'], efName: ' ', show: { ei: !!o.ei, labels: false, carriers: o.carriers !== false }, s: S.k || {} }, function (B, G) {
      var s = '', y0 = B.Y(0), xm = G.xm1 - 18;
      var cS = G.ec(G.xs) + 0.75, vS = G.ev(G.xs) - 0.75, cM = cS - m.vox, vM = vS - m.vox;
      // labels, lecturer names
      if (o.labels !== false) {
        var yc = Math.max(B.Y(cM), B.Y(cS)) + 18, yv = Math.min(B.Y(vM), B.Y(vS)) - 6;
        if (yv - yc < 18) yv = Math.max(B.Y(vM), B.Y(vS)) + 18;
        s += K.g(S.lab || 0, B.label(G.x1 + 7, G.ecB, 'E_{cSi}') + K.text(G.x1 + 7, y0 - 3, 'E_{FSi}', { c: 'tb' }) + K.text(G.x1 + 7, B.Y(G.evB) + 15, 'E_{vSi}') +
          K.text((G.xo0 + G.xo1) / 2, yc, 'E_{cox}', { a: 'middle' }) + K.text((G.xo0 + G.xo1) / 2, yv, 'E_{vox}', { a: 'middle' }) +
          (o.ei ? B.label(G.x1 + 7, G.eiB, 'E_i', { c: 'tm' }) : ''));
      }
      // eV_G between the two Fermi levels
      if (o.gap !== false && Math.abs(VG) > 0.05) {
        s += K.g(S.gap || 0, K.line(G.xm0, y0, G.xm1, y0, 'gd') + B.gap(xm, 0, G.efm, 'eV_G', { side: 'l' }));
      }
      // electric field in the oxide: points uphill
      if (o.field !== false && Math.abs(m.vox) > 0.05) {
        var right = m.vox > 0, ya = 50;
        s += K.g(S.field || 0, (right ? K.arrow(G.xo0 - 16, ya, G.xo1 + 22, ya, 'gn') : K.arrow(G.xo1 + 22, ya, G.xo0 - 16, ya, 'gn')) +
          K.text(right ? G.xo1 + 28 : G.xo0 - 22, ya + 5, FIELD, { c: 'tgn', a: right ? 'start' : 'end' }));
      }
      if (o.thr) {
        var esurf = G.ec(G.xs), xb = G.x1 - 34;
        s += K.g(S.thr || 0, B.gap(G.xs + 30, 0, esurf, '', {}) + B.gap(xb, G.evB, 0, '', {}) +
          K.note(xb + 4, B.Y(G.evB) + 52, 'this gap = the gap at the surface', { a: 'end', to: [xb - 2, B.Y(G.evB / 2)], from: [xb - 20, B.Y(G.evB) + 40] }));
      }
      if (o.notes) s += o.notes(B, G, m);
      return s;
    });
  };

  /* Charge picture under the band diagram: metal | oxide | p-Si strip with the charges (slides 9 to 12).
     mode: 'acc' | 'dep' | 'inv'.  Geometry matches F.s3a_mosBand defaults. */
  F.s3a_charges = function (mode, o) {
    o = o || {};
    var W = 640, H = 92, xm0 = o.xm0 || 92, xm1 = xm0 + (o.metalW || 100), xo1 = xm1 + 64, x1 = W - 66, y0 = 14, h = 50, s = '';
    var d = mode === 'acc' ? 0 : mode === 'dep' ? 70 : 110, k;
    s += K.rect(xm0, y0, xm1 - xm0, h, 'f-metal') + K.rect(xm1, y0, xo1 - xm1, h, 'f-ox') + K.rect(xo1, y0, x1 - xo1, h, 'f-p');
    if (d) s += K.rect(xo1, y0, d, h, 'f-dep');
    var sign = mode === 'acc' ? '−' : '+', nm = mode === 'inv' ? 3 : 2;
    for (k = 0; k < nm; k++) s += K.text(xm1 - 10, y0 + 17 + k * (h - 22) / (nm - 1), sign, { a: 'middle', c: 'tb ' + (mode === 'acc' ? 'tbl' : 'trd') });
    if (mode === 'acc') for (k = 0; k < 4; k++) s += K.ho(xo1 + 8 + (k % 2) * 11, y0 + 12 + Math.floor(k / 2) * 26);
    if (d) { var cols = Math.floor((d - (mode === 'inv' ? 32 : 14)) / 18) + 1; for (k = 0; k < cols * 2; k++) s += K.ion(xo1 + (mode === 'inv' ? 32 : 14) + (k % cols) * 18, y0 + 14 + Math.floor(k / cols) * 22, '-'); }
    if (mode === 'inv') for (k = 0; k < 4; k++) s += K.el(xo1 + 7 + (k % 2) * 10, y0 + 12 + Math.floor(k / 2) * 26);
    for (k = 0; k < 4; k++) s += K.ho(xo1 + Math.max(d, 30) + 22 + k * 34, y0 + 16 + (k % 2) * 18);
    var txt = mode === 'acc' ? 'holes pile up at the surface' : mode === 'dep' ? 'holes pushed away: fixed − ions left (width d)' : 'electron layer + widest depletion (d_{max})';
    s += K.text(W / 2, H - 8, txt, { a: 'middle', c: 'nt' });
    return '<div>' + K.svg(W, H, s, { label: 'Charges in the MOS capacitor' }) + '</div>';
  };

  var MODE = { acc: -1.2, dep: 0.7, inv: 2.2 };
  function modeFig(mode, o) {
    o = o || {};
    var nt = o.notes, opt = Object.assign({ VG: MODE[mode], s: { k: { carriers: 3, depl: 3 }, gap: 1, field: 2, thr: 3 } }, o);
    opt.notes = nt ? function (B, G, m) { return K.g(3, nt(B, G, m)); } : null;
    return function () { return '<div>' + F.s3a_mosBand(opt) + '</div>' + (o.noStrip ? '' : '<div data-s="3">' + F.s3a_charges(mode) + '</div>'); };
  }

  /* Recipe card: the depletion case built up in 5 steps. */
  F.s3a_recipe = function () {
    return F.s3a_mosBand({ VG: MODE.dep, h: 350, s: { k: { names: 1, bands: 1, ei: 1, ef: 1, metal: 2, oxide: 3, depl: 4, carriers: 4 }, lab: 1, gap: 2, field: 3 },
      notes: function (B, G) {
        return K.g(1, K.note(G.x1 - 10, G.H - 8, '1: bulk far away: flat, E_F low', { a: 'end', to: [G.x1 - 60, B.Y(0) + 4], from: [G.x1 - 80, G.H - 22] })) +
          K.g(2, K.note(G.xm0 + 4, B.Y(G.efm) + 40, '2: + gate:\nE_{Fm} down', { to: [G.xm0 + 40, B.Y(G.efm) + 2], from: [G.xm0 + 40, B.Y(G.efm) + 22] })) +
          K.g(3, K.note(G.xo0 + 30, 82, '3: oxide tilts', { a: 'middle' })) +
          K.g(4, K.note(G.xs + G.d + 30, B.Y(G.ecB) - 34, '4: bend only near the surface', { to: [G.xs + G.d * 0.4, B.Y(G.ec(G.xs + G.d * 0.4)) - 4], from: [G.xs + G.d + 26, B.Y(G.ecB) - 38] }));
      } });
  };

  F.s3a_acc = modeFig('acc', { notes: function (B, G) {
    return K.note(G.xs + 60, B.Y(G.evB) + 52, 'bands bend UP: E_V comes close to E_F', { to: [G.xs + 8, B.Y(G.ev(G.xs)) + 6], from: [G.xs + 56, B.Y(G.evB) + 40] });
  } });
  F.s3a_dep = modeFig('dep', { notes: function (B, G) {
    return K.note(G.xs + G.d + 24, B.Y(G.ecB) - 34, 'bands bend DOWN:\nE_V moves away from E_F', { to: [G.xs + G.d * 0.4, B.Y(G.ec(G.xs + G.d * 0.4)) - 4], from: [G.xs + G.d + 20, B.Y(G.ecB) - 38] });
  } });
  F.s3a_inv = modeFig('inv', { thr: true, notes: function (B, G) {
    return K.note(G.xs + G.d + 20, B.Y(G.ecB) - 34, 'electrons at the surface:\nan n-type layer', { to: [G.xs + 22, B.Y(G.ec(G.xs)) - 20], from: [G.xs + G.d + 16, B.Y(G.ecB) - 40] });
  } });

  /* Threshold, silicon only (reader fig. 7): E_i bends down by 2 e phi_F. */
  F.s3a_thr = function () {
    var W = 640, H = 350, B = K.band({ yTop: 62, eTop: 0.95, ppe: 120 }), s = '', x0 = 90, x1 = 560, d = 190, pf = 0.35;
    var ei = function (x) { return x < x0 + d ? pf - 2 * pf * Math.pow(1 - (x - x0) / d, 2) : pf; };
    var ec = function (x) { return ei(x) + 0.56; }, ev = function (x) { return ei(x) - 0.56; };
    s += K.rect(x0, 12, x1 - x0, 24, 'f-p') + K.text((x0 + x1) / 2, 29, 'p-type Si, at threshold', { a: 'middle', c: 'tb' });
    s += K.rect(x0, 40, d, H - 46, 'f-dep') + K.line(x0, 40, x0, H - 6, 'th') + K.text(x0 - 6, 56, 'oxide\nside', { a: 'end', c: 'tm sm' });
    s += B.fn(ec, x0, x1) + B.fn(ev, x0, x1) + K.g(1, B.fn(ei, x0, x1, 'ei')) + B.level(0, x0, x1, 'ef');
    s += B.label(x1 + 7, ec(x1), 'E_C') + B.label(x1 + 7, ev(x1), 'E_V') + B.label(x1 + 7, 0, 'E_F', { c: 'tb' }) + K.g(1, B.label(x1 + 7, pf, 'E_i', { c: 'tm' }));
    s += K.g(2, B.gap(x1 - 40, 0, pf, 'eφ_F', { side: 'l' }));
    s += K.g(3, K.line(x0 + 4, B.Y(pf), x0 + 70, B.Y(pf), 'gd') + B.gap(x0 + 14, ei(x0), pf, '', {}) + K.text(x0 - 6, B.Y(0) - 4, 'eφ_s =\n2eφ_F', { c: 'tpu', a: 'end' }));
    s += K.g(4, K.note(x1 - 140, H - 28, 'surface E_i is as far below E_F\nas bulk E_i is above it', { a: 'middle', to: [x0 + 10, B.Y(ei(x0)) + 3], from: [x1 - 250, H - 44] }));
    return K.svg(W, H, s, { label: 'Silicon band diagram at threshold: surface potential is twice the Fermi potential' });
  };

  /* Tutorial 3 Q1 figure 1: energy levels before contact, phi_m < phi_s. */
  F.s3a_q1fig = function () { return F.s3a_apart({ phim: 4.55 }); };

  /* Tutorial 3 Q1 at zero bias: phi_m < phi_s, so the surface is already depleted (official answer, first sketch). */
  F.s3a_q1zero = function () {
    var m = K.mosSolve({ VG: 0, NA: NA, tox: TOX, Vfb: -0.42 });
    return K.surface({ type: 'p', N: NA, ox: true, psi: m.psi, VG: 0, vox: m.vox, w: 640, h: 330, padL: 92, padR: 66, metalW: 100, oxW: 64, top: 62, efName: ' ', show: { labels: false, ei: false } }, function (B, G) {
      return B.label(G.x1 + 7, G.ecB, 'E_{cSi}') + K.text(G.x1 + 7, B.Y(0) - 3, 'E_{FSi}', { c: 'tb' }) + K.text(G.x1 + 7, B.Y(G.evB) + 15, 'E_{vSi}') +
        K.text(G.x1, G.H - 8, 'V = 0, but the bands already bend down', { a: 'end', c: 'nt' }) +
        K.arrow(G.xo0 - 16, 50, G.xo1 + 22, 50, 'gn') + K.text(G.xo1 + 28, 55, FIELD + ' (internal)', { c: 'tgn' });
    });
  };

  /* Widget: gate voltage slider names the mode. */
  Wd.s3a_mos = function (host) {
    var m0 = K.mosSolve({ VG: 0, NA: NA, tox: TOX });
    K.widget(host, {
      controls: [{ id: 'v', type: 'range', label: 'Gate voltage $V_G$', min: -2, max: 3, step: 0.1, value: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' V'; } },
        { id: 'ch', type: 'toggle', label: 'Show the charges', value: true }],
      draw: function (st) {
        var v = Math.abs(st.v) < 0.05 ? 0 : st.v, m = K.mosSolve({ VG: v, NA: NA, tox: TOX });
        var mode = m.mode === 'accumulation' ? 'acc' : m.mode === 'depletion' ? 'dep' : m.mode === 'inversion' ? 'inv' : '';
        var t = { acc: 'ACCUMULATION', dep: 'DEPLETION', inv: 'INVERSION' }[mode] || 'FLAT BAND';
        return '<div>' + F.s3a_mosBand({ VG: v, h: 330, thr: mode === 'inv', notes: function (B, G) { return K.text(G.W - 8, 56, t, { a: 'end', c: 'tb lg' }); } }) + '</div>' + (st.ch && mode ? F.s3a_charges(mode) : '');
      },
      readout: function (st) {
        var v = Math.abs(st.v) < 0.05 ? 0 : st.v, m = K.mosSolve({ VG: v, NA: NA, tox: TOX });
        var th = 'Threshold here: $V_{th} = ' + m0.Vth.toFixed(2) + '$ V.';
        if (m.mode === 'flat band') return '**Flat band.** No voltage, $\\phi_m = \\phi_{Si}$: nothing bends. ' + th;
        if (m.mode === 'accumulation') return '**Accumulation.** Gate negative: $E_{Fm}$ moves **up**. Holes are pulled to the surface. ' + th;
        if (m.mode === 'depletion') return '**Depletion.** Gate positive: holes pushed away. Depletion width $d = ' + Math.round(m.d * 1e7) + '$ nm. ' + th;
        return '**Inversion.** $V_G \\ge V_{th}$: the surface is n-type. $d$ stuck at $d_{max} = ' + Math.round(m.dmax * 1e7) + '$ nm. Extra voltage now drops across the oxide.';
      }
    });
  };

  /* ================= Lesson 3.4: source to drain ================= */

  /* Band diagram from source to drain along the surface (slides 15, 16, 20 to 22; reader figs 9, 11).
     Drawn in the n-channel frame and flipped for p-channel.
     o: {type:'n'|'p', phi: channel E_F - E_i in eV (n-frame: - = p-type channel, + = inverted), vds: |V_DS| in V,
         ghost: phi of a grey comparison channel, w, h, s:{names, ef, bands, carriers, barrier, field, ghost}, bl: barrier label, notes(B,G)} */
  F.s3a_sd = function (o) {
    o = o || {};
    var W = o.w || 640, H = o.h || 330, sg = o.type === 'p' ? -1 : 1, S = o.s || {}, vds = o.vds || 0, phi = o.phi != null ? o.phi : -0.35;
    var split = vds > 0.02, x0 = o.padL || 70, x1 = W - (o.padR || (split ? 112 : 70)), xa = x0 + (x1 - x0) * 0.27, xb = x1 - (x1 - x0) * 0.27, wj = 16, cnt = 0.04, eg = K.Eg;
    function sm(u) { return u <= -1 ? 0 : u >= 1 ? 1 : (1 - Math.cos(Math.PI * (u + 1) / 2)) / 2; }
    function mk(ph) {
      var on = ph > 0.05, D = 0.56 - ph;
      var C = function (x) { return D - (on ? vds * clampx((x - xa) / (xb - xa)) : 0); };
      return function (x) { var t1 = sm((x - xa) / wj), t2 = sm((x - xb) / wj); return cnt * (1 - t1) + C(x) * t1 * (1 - t2) + (cnt - vds) * t2; };
    }
    function clampx(u) { return Math.max(0, Math.min(1, u)); }
    var ec = mk(phi), ev = function (x) { return ec(x) - eg; }, on = phi > 0.05;
    var top = Math.max(0.6 - Math.min(phi, o.ghost != null ? o.ghost : phi), cnt) + (sg > 0 ? 0.3 : 0.12), bot = cnt - vds - eg - (sg > 0 ? 0.12 : 0.3);
    var eT = sg > 0 ? top : -bot, eB = sg > 0 ? bot : -top;
    var ppe = Math.min(140, (H - 54 - 40) / (eT - eB)), B = K.band({ yTop: 50, eTop: eT, ppe: ppe });
    function Y(E) { return B.Y(sg * E); }
    function curve(fn, xa_, xb_, cls) { var d = '', x; for (x = xa_; x < xb_; x += 2) d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + Y(fn(x)).toFixed(1); return K.path(d + 'L' + xb_ + ' ' + Y(fn(xb_)).toFixed(1), cls); }
    var p = sg < 0, nC = p ? 'E_V' : 'E_C', nV = p ? 'E_C' : 'E_V', out = '';
    var chT = on ? (p ? 'p' : 'n') : (p ? 'n' : 'p'), plus = p ? 'p^+' : 'n^+';
    var names = o.names || [plus + ' source', chT + ' channel', plus + ' drain'];
    out += K.g(S.names || 0, K.rect(x0, 12, xa - x0, 24, p ? 'f-p' : 'f-n') + K.rect(xa, 12, xb - xa, 24, chT === 'n' ? 'f-n' : 'f-p') + K.rect(xb, 12, x1 - xb, 24, p ? 'f-p' : 'f-n') +
      K.text((x0 + xa) / 2, 29, names[0], { a: 'middle', c: 'tb' }) + K.text((xa + xb) / 2, 29, names[1], { a: 'middle', c: 'tb' }) + K.text((xb + x1) / 2, 29, names[2], { a: 'middle', c: 'tb' }) +
      K.line(xa, 40, xa, H - 6, 'gd') + K.line(xb, 40, xb, H - 6, 'gd'));
    if (o.ghost != null) { var gh = mk(o.ghost); out += K.g(S.ghost || 0, curve(gh, x0, x1, 'gd') + curve(function (x) { return gh(x) - eg; }, x0, x1, 'gd')); }
    out += K.g(S.bands || 0, curve(ec, x0, x1, 'k') + curve(ev, x0, x1, 'k'));
    // Fermi levels: source, channel (flat when off: body tied to source; tilted when on), drain
    var efc = on ? K.line(xa, Y(0), xb, Y(-vds), 'ef') : K.line(xa, Y(0), xb, Y(0), 'ef');
    out += K.g(S.ef || 0, K.line(x0, Y(0), xa, Y(0), 'ef') + efc + K.line(xb, Y(-vds), x1, Y(-vds), 'ef'));
    // labels
    function lab(x, a, list) {
      list.sort(function (u, v) { return Y(u[0]) - Y(v[0]); });
      var ys = list.map(function (l) { return Y(l[0]) + 5; }), k;
      for (k = 1; k < ys.length; k++) if (ys[k] - ys[k - 1] < 17) ys[k] = ys[k - 1] + 17;
      return list.map(function (l, i) { return K.g(l[2], K.text(x, ys[i], l[1], { a: a, c: l[3] || '' })); }).join('');
    }
    out += lab(x0 - 7, 'end', [[cnt, nC, S.bands || 0], [0, split ? 'E_{FS}' : 'E_F', S.ef || 0, 'tb'], [cnt - eg, nV, S.bands || 0]]);
    if (split) out += lab(x1 + 7, 'start', [[cnt - vds, nC, S.bands || 0], [-vds, 'E_{FD}', S.ef || 0, 'tb'], [cnt - vds - eg, nV, S.bands || 0]]);
    // carriers: n-frame electrons sit just above E_C, holes just below E_V; flipped for p
    function dot(isEl, x, E) { var y = Y(E) - sg * (isEl ? 9 : -9); return (isEl !== p) ? K.el(x, y) : K.ho(x, y); }
    var c = '', i, xx;
    for (i = 0; i < 5; i++) { xx = x0 + 12 + i * (xa - x0 - 40) / 4; c += dot(true, xx, ec(xx)); }
    for (i = 0; i < 4; i++) { xx = xb + 30 + i * (x1 - xb - 46) / 3; c += dot(true, xx, ec(xx)); }
    if (on) for (i = 0; i < 6; i++) { xx = xa + 26 + i * (xb - xa - 52) / 5; c += dot(true, xx, ec(xx)); }
    else for (i = 0; i < 4; i++) { xx = xa + 34 + i * (xb - xa - 68) / 3; c += dot(false, xx, ev(xx)); }
    out += K.g(S.carriers || 0, c);
    // barrier between source and channel
    var bh = ec(xa + wj + 2) - cnt;
    if (split && o.dsLabel !== false) out += K.g(S.ef || 0, K.line(xb, Y(0), x1 + 52, Y(0), 'gd') + K.darrow(x1 + 46, Y(0), x1 + 46, Y(-vds), 'pu') + K.text(x1 + 52, (Y(0) + Y(-vds)) / 2 + 5, p ? 'e|V_{DS}|' : 'eV_{DS}', { c: 'tpu' }));
    if (o.barrier !== false && bh > (o.bl === '' ? 9 : 0.15)) {
      var bx = xa - wj - 10;
      out += K.g(S.barrier || 0, K.line(xa - wj, Y(cnt + bh), xa + wj, Y(cnt + bh), 'gd') + K.line(bx - 4, Y(cnt + bh), xa - wj, Y(cnt + bh), 'gd') +
        K.darrow(bx, Y(cnt), bx, Y(cnt + bh), 'pu') + K.text(bx - 6, (Y(cnt) + Y(cnt + bh)) / 2 + 5 - sg * 0, o.bl != null ? o.bl : 'eV_0', { a: 'end', c: 'tpu' }));
    }
    // field and drift when on with a drain voltage
    if (on && vds > 0.05 && o.field !== false) {
      var xm0 = (xa + xb) / 2, yf = (Y(ec(xm0)) + Y(ev(xm0))) / 2 + 20;
      out += K.g(S.field || 0, (p ? K.arrow(xa + 30, yf, xb - 30, yf, 'gn') : K.arrow(xb - 30, yf, xa + 30, yf, 'gn')) + K.text((xa + xb) / 2, yf - 6, FIELD, { a: 'middle', c: 'tgn' }));
    }
    var G = { x0: x0, x1: x1, xa: xa, xb: xb, ec: ec, ev: ev, Y: Y, sg: sg, on: on, bh: bh, W: W, H: H };
    if (o.notes) out += o.notes(B, G);
    return K.svg(W, H, out, { label: o.label || 'Energy band diagram from source to drain along the channel' });
  };

  var PHI_OFF = -0.35, PHI_ON = 0.42;
  F.s3a_sdOff = function () {
    return F.s3a_sd({ phi: PHI_OFF, s: { names: 1, ef: 1, bands: 2, carriers: 3, barrier: 3 }, notes: function (B, G) {
      return K.g(1, K.note(G.W / 2, G.H - 8, 'no voltage: one flat E_F (Rule 2)', { a: 'middle', to: [G.xa + 60, G.Y(0) + 3], from: [G.xa + 60, G.H - 24] })) +
        K.g(3, K.note(G.xa + 30, G.Y(0.5), 'electrons cannot\nclimb this barrier', { to: [G.xa - 20, G.Y(0.45)], from: [G.xa + 26, G.Y(0.5) - 4] }));
    } });
  };
  F.s3a_sdOffVds = function () {
    return F.s3a_sd({ phi: PHI_OFF, vds: 0.4, s: { ef: 1, carriers: 2, barrier: 2 }, notes: function (B, G) {
      return K.g(2, K.note(G.xa + 30, G.Y(0.5), 'source barrier:\nunchanged', { to: [G.xa - 20, G.Y(0.45)], from: [G.xa + 26, G.Y(0.5) - 4] }));
    } });
  };
  F.s3a_sdGate = function () {
    return F.s3a_sd({ phi: PHI_ON, ghost: PHI_OFF, bl: '', s: { ghost: 1, bands: 2, carriers: 3, barrier: 2 }, notes: function (B, G) {
      return K.g(1, K.note(G.xb - 6, G.Y(0.95) - 6, 'V_{GS} = 0', { a: 'end' })) +
        K.g(2, K.arrow((G.xa + G.xb) / 2, G.Y(0.85), (G.xa + G.xb) / 2, G.Y(0.22), 'og') + K.note((G.xa + G.xb) / 2 + 8, G.Y(0.55), 'gate pulls\nthe bands down')) +
        K.g(3, K.note(G.xa + 80, G.H - 10, 'channel full of electrons: n+ n n+', { a: 'middle', to: [G.xa + 80, G.Y(G.ec(G.xa + 80)) - 16], from: [G.xa + 80, G.H - 26] }));
    } });
  };
  F.s3a_sdOn = function () {
    return F.s3a_sd({ phi: PHI_ON, vds: 0.35, bl: '', s: { ef: 1, field: 2, carriers: 3 }, notes: function (B, G) {
      var xm = (G.xa + G.xb) / 2;
      return K.g(3, K.arrow(G.xa + 40, G.Y(G.ec(G.xa + 40)) - 26, G.xb - 30, G.Y(G.ec(G.xb - 30)) - 26, 'bl') + K.text(xm, G.Y(G.ec(xm)) - 40, 'electrons drift downhill', { a: 'middle', c: 'tbl' }));
    } });
  };
  F.s3a_sdPair = function () {
    var o = { w: 380, h: 300, padL: 46, padR: 30 };
    function cap(t) { return function (B, G) { return K.text(G.W / 2, G.H - 8, t, { a: 'middle', c: 'nt' }); }; }
    return K.pair(F.s3a_sd(Object.assign({ phi: PHI_OFF, names: ['n^+', 'p', 'n^+'], notes: cap('V_{GS} < V_{th}: off') }, o)), F.s3a_sd(Object.assign({ phi: PHI_ON, names: ['n^+', 'n', 'n^+'], bl: '', notes: cap('V_{GS} > V_{th}: on, barrier almost gone') }, o)));
  };
  F.s3a_sdP = function (o) {
    o = o || {};
    return F.s3a_sd({ type: 'p', phi: PHI_ON, vds: 0.35, bl: '', s: o.s || { names: 1, bands: 1, ef: 1, barrier: 2, carriers: 3, field: 3 }, notes: function (B, G) {
      var xm = (G.xa + G.xb) / 2;
      return K.g(3, K.arrow(G.xa + 40, G.Y(G.ec(G.xa + 40)) + 26, G.xb - 30, G.Y(G.ec(G.xb - 30)) + 26, 'rd') + K.text(xm, G.Y(G.ec(xm)) + 50, 'holes float up to the drain', { a: 'middle', c: 'trd' }));
    } });
  };

  /* Widget: V_GS and V_DS on the source-channel-drain band diagram. */
  Wd.s3a_chan = function (host) {
    var m0 = K.mosSolve({ VG: 0, NA: NA, tox: TOX }), Vth = m0.Vth;
    function phiOf(vg) { var m = K.mosSolve({ VG: vg, NA: NA, tox: TOX }); return -m0.phiF + m.psi + (vg > Vth ? Math.min(0.12, 0.06 * (vg - Vth)) : 0); }
    K.widget(host, {
      controls: [{ id: 'vg', type: 'range', label: '$V_{GS}$', min: 0, max: 3, step: 0.1, value: 0, fmt: function (v) { return v.toFixed(1) + ' V'; } },
        { id: 'vd', type: 'range', label: '$V_{DS}$', min: 0, max: 0.5, step: 0.05, value: 0, fmt: function (v) { return v.toFixed(2) + ' V'; } }],
      draw: function (st) {
        var ph = phiOf(st.vg);
        return F.s3a_sd({ phi: ph, vds: st.vd, bl: 'barrier', h: 330, notes: function (B, G) { return K.text(G.W - 6, G.H - 8, st.vg >= Vth ? 'ON: n+ n n+' : 'OFF: n+ p n+', { a: 'end', c: 'tb' }); } });
      },
      readout: function (st) {
        var ph = phiOf(st.vg), bh = Math.max(0, 0.56 - ph - 0.04), f = Math.exp(-bh / K.kT);
        var s = 'Barrier $= ' + bh.toFixed(2) + '$ eV. Fraction of source electrons with enough energy to cross: about $' + K.sci(f, 2) + '$ (Rule 6). ';
        if (st.vg < Vth) return s + (st.vd > 0 ? 'Channel **off**: the drain voltage only reverse biases the drain junction. $I_{DS} \\approx 0$.' : 'Channel **off** ($V_{th} = ' + Vth.toFixed(2) + '$ V).');
        return s + (st.vd > 0 ? 'Channel **on**: the slope drives electrons to the drain by **drift**.' : 'Channel **on**, but no slope yet, so no current. Add $V_{DS}$.');
      }
    });
  };

  /* ================= Lesson 3.1: what a MOSFET is ================= */

  /* Diode: one I-V curve.  Transistor: one curve per control voltage (slide 1, reader 4 intro). */
  F.s3a_why = function () {
    function panel(title, many, step) {
      var s = K.text(170, 22, title, { a: 'middle', c: 'tb' });
      if (!many) s += K.rect(110, 40, 50, 30, 'f-p') + K.rect(160, 40, 50, 30, 'f-n') + K.text(135, 60, 'p', { a: 'middle' }) + K.text(185, 60, 'n', { a: 'middle' }) +
        K.line(90, 55, 110, 55, 'k') + K.line(210, 55, 230, 55, 'k') + K.text(84, 60, '1', { a: 'end', c: 'sm' }) + K.text(236, 60, '2', { c: 'sm' });
      else s += K.rect(90, 46, 45, 26, 'f-n') + K.rect(135, 46, 70, 26, 'f-p') + K.rect(205, 46, 45, 26, 'f-n') + K.rect(140, 34, 60, 10, 'f-metal') + K.line(170, 34, 170, 28, 'k') +
        K.text(112, 64, 'n', { a: 'middle' }) + K.text(170, 64, 'p', { a: 'middle' }) + K.text(227, 64, 'n', { a: 'middle' }) + K.text(178, 33, '3: control', { c: 'nt sm' });
      var P = K.plot({ x: 70, y: 100, w: 210, h: 150, xr: [0, 1], yr: [0, 1], xl: 'V', yl: 'I', zero: false });
      if (!many) P.curve(function (v) { return Math.min(1.1, 0.004 * (Math.exp(v * 6) - 1)); }, 0, 1, 'kk');
      else [0.35, 0.6, 0.9].forEach(function (a, i) { P.curve(function (v) { return a * (1 - Math.exp(-v * 7)); }, 0, 1, 'kk'); P.text(1.02, a - 0.02, 'V_{G' + (i + 1) + '}', { c: 'sm' }); });
      return K.g(step, K.svg(340, 300, s + P.out(), { label: title }));
    }
    return K.pair(panel('Diode: 2 contacts', false, 1), panel('Transistor: 3 contacts', true, 2));
  };

  /* Cross-section of an n-channel MOSFET.  o: {s:{body,wells,gate,dims}, extra(svg geometry) } */
  function xsecBase(S, o) {
    o = o || {};
    var s = '';
    s += K.g(S.body, K.rect(80, 130, 480, 160, 'f-p') + K.text(320, 262, 'p-type body (substrate)', { a: 'middle', c: 'tb' }) + K.rect(80, 290, 480, 10, 'f-metal') +
      K.line(320, 300, 320, 318, 'k') + K.text(330, 318, 'B (bulk)', { c: 'tb' }));
    s += K.g(S.wells, K.rect(100, 130, 110, 56, 'f-n') + K.rect(430, 130, 110, 56, 'f-n') + K.text(155, 168, 'n^+', { a: 'middle', c: 'tb' }) + K.text(485, 168, 'n^+', { a: 'middle', c: 'tb' }) +
      K.rect(120, 120, 70, 10, 'f-metal') + K.rect(450, 120, 70, 10, 'f-metal') + K.line(155, 120, 155, 66, 'k') + K.line(485, 120, 485, 66, 'k') +
      K.text(155, 60, 'S (source)', { a: 'middle', c: 'tb' }) + K.text(485, 60, 'D (drain)', { a: 'middle', c: 'tb' }));
    s += K.g(S.gate, K.rect(200, 121, 240, 9, 'f-ox') + K.rect(210, 94, 220, 27, 'f-metal') + K.line(320, 94, 320, 40, 'k') + K.text(320, 34, 'G (gate)', { a: 'middle', c: 'tb' }) +
      (o.quiet ? '' : K.note(600, 112, 'SiO_2 gate oxide\n(thin insulator)', { a: 'end', to: [436, 126], from: [530, 104] })));
    if (S.dims != null) s += K.g(S.dims, K.darrow(210, 206, 430, 206, 'pu') + K.text(320, 226, 'gate length L', { a: 'middle', c: 'tpu' }) + K.line(210, 186, 210, 212, 'gd') + K.line(430, 186, 430, 212, 'gd') +
      K.note(70, 34, 'width W: into the page', { a: 'start' }) + K.note(320, 152, 'channel forms here', { a: 'middle' }));
    return s;
  }
  F.s3a_xsec = function () { return K.svg(640, 330, xsecBase({ body: 1, wells: 2, gate: 3, dims: 4 }), { label: 'Cross-section of an n-channel MOSFET' }); };

  /* Ground symbol and a battery (vertical, + at the top). */
  function gnd(x, y) { return K.line(x - 12, y, x + 12, y, 'k') + K.line(x - 7, y + 5, x + 7, y + 5, 'k') + K.line(x - 2, y + 10, x + 2, y + 10, 'k'); }
  function batt(x, y, lab) { return K.line(x - 12, y - 4, x + 12, y - 4, 'k') + K.line(x - 6, y + 4, x + 6, y + 4, 'kk') + K.text(x + 16, y - 6, '+', { c: 'sm' }) + K.text(x + 16, y + 14, '−', { c: 'sm' }) + K.text(x - 16, y + 5, lab, { a: 'end', c: 'tpu' }); }
  F.s3a_volts = function () {
    var s = xsecBase({ body: 0, wells: 0, gate: 0 }, { quiet: true });
    s += K.g(1, K.note(600, 160, 'four terminals:\nS, G, D, B', { a: 'end' }));
    // S and B tied, grounded
    s += K.g(2, K.path('M155 80 L40 80 L40 330 L320 330 L320 318', 'k') + gnd(40, 338) + K.note(48, 300, 'S and B tied\nand grounded'));
    // V_GS from source rail to gate, V_DS from source rail to drain
    s += K.g(2, K.path('M320 40 L320 20 L250 20', 'k') + K.path('M250 20 L80 20 L80 60', 'k') + batt(80, 70, 'V_{GS}') + K.line(80, 78, 80, 80, 'k'));
    s += K.g(3, K.path('M485 66 L485 20 L610 20 L610 70', 'k') + batt(610, 80, '') + K.text(604, 112, 'V_{DS}', { a: 'end', c: 'tpu' }) + K.path('M610 88 L610 330 L320 330', 'k') +
      K.note(600, 160, 'n-channel: V_{DS} > 0', { a: 'end' }));
    return K.svg(660, 356, s, { label: 'MOSFET terminals and the voltages, all relative to the source' });
  };

  /* The two cuts (slide 7): gate to bulk and source to drain. */
  F.s3a_cuts = function () {
    var s = xsecBase({ body: 0, wells: 0, gate: 0 }, { quiet: true });
    s += K.g(1, K.line(320, 86, 320, 304, 'rdd') + K.note(340, 236, 'G → B: the MOS capacitor\n(lesson 3.2)', { to: [322, 240], from: [338, 240] }));
    s += K.g(2, K.line(84, 136, 556, 136, 'rdd') + K.note(560, 200, 'S → D along the surface:\nn+ p n+ (lesson 3.4)', { a: 'end', to: [520, 138], from: [530, 184] }));
    return K.svg(640, 330, s, { label: 'The two cuts through a MOSFET' });
  };

  /* Fabrication, slide 5, one step at a time. */
  F.s3a_fab = function () {
    var s = '';
    s += K.g(1, K.rect(80, 130, 480, 160, 'f-p') + K.text(320, 262, '1: p-type substrate', { a: 'middle', c: 'tb' }));
    s += K.g(2, K.rect(80, 118, 480, 12, 'f-ox') + K.note(600, 100, '2: thermal oxidation\n(~1000 °C, pure O_2)', { a: 'end', to: [540, 122], from: [560, 108] }));
    s += K.g(3, K.rect(210, 88, 220, 30, 'f-metal') + K.text(320, 108, 'poly-Si', { a: 'middle', c: 'sm' }) + K.note(320, 70, '3: poly-Si deposition (gate)', { a: 'middle' }));
    s += K.g(4, K.rect(110, 118, 90, 12, 'f-p') + K.rect(440, 118, 90, 12, 'f-p') + K.note(40, 70, '4: lithography,\nopen contact windows'));
    s += K.g(5, K.rect(100, 130, 110, 56, 'f-n') + K.rect(430, 130, 110, 56, 'f-n') + K.text(155, 168, 'n^+', { a: 'middle', c: 'tb' }) + K.text(485, 168, 'n^+', { a: 'middle', c: 'tb' }) +
      K.arrow(130, 94, 130, 114, 'og') + K.arrow(170, 94, 170, 114, 'og') + K.arrow(470, 94, 470, 114, 'og') + K.arrow(510, 94, 510, 114, 'og') + K.note(40, 228, '5: donor implant\n+ anneal'));
    s += K.g(6, K.rect(120, 108, 70, 10, 'f-metalfill') + K.rect(450, 108, 70, 10, 'f-metalfill') + K.text(155, 104, 'S', { a: 'middle', c: 'tb' }) + K.text(485, 104, 'D', { a: 'middle', c: 'tb' }) + K.note(600, 228, '6: lithography +\nmetal deposition', { a: 'end' }));
    s += K.g(7, K.rect(80, 290, 480, 10, 'f-metal') + K.text(320, 318, '7: back contact B', { a: 'middle', c: 'tb' }));
    return K.svg(640, 330, s, { label: 'MOSFET fabrication steps' });
  };

  /* Diode symbol, horizontal: anode at (xa,y), pointing to the cathode side (dir +1 right, -1 left). */
  function diode(x, y, dir) {
    var t = 10 * dir;
    return K.path('M' + (x - t) + ' ' + (y - 9) + 'L' + (x + t) + ' ' + y + 'L' + (x - t) + ' ' + (y + 9) + 'Z', 'k') + K.line(x + t, y - 9, x + t, y + 9, 'kk') +
      K.line(x - t - 14 * dir, y, x - t, y, 'k') + K.line(x + t, y, x + t + 14 * dir, y, 'k');
  }
  F.s3a_b2b = function () {
    var s = xsecBase({ body: 0, wells: 0, gate: 0 }, { quiet: true });
    s += K.g(1, K.circ(210, 176, 22, 'rd') + diode(226, 214, -1) + K.note(40, 240, 'source junction:\nunbiased'));
    s += K.g(2, K.circ(430, 176, 22, 'rd') + diode(414, 214, 1) + K.note(600, 240, 'drain junction:\nreverse biased by V_{DS}', { a: 'end' }));
    s += K.g(3, K.text(320, 214, 'NO CURRENT', { a: 'middle', c: 'tb trd' }));
    return K.svg(640, 330, s, { label: 'Two back-to-back diodes between source and drain' });
  };
})();
