/* The 7 rules: the pattern behind every band diagram and every current in the module. */
(function () {
  var F = SSD.figs;

  F.colourKey = function () {
    var s = '', y = 30;
    s += K.el(30, y) + K.text(44, y + 5, 'electron') + K.ho(150, y) + K.text(164, y + 5, 'hole');
    s += K.line(240, y, 290, y, 'k') + K.text(298, y + 5, 'E_C or E_V') + K.line(410, y, 460, y, 'ef') + K.text(468, y + 5, 'E_F') + K.line(520, y, 570, y, 'ei') + K.text(578, y + 5, 'E_i');
    y = 72;
    s += K.arrow(20, y, 70, y, 'gn') + K.text(78, y + 5, 'electric field', { c: 'tgn' }) + K.darrow(215, y - 14, 215, y + 14, 'pu') + K.text(226, y + 5, 'an energy or a voltage', { c: 'tpu' });
    s += K.note(430, y + 5, 'a note about the diagram');
    y = 112;
    s += K.rect(20, y - 12, 50, 22, 'f-n') + K.text(78, y + 5, 'n-type') + K.rect(150, y - 12, 50, 22, 'f-p') + K.text(208, y + 5, 'p-type') + K.rect(280, y - 12, 50, 22, 'f-dep') + K.text(338, y + 5, 'depletion region') + K.ion(490, y, '+') + K.ion(512, y, '-') + K.text(526, y + 5, 'fixed ions');
    return K.svg(640, 136, s, { label: 'Colour key' });
  };

  F.rule1 = function () {
    var W = 640, H = 252, B = K.band({ yTop: 74, eTop: 1.12, ppe: 108 }), s = '';
    [['intrinsic (pure)', 0.56, 'i'], ['n-type', 0.93, 'n'], ['p-type', 0.19, 'p']].forEach(function (b, k) {
      var x = 52 + k * 205, w = 140, t = b[2];
      s += K.rect(x, 14, w, 24, t === 'n' ? 'f-n' : t === 'p' ? 'f-p' : 'f-i') + K.text(x + w / 2, 31, b[0], { a: 'middle', c: 'tb' });
      s += B.level(1.12, x, x + w) + B.level(0, x, x + w) + B.level(0.56, x, x + w, 'ei') + B.level(b[1], x, x + w, 'ef');
      s += B.label(x - 6, 1.12, 'E_C', { a: 'end' }) + B.label(x - 6, 0, 'E_V', { a: 'end' }) + B.label(x + w + 5, b[1], 'E_F', { c: 'tb' });
      if (t !== 'i') s += B.label(x - 6, 0.56, 'E_i', { a: 'end', c: 'tm' });
      var c = function (E) { return function () { return E; }; };
      s += t === 'n' ? B.els(c(1.12), x + 6, x + w - 6, 7) : t === 'p' ? B.hos(c(0), x + 6, x + w - 6, 7) : B.els(c(1.12), x + 50, x + 90, 1) + B.hos(c(0), x + 50, x + 90, 1);
    });
    s += K.note(327, 240, 'E_F high: many electrons', { a: 'middle', to: [327, 100], from: [327, 226] });
    s += K.note(532, 240, 'E_F low: many holes', { a: 'middle', to: [532, 187], from: [532, 226] });
    return K.svg(W, H, s, { label: 'Fermi level position for intrinsic, n-type and p-type silicon' });
  };

  F.rule2 = function () {
    return K.stack({ w: 640, h: 330, regions: [{ type: 'p', N: 1e17, name: 'p-type' }, { type: 'n', N: 1e16, name: 'n-type' }], show: { barrier: false } }, function (B, G) {
      return K.note(G.x0 + 30, G.H - 8, 'one flat line, all the way across', { to: [G.x0 + 120, B.Y(0) + 4], from: [G.x0 + 120, G.H - 22] });
    });
  };

  F.rule3 = function () {
    return K.stack({ w: 640, h: 340, regions: [{ type: 'p', N: 1e17, name: 'p-type' }, { type: 'n', N: 1e16, name: 'n-type' }], show: { carriers: false } }, function (B, G) {
      var a = G.regs[0], b = G.regs[1], q = G.J[0], s = '';
      s += B.gap(G.x0 + 40, a._ev, a._ef, '', { c: 'pu' }) + K.note(G.x0 + 20, B.Y(a._ev) + 44, 'same small gap as before contact', { to: [G.x0 + 42, B.Y(a._ev) + 4], from: [G.x0 + 60, B.Y(a._ev) + 30] });
      s += B.gap(G.x1 - 40, b._ef, b._ec, '', { c: 'pu' }) + K.note(G.x1 - 20, B.Y(b._ec) - 40, 'same small gap as before contact', { a: 'end', to: [G.x1 - 42, B.Y(b._ec) - 4], from: [G.x1 - 60, B.Y(b._ec) - 34] });
      s += K.text(q.x + (q.wr - q.wl) / 2, G.H - 12, 'bands bend only here', { a: 'middle', c: 'nt' });
      return s;
    });
  };

  F.rule4 = function () {
    var W = 640, H = 306, B = K.band({ yTop: 70, eTop: 0.25, ppe: 104 }), x0 = 110, x1 = 530, V = 0.6, s = '';
    function ec(x) { return -(x - x0) / (x1 - x0) * V; } function ev(x) { return ec(x) - 1.12; } function ef(x) { return ec(x) - 0.2; }
    s += K.rect(x0, 12, x1 - x0, 24, 'f-n') + K.text((x0 + x1) / 2, 29, 'n-type bar with a battery across it', { a: 'middle', c: 'tb' });
    s += B.fn(ec, x0, x1) + B.fn(ev, x0, x1) + B.fn(ef, x0, x1, 'ef');
    s += B.label(x0 - 6, ec(x0), 'E_C', { a: 'end' }) + B.label(x0 - 6, ef(x0), 'E_F', { a: 'end', c: 'tb' }) + B.label(x0 - 6, ev(x0), 'E_V', { a: 'end' });
    s += K.text(x0, H - 6, '− side (0 V)', { a: 'middle', c: 'tb' }) + K.text(x1, H - 6, '+ side (+V)', { a: 'middle', c: 'tb' });
    var xe = 250, xh = 400;
    s += K.el(xe, B.Y(ec(xe)) - 10) + K.arrow(xe + 10, B.Y(ec(xe)) - 9, xe + 86, B.Y(ec(xe + 80)) - 9, 'bl') + K.text(xe + 96, B.Y(ec(xe + 90)) - 12, 'electrons roll downhill', { c: 'tbl' });
    s += K.ho(xh, B.Y(ev(xh)) + 11) + K.arrow(xh - 10, B.Y(ev(xh)) + 10, xh - 86, B.Y(ev(xh - 80)) + 10, 'rd') + K.text(xh - 96, B.Y(ev(xh - 90)) + 22, 'holes float uphill', { c: 'trd', a: 'end' });
    s += K.arrow(430, 58, 250, 58, 'gn') + K.text(340, 52, 'electric field (points uphill)', { a: 'middle', c: 'tgn' });
    s += B.gap(x1 + 22, ec(x1), 0, 'eV', {}) + K.line(x1, B.Y(0), x1 + 34, B.Y(0), 'gd');
    return K.svg(W, H, s, { label: 'Tilted bands in a bar with a voltage across it' });
  };

  F.rule5 = function () {
    var common = { w: 400, h: 310, padL: 54, padR: 54 };
    var fwd = K.stack(Object.assign({}, common, { regions: [{ type: 'p', N: 1e17, V: 0.4, name: 'p (+)' }, { type: 'n', N: 1e16, name: 'n (−)' }], barrier: ['smaller'] }), function (B, G) {
      return K.text(G.W / 2, G.H - 6, 'Forward bias', { a: 'middle', c: 'tb' }) + B.gap(G.J[0].x - G.J[0].wl - 2, G.regs[0]._ef, G.regs[1]._ef, 'eV', { side: 'l' });
    });
    var rev = K.stack(Object.assign({}, common, { regions: [{ type: 'p', N: 1e17, V: -0.45, name: 'p (−)' }, { type: 'n', N: 1e16, name: 'n (+)' }], barrier: ['bigger'] }), function (B, G) {
      return K.text(G.W / 2, G.H - 6, 'Reverse bias', { a: 'middle', c: 'tb' }) + B.gap(G.J[0].x - G.J[0].wl - 2, G.regs[0]._ef, G.regs[1]._ef, 'eV', { side: 'l' });
    });
    return K.pair(fwd, rev);
  };

  F.rule6 = function () {
    return K.stack({ w: 640, h: 330, regions: [{ type: 'p', N: 1e17, V: 0.42, name: 'p (+)' }, { type: 'n', N: 1e16, name: 'n (−)' }], show: { barrier: false } }, function (B, G) {
      var q = G.J[0], yn = B.Y(G.regs[1]._ec) - 14, yp = B.Y(G.regs[0]._ev) + 14, s = '';
      s += K.arrow(q.x + q.wr + 6, yn - 8, q.x - q.wl - 46, B.Y(G.regs[0]._ec) - 14, 'bl') + K.text(q.x - q.wl - 52, B.Y(G.regs[0]._ec) - 10, 'electrons get over', { a: 'end', c: 'tbl' });
      s += K.arrow(q.x - q.wl - 6, yp + 8, q.x + q.wr + 46, B.Y(G.regs[1]._ev) + 14, 'rd') + K.text(q.x + q.wr + 52, B.Y(G.regs[1]._ev) + 19, 'holes get over', { c: 'trd' });
      return s;
    });
  };

  F.rule7 = function () {
    var P = K.plot({ x: 90, y: 40, w: 440, h: 170, xr: [0, 1], yr: [0, 1], xl: 'distance into the n side', yl: 'hole density p_n', zero: false, xt: [[0, 'edge of depletion region'], [1, 'contact']] });
    P.hline(0.12, 'gd'); P.text(1.02, 0.12, 'p_{n0}', { c: 'tm' });
    P.curve(function (x) { return 0.9 - 0.78 * x; }, 0, 1, 'rd', 2);
    P.curve(function (x) { return 0.45 - 0.33 * x; }, 0, 1, 'rdd', 2);
    P.add(K.ho(P.X(0), P.Y(0.9), 5) + K.ho(P.X(0), P.Y(0.45), 5));
    P.add(K.note(P.X(0.42), P.Y(0.82), 'bigger V: more injected, steeper line, more current', { to: [P.X(0.3), P.Y(0.67)], from: [P.X(0.42), P.Y(0.79)] }));
    P.add(K.note(P.X(0.1), P.Y(0.2) + 26, 'smaller V', { to: [P.X(0.22), P.Y(0.375)], from: [P.X(0.16), P.Y(0.2) + 12] }));
    return K.svg(640, 262, P.out(), { label: 'Minority hole density falling in a straight line across the n side' });
  };

  SSD.rulesIntro = 'Every band diagram and every current in this module comes from these 7 rules.\n\nLearn the 7 pictures. Then each new device is the same rules used again, not new material.\n\n**The colour key is the same on every page:**';
  SSD.rulesAfter = null;
  SSD.rules = [
    { title: '$E_F$ shows you the doping', fig: 'rule1',
      body: '$E_F$ close to $E_C$ means many electrons: **n-type**.\n\n$E_F$ close to $E_V$ means many holes: **p-type**.\n\n$E_F$ in the middle, on $E_i$: **intrinsic**.\n\nMore doping pushes $E_F$ further from the middle.' },
    { title: 'No voltage: $E_F$ is one flat line', fig: 'rule2',
      body: 'With no voltage applied, nothing flows.\n\nNothing flows only when $E_F$ is the **same height everywhere**.\n\nSo draw $E_F$ first, as one straight flat line through every material.' },
    { title: 'Far from the junction nothing changes, so the bands bend in between', fig: 'rule3',
      body: 'Far from the junction each side still has its own gap between $E_F$ and its bands.\n\nBut $E_F$ is now one flat line.\n\nSo $E_C$ and $E_V$ must **bend** near the junction to join the two sides. The size of the step is $eV_0$.' },
    { title: 'A slope is an electric field. Electrons roll down, holes float up', fig: 'rule4',
      body: 'Sloping bands mean there is an **electric field**. Steeper slope, bigger field.\n\nElectrons are like balls: they **roll downhill**.\n\nHoles are like bubbles: they **float uphill**.\n\nFlat bands mean no field.' },
    { title: 'A voltage splits $E_F$ by $eV$. The + side moves down', fig: 'rule5',
      body: 'A voltage $V$ makes the two Fermi levels differ by $eV$.\n\nThe side joined to **+** moves **down**. The side joined to **−** moves **up**.\n\nForward bias makes the barrier smaller: $e(V_0 - V)$. Reverse bias makes it bigger.' },
    { title: 'The barrier decides how many carriers get across', fig: 'rule6',
      body: 'Carriers need energy to climb a barrier. Only a few have enough.\n\nLower the barrier by $V$ and the number getting over grows as $e^{eV/kT}$.\n\nThat is why diode current rises so fast in forward bias.' },
    { title: 'Majority carriers drift. Minority carriers diffuse', fig: 'rule7',
      body: '**Majority carriers** move by **drift**: a field pushes them. This is the resistor and the MOSFET channel.\n\n**Minority carriers** move by **diffusion**: they spread from where there are many to where there are few. This is the diode and the BJT.\n\nDiffusion current is set by the **slope** of the minority carrier line. Steeper line, more current.' }
  ];
  // colour key shown under the intro
  SSD.rulesAfter = function (page, api) {
    var first = page.querySelector('.rule'), box = api.figBox('colourKey');
    page.insertBefore(box, first);
  };
})();
