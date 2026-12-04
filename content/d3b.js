/* Stage 3, second half: figures and widgets.
   The MOSFET current, pinch-off and saturation, the device types, the small-signal model, the Stage 3 checkpoint.
   One cross-section function (xs) and one output-curve function (iv) are reused in every lesson so the pictures match. */
(function () {
  var F = SSD.figs, Wd = SSD.widgets;
  function r(v) { return Math.round(v * 10) / 10; }
  function poly(pts, cls) { return '<polygon points="' + pts.map(function (p) { return r(p[0]) + ',' + r(p[1]); }).join(' ') + '" class="' + cls + '"/>'; }
  function pl(pts, cls) { return K.path(pts.map(function (p, i) { return (i ? 'L' : 'M') + r(p[0]) + ' ' + r(p[1]); }).join(''), cls || 'k'); }
  function fx(v, d) { return String(parseFloat(v.toFixed(d == null ? 2 : d))); }

  /* ---------- small circuit symbols (own helpers, the kit has none) ---------- */
  function gnd(x, y) { return K.line(x, y, x, y + 8, 'k') + K.line(x - 11, y + 8, x + 11, y + 8, 'k') + K.line(x - 7, y + 13, x + 7, y + 13, 'k') + K.line(x - 3, y + 18, x + 3, y + 18, 'k'); }
  // battery on a horizontal wire from x1 to x2 at height y.  plus: 'r' | 'l' = which end is +
  function battH(x1, x2, y, plus, label) {
    var m = (x1 + x2) / 2, pr = plus !== 'l', s = K.line(x1, y, m - 4, y, 'k') + K.line(m + 4, y, x2, y, 'k');
    s += K.line(m + (pr ? 4 : -4), y - 11, m + (pr ? 4 : -4), y + 11, 'k') + K.line(m + (pr ? -4 : 4), y - 6, m + (pr ? -4 : 4), y + 6, 'kk');
    s += K.text(m + (pr ? 13 : -13), y - 9, '+', { a: 'middle', c: 'sm' }) + K.text(m + (pr ? -13 : 13), y - 9, '−', { a: 'middle', c: 'sm' });
    if (label) s += K.text(m, y + 28, label, { a: 'middle', c: 'tpu tb' });
    return s;
  }
  function term(x, y) { return K.circ(x, y, 4.5, 'f-w'); }                      // open terminal
  function node(x, y) { return '<circle cx="' + r(x) + '" cy="' + r(y) + '" r="3.2" fill="#141414"/>'; }
  function capV(x, y1, y2, label, side) {                                      // capacitor on a vertical wire
    var m = (y1 + y2) / 2, s = K.line(x, y1, x, m - 5, 'k') + K.line(x, m + 5, x, y2, 'k') + K.line(x - 13, m - 5, x + 13, m - 5, 'kk') + K.line(x - 13, m + 5, x + 13, m + 5, 'kk');
    if (label) s += K.text(x + (side === 'l' ? -20 : 20), m + 5, label, { a: side === 'l' ? 'end' : 'start', c: 'tb' });
    return s;
  }
  function capH(x1, x2, y, label) {
    var m = (x1 + x2) / 2, s = K.line(x1, y, m - 5, y, 'k') + K.line(m + 5, y, x2, y, 'k') + K.line(m - 5, y - 13, m - 5, y + 13, 'kk') + K.line(m + 5, y - 13, m + 5, y + 13, 'kk');
    if (label) s += K.text(m, y - 20, label, { a: 'middle', c: 'tb' });
    return s;
  }
  function resV(x, y1, y2, label, side) {                                      // resistor (box) on a vertical wire
    var m = (y1 + y2) / 2, s = K.line(x, y1, x, m - 22, 'k') + K.line(x, m + 22, x, y2, 'k') + K.rect(x - 8, m - 22, 16, 44, 'f-w');
    if (label) s += K.text(x + (side === 'l' ? -15 : 15), m + 5, label, { a: side === 'l' ? 'end' : 'start', c: 'tb' });
    return s;
  }
  function srcV(x, y1, y2, label, side) {                                      // current source, arrow pointing down
    var m = (y1 + y2) / 2, s = K.line(x, y1, x, m - 17, 'k') + K.line(x, m + 17, x, y2, 'k') + K.circ(x, m, 17, 'f-w') + K.arrow(x, m - 10, x, m + 11, 'k', 6);
    if (label) s += K.text(x + (side === 'r' ? 24 : -24), m + 5, label, { a: side === 'r' ? 'start' : 'end', c: 'tb' });
    return s;
  }
  /* MOSFET circuit symbol, drain up.  (x, y) = middle of the channel line.  Returns {s, g:[x,y], d:[x,y], src:[x,y]}
     o: {p:true (pMOS: bubble on the gate, source up), cls:'k' } */
  function fet(x, y, o) {
    o = o || {}; var c = o.cls || 'k', s = '';
    s += K.line(x, y - 20, x, y + 20, c === 'k' ? 'kk' : c);                       // channel
    s += K.line(x - 9, y - 16, x - 9, y + 16, c);                                  // gate plate
    s += K.line(x, y - 14, x + 22, y - 14, c) + K.line(x + 22, y - 14, x + 22, y - 38, c);
    s += K.line(x, y + 14, x + 22, y + 14, c) + K.line(x + 22, y + 14, x + 22, y + 38, c);
    if (o.p) s += K.circ(x - 14.5, y, 5, 'f-w') + K.line(x - 20, y, x - 42, y, c);
    else s += K.line(x - 9, y, x - 42, y, c);
    return { s: s, g: [x - 42, y], top: [x + 22, y - 38], bot: [x + 22, y + 38] };
  }

  /* ---------- the MOSFET cross-section ----------
     xs(o) -> {s: svg string, G: geometry}.   Everything is in px inside the caller's svg.
     o.x, o.y   top-left of the drawing box        o.w  width of the silicon body (default 360)
     o.type     'n' = n-channel (p body, n+ source and drain) | 'p' = p-channel (n body, p+ source and drain)
     o.ov       gate overdrive |V_GS - V_th| in volts.  <= 0 or null: no inversion layer
     o.vd       |V_DS| in volts (default 0).  The layer thickness follows  ov - V(x), with V(x) rising in a straight line from 0 to vd
     o.ovMax    overdrive that gives the thickest layer (default 3)        o.aMax  thickest layer in px (default 24)
     o.dL       pinched-off fraction of the channel when vd > ov (default: grows with vd - ov)
     o.implant  true: a built-in channel drawn as a uniform layer (depletion mode device at V_GS = 0)
     o.gateDep  depletion depth under the gate in px when there is no channel (0 = none)
     o.depl     false hides the depletion regions
     o.dots     false hides the carriers in the layer
     o.volts    ['0 V', 'V_GS', 'V_DS'] labels above S, G, D          o.names false hides S G D B letters
     o.bias     true: draw the V_GS and V_DS batteries and the ground (needs about 105 px above the silicon)
     o.axis     true: x axis under the channel, x = 0 at the source end, x = L at the drain end
     o.st       {body, gate, inv, depl, bias, axis, lab} see-card step for each part
  */
  function xs(o) {
    o = o || {};
    var x = o.x || 0, y = o.y || 0, bw = o.w || 360, hb = o.hb || 112, isN = (o.type || 'n') === 'n', S = o.st || {};
    var top = o.bias ? 112 : (o.volts ? 62 : 44), ys = y + top, bx = x, wn = Math.round(bw * 0.235), dn = o.dn || 44;
    var xS1 = bx + wn, xD0 = bx + bw - wn, L = xD0 - xS1, tox = 9, gh = 18, gx0 = xS1 - 7, gx1 = xD0 + 7;
    var fBody = isN ? 'f-p' : 'f-n', fCon = isN ? 'f-n' : 'f-p', vd = o.vd || 0, ov = o.ov == null ? 0 : o.ov, on = ov > 0 || o.implant;
    var aMax = o.aMax || 24, ovMax = o.ovMax || 3, sc = aMax / ovMax, aS = 0, aD = 0, xp = xD0, pinched = false, dL = 0;
    if (o.implant && !(ov > 0)) { aS = aD = o.aImp || 13; }
    else if (ov > 0) {
      aS = Math.min(aMax, ov * sc);
      if (vd < ov - 1e-9) aD = Math.max(0, (ov - vd) * sc);
      else { aD = 0; pinched = true; dL = o.dL != null ? o.dL : Math.min(0.4, 0.085 * (vd - ov)); xp = xD0 - dL * L; }
    }
    // depletion widths (px): the drain junction is reverse biased by V_DS, so it is wider
    var ds = 9, dd = Math.min(30, 9 + 5.5 * vd), dgS = 0, dgD = 0;
    if (on) { dgS = aS + 13; dgD = (pinched ? 0 : aD) + 13 + Math.min(16, 4.5 * vd); }
    else if (o.gateDep) { dgS = dgD = o.gateDep; }
    var body = K.rect(bx, ys, bw, hb, fBody), dep = '';
    if (o.depl !== false) {
      var yd = Math.min(ys + hb - 1, ys + dn + dd), P = [[bx, ys], [bx + bw, ys], [bx + bw, yd], [xD0 - dd, yd], [xD0 - dd, ys + dgD], [xS1 + ds, ys + dgS], [xS1 + ds, ys + dn + ds], [bx, ys + dn + ds]];
      dep = poly(P, 'f-wh') + poly(P, 'f-dep') + pl(P.slice(2), 'gd');
    }
    var con = K.rect(bx, ys, wn, dn, fCon) + K.rect(xD0, ys, wn, dn, fCon);
    var inv = '';
    if (aS > 0) {
      var W = [[xS1, ys], [xp, ys], [xp, ys + aD], [xS1, ys + aS]];
      inv = poly(W, 'f-wh') + poly(W, isN ? 'f-n' : 'f-p') + poly(W, isN ? 'f-bl' : 'f-rd') + pl([[xS1, ys + aS], [xp, ys + aD]], isN ? 'bl' : 'rd');
      if (o.dots !== false) {
        var n = 7, i;
        for (i = 0; i < n; i++) {
          var px = xS1 + (i + 0.5) * (xp - xS1) / n, th = aS + (aD - aS) * (px - xS1) / Math.max(1, xp - xS1);
          if (th >= 9) inv += isN ? K.el(px, ys + th / 2, 3) : K.ho(px, ys + th / 2, 3);
        }
      }
    }
    var outline = K.rect(bx, ys, bw, hb, 'th') + pl([[xS1, ys], [xS1, ys + dn], [bx, ys + dn]], 'th') + pl([[xD0, ys], [xD0, ys + dn], [bx + bw, ys + dn]], 'th');
    var gate = K.rect(gx0, ys - tox, gx1 - gx0, tox, 'f-ox') + K.rect(gx0, ys - tox, gx1 - gx0, tox, 'th') + K.rect(gx0, ys - tox - gh, gx1 - gx0, gh, 'f-metal') + K.rect(gx0, ys - tox - gh, gx1 - gx0, gh, 'th');
    var cw = wn - 30, xSc = bx + wn / 2 - 4, xDc = bx + bw - wn / 2 + 4, xGc = (gx0 + gx1) / 2;
    var cont = K.rect(xSc - cw / 2, ys - 11, cw, 11, 'f-metal') + K.rect(xSc - cw / 2, ys - 11, cw, 11, 'th') + K.rect(xDc - cw / 2, ys - 11, cw, 11, 'f-metal') + K.rect(xDc - cw / 2, ys - 11, cw, 11, 'th');
    var back = o.back === false ? '' : K.rect(bx, ys + hb, bw, 7, 'f-metal') + K.rect(bx, ys + hb, bw, 7, 'th');
    var lab = '';
    if (o.names !== false) {
      lab += K.text(xSc - (o.bias ? 9 : 0), ys - 16, 'S', { a: o.bias ? 'end' : 'middle', c: 'tb' }) + K.text(xDc + (o.bias ? 9 : 0), ys - 16, 'D', { a: o.bias ? 'start' : 'middle', c: 'tb' }) + (o.noG ? '' : K.text(xGc + (o.bias ? 14 : 0), ys - tox - 4, 'G', { a: 'middle', c: 'tb' }));
      if (o.back !== false) lab += K.text(xGc, ys + hb + 22, 'B', { a: 'middle', c: 'tb' });
    }
    var sup = isN ? 'n^+' : 'p^+';
    lab += K.text(bx + wn / 2 - 4, ys + dn - 12, sup, { a: 'middle' }) + K.text(bx + bw - wn / 2 + 4, ys + dn - 12, sup, { a: 'middle' });
    lab += K.text(xGc, ys + hb - 14, o.bodyName || (isN ? 'p' : 'n'), { a: 'middle' });
    var vol = '';
    if (o.volts) {
      vol += K.text(xSc, ys - 34, o.volts[0], { a: 'middle', c: 'tpu' }) + K.text(xGc, ys - tox - gh - 8, o.volts[1], { a: 'middle', c: 'tpu' }) + K.text(xDc, ys - 34, o.volts[2], { a: 'middle', c: 'tpu' });
    }
    var bias = '', bias2 = '';
    if (o.bias) {
      var y0 = ys - 96, y1 = ys - 58, gt = ys - tox - gh;
      bias += K.line(xSc, ys - 11, xSc, y1, 'k') + K.line(xGc, gt, xGc, y1, 'k');
      bias += battH(xSc, xGc, y1, 'r') + K.text((xSc + xGc) / 2, y1 + 25, 'V_{GS}', { a: 'middle', c: 'tpu tb' });
      bias += K.line(xSc, ys - 34, bx - 24, ys - 34, 'k') + node(xSc, ys - 34) + gnd(bx - 24, ys - 34);
      if (o.back !== false) bias += K.line(bx, ys + hb + 3.5, bx - 24, ys + hb + 3.5, 'k') + gnd(bx - 24, ys + hb + 3.5);
      bias2 += K.line(xSc, y1, xSc, y0, 'k') + node(xSc, y1) + K.line(xDc, ys - 11, xDc, y0, 'k');
      bias2 += battH(xSc, xDc, y0, 'r') + K.text((xSc + xDc) / 2 + 44, y0 - 9, 'V_{DS}', { a: 'middle', c: 'tpu tb' });
    }
    var ax = '';
    if (o.axis) {
      var ya = ys + hb + (o.back === false ? 16 : 40);
      ax += K.arrow(xS1 - 16, ya, xD0 + 34, ya, 'k') + K.line(xS1, ya - 5, xS1, ya + 5, 'k') + K.line(xD0, ya - 5, xD0, ya + 5, 'k');
      ax += K.text(xS1, ya + 20, 'x = 0', { a: 'middle', c: 'sm' }) + K.text(xD0, ya + 20, 'x = L', { a: 'middle', c: 'sm' }) + K.text(xD0 + 40, ya + 5, 'x', { c: 'tb' });
      ax += K.line(xS1, ys + hb + 8, xS1, ya - 6, 'gd') + K.line(xD0, ys + hb + 8, xD0, ya - 6, 'gd');
    }
    var s = K.g(S.body, body) + K.g(S.depl, dep) + K.g(S.body, con) + K.g(S.inv, inv) + K.g(S.body, outline + back) + K.g(S.gate == null ? S.body : S.gate, gate + cont) +
      K.g(S.lab == null ? S.body : S.lab, lab) + K.g(S.bias, vol + bias) + K.g(S.vds == null ? S.bias : S.vds, bias2) + K.g(S.axis, ax);
    return { s: s, G: { x: bx, w: bw, ys: ys, hb: hb, xS1: xS1, xD0: xD0, L: L, xp: xp, aS: aS, aD: aD, pinched: pinched, dL: dL, dn: dn, dd: dd, ds: ds, dgS: dgS, dgD: dgD, xSc: xSc, xDc: xDc, xGc: xGc, gx0: gx0, gx1: gx1, gt: ys - tox - gh, tox: tox, bot: ys + hb + 7, wn: wn, yAxis: ys + hb + (o.back === false ? 16 : 40) } };
  }
  F.s3b_xsec = function (o) {
    o = o || {}; var X = xs(Object.assign({ x: 40, y: 0 }, o));
    return K.svg(o.W || 440, o.H || X.G.bot + 30, X.s, { label: 'MOSFET cross-section' });
  };

  /* ---------- drain current model (long channel, as in the reader) ---------- */
  // k = mu C_ox W / L  (A/V^2 or mA/V^2).  lam = 1 / V_A  (0 = ideal device)
  function ids(vgs, vds, vth, k, lam) {
    var ov = vgs - vth; if (ov <= 0 || vds <= 0) return 0;
    return (vds < ov ? k * (ov * vds - vds * vds / 2) : k / 2 * ov * ov) * (1 + (lam || 0) * vds);
  }
  /* family of output curves.  iv(o) -> P (a K.plot with everything added; call P.out())
     o: {x,y,w,h, vmax, imax, vth, k, lam, list:[V_GS...], labels:true, locus:true, regions:true, hi:V_GS (thick), pt:[V_GS, V_DS],
         cls:'k', ideal:true (also draw the ideal flat lines in grey when lam > 0), st:{curves, locus, regions, labels}} */
  function iv(o) {
    var vth = o.vth == null ? 1 : o.vth, k = o.k == null ? 1 : o.k, lam = o.lam || 0, vmax = o.vmax || 6, list = o.list || [2, 3, 4, 5], S = o.st || {};
    var imax = o.imax || ids(Math.max.apply(null, list.concat(o.hi || 0)), vmax, vth, k, lam) * 1.14;
    var P = K.plot({ x: o.x, y: o.y, w: o.w, h: o.h, xr: [0, vmax], yr: [0, imax], xl: o.xl === undefined ? 'V_{DS}' : o.xl, yl: o.yl === undefined ? 'I_{DS}' : o.yl, xt: o.xt, yt: o.yt });
    function curve(vg, cls, lm) {
      var d = '', i, n = 90, v;
      for (i = 0; i <= n; i++) { v = vmax * i / n; d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(ids(vg, v, vth, k, lm))); }
      return K.path(d, cls);
    }
    var cs = '', lb = '';
    list.forEach(function (vg, j) {
      if (lam && o.ideal) cs += curve(vg, 'gd', 0);
      cs += curve(vg, o.cls || 'k', lam);
      if (o.labels !== false) lb += K.text(P.X(vmax) + 6, P.Y(ids(vg, vmax, vth, k, lam)) + 5, o.names ? o.names[j] : 'V_{GS} = ' + vg + ' V', { c: 'sm' });
    });
    P.add(K.g(S.curves, cs)); P.add(K.g(S.labels == null ? S.curves : S.labels, lb));
    if (o.locus) {
      var d2 = '', i2, vv, top = Math.min(vmax, Math.sqrt(2 * imax * 0.97 / k));
      for (i2 = 0; i2 <= 50; i2++) { vv = top * i2 / 50; d2 += (i2 ? 'L' : 'M') + r(P.X(vv)) + ' ' + r(P.Y(k / 2 * vv * vv)); }
      P.add(K.g(S.locus, K.path(d2, 'rdd')));
      P.locusTop = [P.X(top), P.Y(k / 2 * top * top)];
    }
    if (o.hi != null) P.add(curve(o.hi, 'kk', lam));
    if (o.pt) P.add(K.circ(P.X(o.pt[1]), P.Y(ids(o.pt[0], o.pt[1], vth, k, lam)), 6, 'pt'));
    P.ids = function (vg, v) { return ids(vg, v, vth, k, lam); };
    return P;
  }
  F.s3b_ids = ids;

  /* ==== L35 ==== */
  /* ---------- lesson 3.5: the drain current ---------- */
  F.s3b_setup = function () {
    var X = xs({ x: 150, y: 16, w: 360, bias: true, axis: true, ov: 2, vd: 1.1, aMax: 30, ovMax: 2, bodyName: ' ', st: { body: 1, inv: 2, depl: 2, bias: 2, axis: 4 } }), G = X.G, s = X.s, ys = G.ys;
    s += K.g(1, K.text(G.x + 22, ys + G.hb - 14, 'p body') + K.note(8, ys - 60, 'source and body\nare grounded (0 V)', { to: [G.x - 30, ys - 30], from: [70, ys - 44] }) +
      K.note(632, ys + 6, 'oxide: an insulator', { a: 'end', to: [G.gx1 - 3, ys - 4], from: [520, ys] }));
    s += K.g(2, K.note(632, ys + 72, 'inversion layer\n= the channel\n(electrons)', { a: 'end', to: [G.xD0 - 40, ys + 9], from: [540, ys + 62] }));
    s += K.g(3, K.arrow(G.xS1 + 26, ys + 70, G.xD0 - 26, ys + 70, 'bl') + K.text((G.xS1 + G.xD0) / 2, ys + 89, 'electrons drift S to D', { a: 'middle', c: 'tbl' }) +
      K.arrow(G.xDc + 16, ys - 92, G.xDc + 16, ys - 46, 'k') + K.text(G.xDc + 24, ys - 62, 'I_{DS}', { c: 'tb' }));
    s += K.g(4, K.text(G.xS1, G.yAxis + 38, 'V(0) = 0', { a: 'middle', c: 'tpu' }) + K.text(G.xD0, G.yAxis + 38, 'V(L) = V_{DS}', { a: 'middle', c: 'tpu' }) +
      K.note(8, G.yAxis + 6, 'x runs along\nthe channel', { to: [G.xS1 - 20, G.yAxis], from: [92, G.yAxis] }));
    return K.svg(640, G.yAxis + 48, s, { label: 'n-channel MOSFET with V_GS and V_DS applied and the x axis along the channel' });
  };

  /* band diagram from source to drain THROUGH THE CHANNEL (the lecturer's S to D picture).
     o: {w,h, bar: source-channel barrier in eV, vds, vch: volts dropped along the inverted channel (default vds),
         pin: pinched-off fraction of the channel (0), on: true|false (channel inverted?), els, field, gap:'eV_{DS}', st:{bands, ef, els, field, gap, names}} */
  function sm(t) { t = K.clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function chan(o, extra) {
    o = o || {};
    var W = o.w || 640, H = o.h || 300, x0 = o.padL || 78, x1 = W - (o.padR || 78), S = o.st || {}, on = o.on !== false;
    var bar = o.bar != null ? o.bar : (on ? 0.16 : 0.85), vds = o.vds || 0, vch = o.vch != null ? o.vch : vds, pin = o.pin || 0, eg = o.eg || 1.0, Es = 0.07;
    var xa = x0 + (x1 - x0) * 0.25, xb = x1 - (x1 - x0) * 0.25, j = o.j || 26, xc0 = xa + j / 2, xq = xb - j / 2 - pin * (xb - xa - j), xe = xb + j / 2;
    function mkEc(vd, vc, pn) {
      var q = xb - j / 2 - pn * (xb - xa - j);
      return function (x) { return Es + bar * sm((x - (xa - j / 2)) / j) - vc * K.clamp((x - xc0) / (q - xc0), 0, 1) - (bar + vd - vc) * sm((x - q) / (xe - q)); };
    }
    var ec = mkEc(vds, vch, pin), gh = o.ghost;
    function ev(x) { return ec(x) - eg; }
    var eTop = Es + bar + 0.12, eBot = Es - Math.max(vds, gh ? gh.vds : 0) - eg - 0.1, top = o.top == null ? 54 : o.top, ppe = o.ppe || Math.min(120, (H - top - 26) / (eTop - eBot));
    var G0 = {}, B = K.band({ yTop: top, eTop: eTop, ppe: ppe }), s = '', nm = o.names || ['n^+ source', on ? 'channel (inverted: n)' : 'channel (p)', 'n^+ drain'];
    if (o.tabs !== false) s += K.g(S.names, K.rect(x0, 12, xa - x0, 24, 'f-n') + K.rect(xa, 12, xb - xa, 24, on ? 'f-n' : 'f-p') + K.rect(xb, 12, x1 - xb, 24, 'f-n') + K.line(xa, 12, xa, 36, 'th') + K.line(xb, 12, xb, 36, 'th') +
      K.text((x0 + xa) / 2, 29, nm[0], { a: 'middle', c: 'tb' }) + K.text((xa + xb) / 2, 29, nm[1], { a: 'middle', c: 'tb' }) + K.text((xb + x1) / 2, 29, nm[2], { a: 'middle', c: 'tb' }));
    s += K.g(S.names, K.line(xa, 40, xa, H - 8, 'gd') + K.line(xb, 40, xb, H - 8, 'gd'));
    if (gh) {
      var ec2 = mkEc(gh.vds, gh.vch == null ? vch : gh.vch, gh.pin || 0);
      s += B.fn(ec2, xa, x1, 'bld', S.ghost) + B.fn(function (x) { return ec2(x) - eg; }, xa, x1, 'bld', S.ghost) + K.g(S.ghost, B.level(-gh.vds, xb - 4, x1, 'bld'));
      G0.ec2 = ec2;
    }
    s += B.fn(ec, x0, x1, 'k', S.bands) + B.fn(ev, x0, x1, 'k', S.bands);
    s += K.g(S.bands, B.label(x1 + 7, ec(x1), 'E_C') + B.label(x1 + 7, ev(x1), 'E_V'));
    if (vds === 0) s += K.g(S.ef, B.level(0, x0, x1, 'ef') + B.label(x0 - 7, 0, 'E_F', { a: 'end', c: 'tb' }));
    else s += K.g(S.ef, B.level(0, x0, xa + 4, 'ef') + B.level(-vds, xb - 4, x1, 'ef') + B.label(x0 - 7, 0, 'E_{FS}', { a: 'end', c: 'tb' }) + K.text(x1 + 7, B.Y(-vds) + 21, 'E_{FD}', { c: 'tb' }));
    if (vds && o.gap !== false) s += K.g(S.gap == null ? S.ef : S.gap, K.line(xa + 4, B.Y(0), x1 - 20, B.Y(0), 'gd') + B.gap(x1 - 34, 0, -vds, o.gap || 'eV_{DS}', { side: 'l' }));
    if (o.els !== false) {
      var e = B.els(ec, x0 + 8, xa - j / 2 - 4, 5) + B.els(ec, xe + 6, x1 - (vds && o.gap !== false ? 96 : 8), vds && o.gap !== false ? 3 : 5);
      s += K.g(S.els, e);
    }
    var G = Object.assign(G0, { x0: x0, x1: x1, xa: xa, xb: xb, xq: xq, xc0: xc0, xe: xe, ec: ec, ev: ev, W: W, H: H, bar: bar, Es: Es, vds: vds });
    if (extra) s += extra(B, G) || '';
    return K.svg(W, H, s, { label: o.label || 'Energy band diagram from source to drain through the channel' });
  }
  F.s3b_chan = chan;

  // card 2 of 3.5: gate on, V_DS on: bands tilt, electrons roll down = drift
  F.s3b_driftBand = function () {
    return chan({ h: 310, vds: 0.55, st: { bands: 1, names: 1, ef: 2, gap: 2, els: 1 } }, function (B, G) {
      var s = '', xm = (G.xc0 + G.xq) / 2;
      s += K.g(1, K.note(G.xa + 6, B.Y(G.ec(G.xa)) + 56, 'small barrier:\nthe gate lowered it', { to: [G.xa - 2, B.Y(G.ec(G.xa)) + 6], from: [G.xa + 18, B.Y(G.ec(G.xa)) + 40] }));
      s += K.g(3, K.arrow(G.xq - 20, 50, G.xc0 + 20, 50, 'gn') + K.text(xm, 44, 'field', { a: 'middle', c: 'tgn' }));
      s += K.g(3, K.el(xm - 50, B.Y(G.ec(xm - 50)) - 9) + K.el(xm + 20, B.Y(G.ec(xm + 20)) - 9) + K.arrow(xm - 38, B.Y(G.ec(xm - 38)) - 10, xm + 6, B.Y(G.ec(xm + 6)) - 10, 'bl') +
        K.text(xm + 40, B.Y(G.ec(xm)) - 26, 'electrons roll down', { a: 'middle', c: 'tbl' }));
      return s;
    });
  };

  // step 1 of the derivation: V_DS = 0, the gate and the channel are the two plates of a capacitor
  F.s3b_capStep = function () {
    var X = xs({ x: 140, y: 6, w: 360, ov: 1.4, vd: 0, aMax: 30, ovMax: 2, volts: ['0 V', 'V_{GS} > V_{th}', '0 V'], dots: false, noG: true, st: { inv: 2 } }), G = X.G, s = X.s, ys = G.ys, i, n = 8;
    var pl2 = '', mi = '';
    for (i = 0; i < n; i++) { var px = G.xS1 + (i + 0.5) * G.L / n; pl2 += K.text(px, G.gt + 14, '+', { a: 'middle', c: 'trd tb' }); mi += K.el(px, ys + G.aS / 2, 3.4); }
    s += K.g(2, pl2 + mi);
    s += K.g(1, K.note(8, ys - 30, 'gate = top plate', { to: [G.gx0 - 2, G.gt + 9], from: [112, ys - 30] }) + K.note(8, ys + 2, 'oxide between:\nC_{ox} per area', { to: [G.gx0 - 1, ys - 4], from: [108, ys] }));
    s += K.g(2, K.note(632, ys - 30, 'charge +Q\non the gate', { a: 'end', to: [G.gx1 - 14, G.gt + 9], from: [552, ys - 30] }) + K.note(632, ys + 40, 'charge −Q in the\nchannel: electrons', { a: 'end', to: [G.xD0 - 14, ys + 10], from: [540, ys + 36] }));
    s += K.g(3, K.text(320, G.bot + 44, 'Q_n = −C_{ox} (V_{GS} − V_{th})', { a: 'middle', c: 'tb lg' }) + K.text(320, G.bot + 64, 'charge per area of gate, the same at every x', { a: 'middle', c: 'nt' }));
    return K.svg(640, G.bot + 74, s, { label: 'The gate, oxide and channel as a parallel plate capacitor with V_DS = 0' });
  };

  /* zoom on the channel: the gate at V_GS above, the channel voltage V(x) below, and the wedge in between.
     Used as a figure and by the widget.  o: {vgs, vth, vds, nums:true (show numbers), st:{...}} */
  function wedge(o) {
    o = o || {};
    var vth = o.vth == null ? 1 : o.vth, vgs = o.vgs == null ? 3 : o.vgs, vds = o.vds == null ? 1 : o.vds, ov = vgs - vth, S = o.st || {}, nums = !!o.nums;
    var xa = 170, xb = 470, L = xb - xa, ys = 96, hb = 112, pv = 13, s = '';
    var vdEnd = Math.min(vds, Math.max(ov, 0)), aS = Math.max(0, ov) * pv, aD = Math.max(0, ov - vds) * pv, pinched = ov > 0 && vds >= ov - 1e-9, xp = xb;
    if (pinched && vds > ov) xp = xb - Math.min(0.3, 0.07 * (vds - ov)) * L;
    s += K.g(S.dev, K.rect(80, ys, 480, hb, 'f-p') + K.rect(80, ys, 90, hb, 'f-n') + K.rect(xb, ys, 90, hb, 'f-n') + K.rect(80, ys, 480, hb, 'th') + K.line(xa, ys, xa, ys + hb, 'th') + K.line(xb, ys, xb, ys + hb, 'th') +
      K.rect(xa, ys - 16, L, 16, 'f-ox') + K.rect(xa, ys - 16, L, 16, 'th') + K.rect(xa, ys - 40, L, 24, 'f-metal') + K.rect(xa, ys - 40, L, 24, 'th') +
      K.text(125, ys + 28, 'source', { a: 'middle', c: 'tb' }) + K.text(125, ys + 48, nums ? '0 V' : 'V = 0', { a: 'middle', c: 'tpu' }) +
      K.text(515, ys + 28, 'drain', { a: 'middle', c: 'tb' }) + K.text(515, ys + 48, nums ? fx(vds) + ' V' : 'V = V_{DS}', { a: 'middle', c: 'tpu' }) +
      K.text((xa + xb) / 2, ys - 23, nums ? 'gate: ' + fx(vgs) + ' V everywhere' : 'gate: V_{GS} everywhere', { a: 'middle', c: 'tb' }) + K.text(xb + 8, ys - 4, 'oxide', { c: 'sm' }) + K.text((xa + xb) / 2, ys + hb - 10, 'p body', { a: 'middle', c: 'sm' }));
    if (aS > 0) {
      var Wp = [[xa, ys], [xp, ys], [xp, ys + (pinched ? 0 : aD)], [xa, ys + aS]], dots = '', i;
      for (i = 0; i < 9; i++) { var px = xa + (i + 0.5) * (xp - xa) / 9, th = aS + ((pinched ? 0 : aD) - aS) * (px - xa) / (xp - xa); if (th > 9) { dots += K.el(px, ys + th * 0.3, 3); if (th > 24) dots += K.el(px + 8, ys + th * 0.68, 3); } }
      s += K.g(S.inv, poly(Wp, 'f-n') + poly(Wp, 'f-bl') + pl([[xa, ys + aS], [xp, ys + (pinched ? 0 : aD)]], 'bl') + dots);
      if (pinched) s += K.g(S.inv, K.circ(xp, ys, 5, 'pt'));
    }
    // V(x) under the device
    var py = 250, ph = 84, vmaxP = o.vmaxP || 4.4, Y = function (v) { return py + ph - v / vmaxP * ph; };
    var plot = K.arrow(xa - 4, py + ph, xb + 40, py + ph, 'k') + K.arrow(xa, py + ph + 4, xa, py - 12, 'k') + K.text(xa - 8, py - 6, 'V(x)', { a: 'end', c: 'tb' }) + K.text(xb + 46, py + ph + 5, 'x', { c: 'tb' }) +
      K.text(xa, py + ph + 20, 'x = 0', { a: 'middle', c: 'sm' }) + K.text(xb, py + ph + 20, 'x = L', { a: 'middle', c: 'sm' }) + K.line(xb, py + ph - 4, xb, py + ph + 4, 'k') +
      K.line(xa, ys + hb, xa, py + ph, 'gd') + K.line(xb, ys + hb, xb, py + ph, 'gd');
    if (vds > 0) {
      plot += pinched && xp < xb ? pl([[xa, Y(0)], [xp, Y(ov)], [xb, Y(vds)]], 'pu') : K.line(xa, Y(0), xb, Y(vds), 'pu');
      plot += K.line(xa - 4, Y(vds), xb, Y(vds), 'gd') + K.text(xa - 8, Y(vds) + 5, nums ? fx(vds) + ' V' : 'V_{DS}', { a: 'end', c: 'tpu' });
    } else plot += K.line(xa, Y(0), xb, Y(0), 'pu') + K.text(xb + 8, Y(0) - 8, 'V = 0 everywhere', { c: 'tpu sm' });
    s += K.g(S.vx, plot);
    // what the oxide feels at each end
    var a = nums ? fx(vgs) + ' − 0 = ' + fx(vgs) + ' V' : 'V_{GS} − 0', b = nums ? fx(vgs) + ' − ' + fx(vds) + ' = ' + fx(vgs - vds) + ' V' : 'V_{GS} − V_{DS}';
    s += K.g(S.ox, K.note(8, 24, 'gate to channel here:\n' + a, { to: [xa + 8, ys - 8], from: [112, 46] }) + K.note(632, 24, 'gate to channel here:\n' + b, { a: 'end', to: [xb - 8, ys - 8], from: [528, 46] }));
    return { s: s, xa: xa, xb: xb, xp: xp, ys: ys, aS: aS, aD: aD, pinched: pinched, ov: ov, hb: hb };
  }
  F.s3b_wedge = function () {
    var Wg = wedge({ vgs: 3, vds: 1.2, st: { dev: 1, vx: 2, ox: 3, inv: 4 } }), s = Wg.s;
    s += K.g(4, K.note(Wg.xa + 26, Wg.ys + Wg.aS + 34, 'thick: big voltage\nacross the oxide', { to: [Wg.xa + 14, Wg.ys + Wg.aS - 5], from: [Wg.xa + 40, Wg.ys + Wg.aS + 16] }) +
      K.note(Wg.xb - 24, Wg.ys + Wg.aS + 34, 'thin: smaller voltage\nacross the oxide', { a: 'end', to: [Wg.xb - 12, Wg.ys + Wg.aD + 2], from: [Wg.xb - 40, Wg.ys + Wg.aS + 16] }));
    return K.svg(640, 362, s, { label: 'The inversion layer is a wedge: thick at the source end and thin at the drain end' });
  };
  Wd.s3b_wedge = function (host) {
    K.widget(host, {
      controls: [
        { id: 'vgs', type: 'range', label: '$V_{GS}$', min: 1, max: 5, step: 0.5, value: 3, fmt: function (v) { return v + ' V'; } },
        { id: 'vds', type: 'range', label: '$V_{DS}$', min: 0, max: 4, step: 0.25, value: 0, fmt: function (v) { return v + ' V'; } }
      ],
      draw: function (st) { return K.svg(640, 362, wedge({ vgs: st.vgs, vds: st.vds, nums: true }).s, { label: 'Channel wedge' }); },
      readout: function (st) {
        var ov = st.vgs - 1, d = ov - st.vds;
        if (ov <= 0) return '$V_{GS} = V_{th} = 1$ V. No channel charge yet.';
        var t = 'Source end: $V_{GS} - V_{th} - 0 = ' + fx(ov) + '$ V of charge-making voltage. Drain end: $V_{GS} - V_{th} - V_{DS} = ' + fx(Math.max(0, d)) + '$ V.';
        if (st.vds === 0) return t + ' Same at both ends: a **flat layer**.';
        if (d > 1e-9) return t + ' Less at the drain: a **wedge**.';
        return t + ' **Nothing left at the drain end.** This is called pinch-off. Lesson 3.6.';
      }
    });
  };

  // step 3: charge per second through a line across the channel
  F.s3b_slab = function () {
    var s = '', A = [110, 200], Bp = [500, 200], C = [566, 112], D = [176, 112], f = function (t, u) { return [A[0] + (Bp[0] - A[0]) * t + (D[0] - A[0]) * u, A[1] + (D[1] - A[1]) * u]; };
    s += K.g(1, poly([A, Bp, C, D], 'f-n') + pl([A, Bp, C, D, A], 'k'));
    var dots = '', i, jj;
    for (i = 0; i < 9; i++) for (jj = 0; jj < 3; jj++) { var p = f((i + 0.5 + (jj % 2) * 0.3) / 9.3, (jj + 0.5) / 3); dots += K.el(p[0], p[1], 3); }
    s += K.g(1, dots + K.text(A[0] - 12, 164, 'source', { a: 'end', c: 'tb' }) + K.text(C[0] - 4, 164, 'drain', { c: 'tb' }));
    s += K.g(1, K.darrow(A[0] - 8, A[1] + 4, D[0] - 8, D[1] + 4, 'k') + K.text(A[0] + 14, 138, 'W', { c: 'tb', a: 'end' }) + K.darrow(A[0], A[1] + 18, Bp[0], Bp[1] + 18, 'k') + K.text((A[0] + Bp[0]) / 2, A[1] + 38, 'L', { a: 'middle', c: 'tb' }));
    s += K.g(1, K.text(320, 26, 'the channel seen from above: a sheet of electrons', { a: 'middle', c: 'tb' }));
    var t0 = 0.43, t1 = 0.56, q = [f(t0, 0), f(t1, 0), f(t1, 1), f(t0, 1)];
    s += K.g(2, poly(q, 'f-bl') + pl([f(t0, 0), f(t0, 1)], 'kk') + K.text(f(t0, 1)[0], f(t0, 1)[1] - 8, 'x', { a: 'middle', c: 'tb' }));
    s += K.g(2, K.note(8, 62, 'charge per area\nin this strip: Q_n(x)', { to: [f(0.47, 0.75)[0], f(0.47, 0.75)[1]], from: [150, 70] }));
    s += K.g(3, K.arrow(f(0.5, 0.5)[0], f(0.5, 0.5)[1], f(0.74, 0.5)[0], f(0.74, 0.5)[1], 'bl') + K.text(f(0.76, 0.5)[0], f(0.76, 0.5)[1] - 8, 'v_e', { c: 'tbl tb' }));
    s += K.g(3, K.note(632, 62, 'in 1 second the strip\nmoves a length v_e', { a: 'end', to: [f(t1, 1)[0] + 14, f(t1, 1)[1] + 4], from: [500, 80] }));
    s += K.g(4, K.arrow(470, 246, 250, 246, 'gn') + K.text(360, 266, 'field = dV/dx (points from drain to source)', { a: 'middle', c: 'tgn' }));
    return K.svg(640, 276, s, { label: 'A strip of channel charge of width W moving at velocity v_e past the point x' });
  };

  /* the integral as an area: charge-making voltage (V_GS - V_th - V) against the channel voltage V.
     o: {ov, vds, st:{line, area, tri}, sat:true (V_DS = V_GS - V_th: the area is a full triangle)} */
  F.s3b_area = function (o) {
    o = o || {}; var ov = o.ov || 3, vds = o.sat ? ov : (o.vds == null ? 1.8 : o.vds), S = o.st || { line: 1, area: 2, tri: 3 }, s = '';
    var P = K.plot({ x: 150, y: 44, w: 330, h: 200, xr: [0, ov * 1.22], yr: [0, ov * 1.18], xl: 'channel voltage V', xt: [], yl: 'V_{GS} − V_{th} − V' });
    P.add(K.g(S.area, K.path('M' + r(P.X(0)) + ' ' + r(P.Y(0)) + 'L' + r(P.X(0)) + ' ' + r(P.Y(ov)) + 'L' + r(P.X(vds)) + ' ' + r(P.Y(ov - vds)) + 'L' + r(P.X(vds)) + ' ' + r(P.Y(0)) + 'Z', 'f-bl')));
    if (!o.sat) P.add(K.g(S.tri, K.path('M' + r(P.X(0)) + ' ' + r(P.Y(ov)) + 'L' + r(P.X(vds)) + ' ' + r(P.Y(ov)) + 'L' + r(P.X(vds)) + ' ' + r(P.Y(ov - vds)) + 'Z', 'f-rd') + K.line(P.X(0), P.Y(ov), P.X(vds), P.Y(ov), 'gd') + K.line(P.X(vds), P.Y(ov), P.X(vds), P.Y(ov - vds), 'gd')));
    P.add(K.g(S.line, K.line(P.X(0), P.Y(ov), P.X(ov), P.Y(0), 'kk')));
    P.add(K.g(S.line, K.text(P.X(0) - 8, P.Y(ov) + 5, 'V_{GS} − V_{th}', { a: 'end' }) + K.line(P.X(ov), P.Y(0) - 4, P.X(ov), P.Y(0) + 4, 'k') + K.text(P.X(ov), P.Y(0) + 20, 'V_{GS} − V_{th}', { a: 'middle', c: 'sm' })));
    if (!o.sat) P.add(K.g(S.area, K.line(P.X(vds), P.Y(0), P.X(vds), P.Y(ov - vds), 'k') + K.text(P.X(vds), P.Y(0) + 20, 'V_{DS}', { a: 'middle', c: 'tpu tb' })));
    s += P.out();
    s += K.g(S.line, o.sat ? K.note(632, 70, 'the charge falls as V rises\nalong the channel', { a: 'end', to: [P.X(ov * 0.6) + 4, P.Y(ov * 0.4) - 4], from: [560, 92] }) : K.note(632, 196, 'the charge falls as V rises\nalong the channel', { a: 'end', to: [P.X(ov * 0.8) + 3, P.Y(ov * 0.2) - 3], from: [470, 202] }));
    if (o.sat) {
      s += K.g(S.area, K.text(P.X(ov * 0.3), P.Y(ov * 0.26), 'area =', { a: 'middle', c: 'tbl tb' }) + K.text(P.X(ov * 0.3), P.Y(ov * 0.26) + 19, '½ (V_{GS} − V_{th})^2', { a: 'middle', c: 'tbl tb' }));
      s += K.g(S.area, K.note(632, 160, 'V_{DS} has reached V_{GS} − V_{th}:\nthe whole triangle', { a: 'end', to: [P.X(ov) + 2, P.Y(0) - 8], from: [560, 178] }));
    } else {
      s += K.g(S.area, K.text(P.X(vds / 2), P.Y((ov - vds) / 2) + 14, 'area', { a: 'middle', c: 'tbl tb' }));
      s += K.g(S.tri, K.note(632, 70, 'missing corner:\na triangle, ½ V_{DS}^2', { a: 'end', to: [P.X(vds * 0.75), P.Y(ov - vds * 0.12)], from: [520, 74] }));
      s += K.g(S.tri, K.text(320, 322, 'area = (V_{GS} − V_{th}) V_{DS} − ½ V_{DS}^2', { a: 'middle', c: 'tb lg' }) + K.text(320, 342, 'rectangle minus triangle', { a: 'middle', c: 'nt' }));
    }
    return K.svg(640, o.sat ? 310 : 352, s, { label: 'The integral as the area under a straight line' });
  };

  // small V_DS: straight lines through the origin, one per gate voltage = a resistor set by the gate
  F.s3b_fan = function (o) {
    o = o || {}; var vth = 1, k = 1, s = '', P = K.plot({ x: 110, y: 40, w: 330, h: 190, xr: [0, 0.62], yr: [0, 2.3], xl: 'V_{DS} (small)', yl: 'I_{DS}' });
    [2, 3, 4].forEach(function (vg, i) {
      P.add(K.g(o.st ? i + 1 : 0, K.line(P.X(0), P.Y(0), P.X(0.56), P.Y(k * (vg - vth) * 0.56), 'kk') + K.text(P.X(0.56) + 8, P.Y(k * (vg - vth) * 0.56) + 5, 'V_{GS' + (i + 1) + '}', {})));
    });
    P.add(K.g(o.st ? 3 : 0, K.text(P.X(0.56) + 52, P.Y(k * 3 * 0.56) + 36, 'V_{GS3} > V_{GS2} > V_{GS1} > V_{th}', { c: 'sm' })));
    s += P.out();
    if (o.notes !== false) s += K.g(o.st ? 4 : 0, K.note(632, 236, 'each line is a resistor:\nslope = 1/R', { a: 'end', to: [P.X(0.45), P.Y(0.45) - 3], from: [496, 232] }) + K.note(8, 62, 'bigger V_{GS}:\nsteeper line,\nsmaller R', { to: [P.X(0.2), P.Y(0.62)], from: [90, 100] }));
    return K.svg(640, 270, s, { label: 'I_DS against V_DS at small V_DS for three gate voltages: straight lines through the origin' });
  };

  // what each term of the triode equation does
  Wd.s3b_terms = function (host) {
    var opts = { ref: [1, 'Nothing changed.'], W: [2, '$W$ doubled: a wider channel. Twice the charge passes each second. **Current $\\times 2$.**'], L: [0.5, '$L$ doubled: the same $V_{DS}$ over a longer channel. Half the field, so half the speed. **Current $\\times \\tfrac12$.**'],
      tox: [2, '$t_{ox}$ halved: $C_{ox} = \\varepsilon_0\\varepsilon_{ox}/t_{ox}$ doubles. Twice the channel charge. **Current $\\times 2$.**'], mu: [0.4, 'Holes instead of electrons (a pMOS): lower mobility $\\mu$, so slower carriers. **Less current.**'] };
    K.widget(host, {
      controls: [
        { id: 'ch', type: 'choice', label: 'Change', options: [['ref', 'nothing'], ['W', '$W \\times 2$'], ['L', '$L \\times 2$'], ['tox', '$t_{ox} \\div 2$'], ['mu', 'lower $\\mu$']], value: 'ref' },
        { id: 'vgs', type: 'range', label: '$V_{GS}$', min: 1, max: 4, step: 0.5, value: 3, fmt: function (v) { return v + ' V'; } }
      ],
      draw: function (st) {
        var m = opts[st.ch][0], vth = 1, ov = st.vgs - vth, s = '', P = K.plot({ x: 110, y: 40, w: 360, h: 200, xr: [0, 3.4], yr: [0, 9.6], xl: 'V_{DS}', yl: 'I_{DS}', xt: [[1, '1 V'], [2, '2 V'], [3, '3 V']] });
        function cur(mm, cls) { if (ov <= 0) return; var d = '', i, v; for (i = 0; i <= 60; i++) { v = ov * i / 60; d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(mm * (ov * v - v * v / 2))); } P.add(K.path(d, cls)); P.add(K.circ(P.X(ov), P.Y(mm * ov * ov / 2), 3.5, 'k')); }
        cur(1, st.ch === 'ref' ? 'kk' : 'gd'); if (st.ch !== 'ref') cur(m, 'kk');
        s += P.out();
        if (ov > 0) s += K.note(632, 60, 'the equation holds\nup to V_{DS} = V_{GS} − V_{th}', { a: 'end', to: [P.X(ov) + 4, P.Y((st.ch === 'ref' ? 1 : m) * ov * ov / 2) - 6], from: [520, 82] });
        if (st.ch !== 'ref' && ov > 0) s += K.text(P.X(ov) + 10, P.Y(ov * ov / 2) + (m > 1 ? 18 : -8), 'before', { c: 'tm sm' });
        return K.svg(640, 290, s, { label: 'Triode current against V_DS' });
      },
      readout: function (st) { return st.vgs <= 1 ? '$V_{GS} = V_{th}$: no channel, no current.' : opts[st.ch][1] + ' Now move $V_{GS}$: more $(V_{GS} - V_{th})$ means more charge and more current.'; }
    });
  };
  /* ==== end L35 ==== */

  /* ==== L36 ==== */
  /* ---------- lesson 3.6: pinch-off, saturation, real curves ---------- */
  // three cross-sections, one under the other: triode, pinch-off, beyond pinch-off
  F.s3b_pinchXs = function () {
    var s = '', rows = [[0.9, 'V_{DS} small', 'triode', 1], [2, 'V_{DS} = V_{GS} − V_{th}', 'pinch-off', 2], [3.4, 'V_{DS} > V_{GS} − V_{th}', 'saturation', 3]], y = 0, last;
    rows.forEach(function (rw) {
      var X = xs({ x: 168, y: y, w: 290, hb: 70, ov: 2, vd: rw[0], aMax: 22, ovMax: 2, dL: rw[0] > 2 ? 0.2 : null, bodyName: 'p' }), G = X.G, t = '';
      t += X.s + K.text(8, G.ys + 18, rw[1], { c: 'tb' }) + K.text(8, G.ys + 40, rw[2], { c: 'tpu tb' });
      if (rw[3] === 1) t += K.note(632, G.ys + 2, 'a wedge:\nthin at the drain', { a: 'end', to: [G.xD0 - 16, G.ys + 9], from: [520, G.ys + 4] });
      if (rw[3] === 2) t += K.note(632, G.ys + 2, 'zero charge at\nthe drain end:\npinch-off', { a: 'end', to: [G.xD0 - 2, G.ys + 2], from: [520, G.ys + 4] });
      if (rw[3] === 3) t += K.note(632, G.ys + 2, 'pinch point moves\ntowards the source', { a: 'end', to: [G.xp + 2, G.ys + 3], from: [500, G.ys + 4] }) +
        K.note(632, G.ys + 58, 'no channel here:\ndepleted', { a: 'end', to: [(G.xp + G.xD0) / 2, G.ys + 8], from: [520, G.ys + 50] });
      s += K.g(rw[3], t); y += 146; last = G;
    });
    return K.svg(640, last.bot + 28, s, { label: 'Channel shape for small V_DS, at pinch-off and beyond pinch-off' });
  };

  // source to drain band diagram at pinch-off, with a bigger V_DS as a blue ghost
  F.s3b_pinchBand = function () {
    return chan({ h: 400, vds: 0.9, vch: 0.45, pin: 0.15, ghost: { vds: 1.4, pin: 0.18 }, names: ['n^+ source', 'channel', 'n^+ drain'], st: { bands: 1, names: 1, ef: 1, gap: 1, els: 1, ghost: 3 } }, function (B, G) {
      var s = '', yb = B.Y(G.ec(G.xa + 4)), xm = (G.xc0 + G.xq) / 2, yq = B.Y(G.ec(G.xq)), ye = B.Y(G.ec(G.xe));
      s += K.g(1, K.note(G.xa - 12, yb + 50, 'source barrier', { a: 'end', to: [G.xa + 2, yb + 2], from: [G.xa - 30, yb + 38] }) +
        K.note(xm - 50, B.Y(G.ec(xm)) - 40, 'channel: gentle slope', { a: 'middle', to: [xm - 30, B.Y(G.ec(xm - 30)) - 4], from: [xm - 40, B.Y(G.ec(xm)) - 34] }) +
        K.note(G.xq - 24, G.H - 30, 'pinched-off part:\nsteep drop', { a: 'end', to: [(G.xq + G.xe) / 2 - 2, B.Y(G.ev((G.xq + G.xe) / 2)) + 4], from: [G.xq - 20, G.H - 40] }));
      s += K.g(2, K.el(G.xq - 4, yq - 9) + K.arrow(G.xq + 6, yq - 12, (G.xq + G.xe) / 2 + 16, (yq + ye) / 2 - 10, 'bl') +
        K.text(G.xq + 2, yq - 26, 'swept down', { a: 'middle', c: 'tbl' }));
      s += K.g(3, K.note(G.xq - 26, yq + 34, 'bigger V_{DS} (blue):\nonly the drop grows', { a: 'end', to: [G.xe - 6, B.Y(G.ec2(G.xe - 6)) + 2], from: [G.xq - 22, yq + 30] }));
      return s;
    });
  };

  // the family of output curves with the pinch-off locus and the two regions
  F.s3b_family = function (o) {
    o = o || {}; var st = o.st ? { curves: 1, locus: 2 } : {}, P = iv({ x: 90, y: 70, w: 400, h: 220, vmax: 6, list: [2, 3, 4, 5], vth: 1, k: 1, locus: true, st: st }), s = '';
    s += P.out();
    var lt = P.locusTop;
    s += K.g(o.st ? 2 : 0, K.note(lt[0] + 8, lt[1] - 4, 'pinch-off: V_{DS} = V_{GS} − V_{th}', { a: 'start' }));
    s += K.g(o.st ? 3 : 0, K.text(P.X(0.8), 26, 'triode', { a: 'middle', c: 'tb' }) + K.text(P.X(4.2), 26, 'saturation', { a: 'middle', c: 'tb' }) + K.arrow(P.X(0.8), 32, P.X(0.8), 46, 'gd', 5) + K.arrow(P.X(4.2), 32, P.X(4.2), 46, 'gd', 5));
    if (o.notes !== false) s += K.g(o.st ? 4 : 0, K.text(P.X(0.8), 342, 'left of the line:', { a: 'middle', c: 'nt' }) + K.text(P.X(0.8), 360, 'a resistor set by V_{GS}', { a: 'middle', c: 'nt' }) +
      K.text(P.X(4.2), 342, 'right of the line: flat,', { a: 'middle', c: 'nt' }) + K.text(P.X(4.2), 360, 'a current source set by V_{GS}', { a: 'middle', c: 'nt' }));
    return K.svg(640, o.notes === false ? 330 : 370, s, { label: 'Output characteristics: I_DS against V_DS for four gate voltages, with the pinch-off locus' });
  };

  // central widget: V_GS and V_DS move the channel and the operating point
  Wd.s3b_ivx = function (host) {
    var vth = 1, k = 0.5;
    K.widget(host, {
      controls: [
        { id: 'vgs', type: 'range', label: '$V_{GS}$', min: 0, max: 5, step: 0.25, value: 3, fmt: function (v) { return v + ' V'; } },
        { id: 'vds', type: 'range', label: '$V_{DS}$', min: 0, max: 6, step: 0.25, value: 0.5, fmt: function (v) { return v + ' V'; } }
      ],
      draw: function (st) {
        var ov = st.vgs - vth, X = xs({ x: 30, y: 0, w: 320, hb: 84, ov: ov, vd: st.vds, aMax: 24, ovMax: 4, dL: ov > 0 && st.vds > ov ? Math.min(0.24, 0.05 * (st.vds - ov)) : null, volts: ['0 V', fx(st.vgs) + ' V', fx(st.vds) + ' V'], bodyName: 'p' }), G = X.G, a = X.s;
        if (G.pinched) a += K.note(G.xD0 + 6, G.bot + 24, G.dL > 0.005 ? 'pinched off: the\nchannel stops short' : 'pinch-off', { a: 'middle', to: [G.xp, G.ys + 4], from: [G.xD0 - 20, G.bot + 12] });
        else if (ov <= 0) a += K.note(190, G.bot + 24, 'no channel: off', { a: 'middle' });
        var A = K.svg(380, G.bot + 60, a, { label: 'Cross-section' });
        var P = iv({ x: 50, y: 34, w: 230, h: 210, vmax: 6, imax: 4.4, list: [2, 3, 4, 5], vth: vth, k: k, locus: true, labels: true, names: ['2 V', '3 V', '4 V', '5 V'], hi: st.vgs > vth ? st.vgs : null, pt: [st.vgs, st.vds], xl: 'V_{DS}', yl: 'I_{DS} (mA)', xt: [[2, '2'], [4, '4'], [6, '6 V']], yt: [[2, '2'], [4, '4']] });
        var b = P.out() + K.text(340, 24, 'V_{GS}', { a: 'middle', c: 'sm tb' });
        var B2 = K.svg(380, 310, b, { label: 'Output curves with the operating point' });
        return K.pair(A, B2);
      },
      readout: function (st) {
        var ov = st.vgs - vth, I = ids(st.vgs, st.vds, vth, k, 0);
        if (ov <= 0) return '$V_{GS} \\le V_{th} = 1$ V: no inversion layer. **Off**, $I_{DS} = 0$.';
        var t = '$V_{GS} - V_{th} = ' + fx(ov) + '$ V. $I_{DS} = ' + fx(I) + '$ mA. ';
        if (st.vds === 0) return t + 'No $V_{DS}$: a flat channel, no current.';
        if (st.vds < ov - 1e-9) return t + '$V_{DS} < V_{GS} - V_{th}$: **triode**. The channel reaches the drain. More $V_{DS}$, more current.';
        if (Math.abs(st.vds - ov) < 1e-9) return t + '$V_{DS} = V_{GS} - V_{th}$: **pinch-off**. The drain end just reaches zero.';
        return t + '$V_{DS} > V_{GS} - V_{th}$: **saturation**. More $V_{DS}$ only makes the depleted gap longer. The current stays flat.';
      }
    });
  };

  // Tutorial 3 Q5: one output curve with the regions, and the two cross-sections
  F.s3b_q5 = function () {
    var s = '', P = K.plot({ x: 90, y: 40, w: 400, h: 160, xr: [0, 6], yr: [0, 2.7], xl: 'V_{DS}', yl: 'I_{DS}' });
    function cur(lm, a, b, cls) { var d = '', i, v; for (i = 0; i <= 60; i++) { v = a + (b - a) * i / 60; d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(ids(3, v, 1, 1, lm))); } return K.path(d, cls); }
    P.add(K.g(1, cur(0, 0, 2, 'kk')));
    P.add(K.g(2, cur(0, 2, 6, 'kk') + K.line(P.X(2), P.Y(0), P.X(2), P.Y(2), 'gd') + K.circ(P.X(2), P.Y(2), 5, 'pt')));
    P.add(K.g(5, K.path('M' + r(P.X(2)) + ' ' + r(P.Y(2)) + 'L' + r(P.X(6)) + ' ' + r(P.Y(2.36)), 'bld')));
    s += P.out();
    s += K.g(2, K.text(P.X(2), P.Y(0) + 20, 'V_{GS} − V_{th}', { a: 'middle', c: 'sm' }) + K.text(P.X(0.9), P.Y(2.45), '(i) triode', { a: 'middle', c: 'tb' }) + K.text(P.X(4.1), P.Y(2.6), 'saturation', { a: 'middle', c: 'tb' }) +
      K.note(8, 150, '(ii) pinch-off', { to: [P.X(2) - 6, P.Y(2) + 3], from: [70, 146] }) + K.text(P.X(6) + 8, P.Y(2) + 14, 'ideal', { c: 'sm' }) + K.text(P.X(3), P.Y(0) - 10, 'one V_{GS} > V_{th}', { a: 'start', c: 'sm tm' }));
    s += K.g(5, K.text(P.X(6) + 8, P.Y(2.36) - 4, 'real (channel', { c: 'sm tbl' }) + K.text(P.X(6) + 8, P.Y(2.36) + 13, 'length modulation)', { c: 'sm tbl' }));
    var A = xs({ x: 34, y: 254, w: 270, hb: 64, ov: 2, vd: 0.9, aMax: 20, ovMax: 2, back: false, bodyName: 'p' }), Bx = xs({ x: 352, y: 254, w: 270, hb: 64, ov: 2, vd: 2, aMax: 20, ovMax: 2, back: false, bodyName: 'p' });
    s += K.g(3, A.s + K.text(34, 250, '(i) triode: V_{DS} < V_{GS} − V_{th}', { c: 'tb sm' }));
    s += K.g(4, Bx.s + K.text(352, 250, '(ii) pinch-off: V_{DS} = V_{GS} − V_{th}', { c: 'tb sm' }) + K.note(632, Bx.G.bot + 26, 'channel just reaches zero at D', { a: 'end', to: [Bx.G.xD0 - 3, Bx.G.ys + 3], from: [560, Bx.G.bot + 14] }));
    return K.svg(640, Bx.G.bot + 36, s, { label: 'Tutorial 3 Q5: output curve with the triode region and pinch-off, and the two cross-sections' });
  };

  // channel length modulation: the pinch point moves, L shrinks, the flat lines tilt and meet at -V_A
  F.s3b_clm = function () {
    var s = '', X = xs({ x: 170, y: 0, w: 320, hb: 64, ov: 2, vd: 4, dL: 0.26, aMax: 22, ovMax: 2, back: false, bodyName: 'p' }), G = X.G, yA = G.bot + 22;
    s += K.g(1, X.s + K.darrow(G.xS1, yA, G.xp, yA, 'pu') + K.text((G.xS1 + G.xp) / 2, yA + 18, 'L − ΔL', { a: 'middle', c: 'tpu' }) + K.darrow(G.xp, yA, G.xD0, yA, 'og') + K.text((G.xp + G.xD0) / 2, yA + 18, 'ΔL', { a: 'middle', c: 'nt' }) +
      K.line(G.xp, G.ys + 4, G.xp, yA, 'gd') + K.note(8, G.ys + 20, 'more V_{DS}:\nΔL grows', { to: [G.xp - 4, G.ys + 4], from: [100, G.ys + 18] }));
    var y0 = yA + 46, lam = 0.25, VA = 1 / lam, P = K.plot({ x: 30, y: y0, w: 470, h: 200, xr: [-4.8, 6], yr: [0, 6.1], xl: 'V_{DS}', yl: 'I_{DS}' }), cs = '', gs = '', ex = '';
    [2, 3, 4].forEach(function (vg) {
      var ov = vg - 1, d = '', d0 = '', i, v;
      for (i = 0; i <= 80; i++) { v = 6 * i / 80; d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(ids(vg, v, 1, 0.5, lam))); d0 += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(ids(vg, v, 1, 0.5, 0))); }
      gs += K.path(d0, 'gd'); cs += K.path(d, 'kk') + K.text(P.X(6) + 6, P.Y(ids(vg, 6, 1, 0.5, lam)) + 5, 'V_{GS} = ' + vg + ' V', { c: 'sm' });
      ex += K.line(P.X(-VA), P.Y(0), P.X(ov), P.Y(ids(vg, ov, 1, 0.5, lam)), 'bld');
    });
    P.add(K.g(2, gs)); P.add(K.g(3, cs)); P.add(K.g(4, ex + K.circ(P.X(-VA), P.Y(0), 4, 'pt')));
    s += P.out();
    s += K.g(2, K.note(8, y0 + 4, 'grey lines: ideal, flat', {}));
    s += K.g(3, K.note(632, y0 + 4, 'real: rises a little', { a: 'end', to: [P.X(3.7), P.Y(ids(4, 3.7, 1, 0.5, lam)) - 4], from: [540, y0 + 10] }));
    s += K.g(4, K.text(P.X(-VA), P.Y(0) + 22, '−V_A', { a: 'middle', c: 'tpu tb' }) + K.note(P.X(-VA) + 4, P.Y(0) - 70, 'all the lines\nmeet at −V_A', { to: [P.X(-VA) + 3, P.Y(0) - 6], from: [P.X(-VA) + 10, P.Y(0) - 50] }));
    return K.svg(640, y0 + 250, s, { label: 'Channel length modulation: the pinch point moves towards the source and the saturation lines tilt up, meeting at minus V_A' });
  };

  // output curves cut at one V_DS give the transfer curve
  F.s3b_transfer = function () {
    var s = '', P = iv({ x: 40, y: 40, w: 220, h: 200, vmax: 6, imax: 9, list: [2, 3, 4, 5], vth: 1, k: 1, labels: false, xt: [[5, 'fixed V_{DS}']], st: { curves: 1 } });
    var T = K.plot({ x: 350, y: 40, w: 190, h: 200, xr: [0, 5.6], yr: [0, 9], xl: 'V_{GS}', yl: 'I_{DS}', xt: [[1, 'V_{th}'], [2, '2'], [3, '3'], [4, '4'], [5, '5 V']] });
    var dots = '', guide = '', dots2 = '';
    [2, 3, 4, 5].forEach(function (vg) {
      var I = ids(vg, 5, 1, 1, 0);
      dots += K.circ(P.X(5), P.Y(I), 4.5, 'pt'); guide += K.line(P.X(5) + 6, P.Y(I), T.X(vg) - 6, T.Y(I), 'gd'); dots2 += K.circ(T.X(vg), T.Y(I), 4.5, 'pt');
      P.add(K.g(1, K.text(P.X(5.2), P.Y(I) - 6, String(vg), { c: 'sm', a: 'start' })));
    });
    P.add(K.g(1, K.line(P.X(5), P.Y(0), P.X(5), P.Y(9), 'rdd')));
    s += P.out() + K.text(P.X(5.5), 30, 'V_{GS} (V)', { c: 'sm', a: 'middle' });
    s += K.g(2, dots + guide + dots2);
    T.add(K.g(3, K.path((function () { var d = '', i, v; for (i = 0; i <= 50; i++) { v = 1 + 4.2 * i / 50; d += (i ? 'L' : 'M') + r(T.X(v)) + ' ' + r(T.Y(0.5 * (v - 1) * (v - 1))); } return d; })(), 'kk')));
    T.add(K.g(4, K.line(T.X(1), T.Y(0), T.X(5.5), T.Y(0.5 * 4.5), 'bl')));
    s += T.out();
    s += K.g(1, K.text(150, 318, 'output: I_{DS} against V_{DS}', { a: 'middle', c: 'tb' }));
    s += K.g(3, K.text(445, 318, 'transfer: I_{DS} against V_{GS}', { a: 'middle', c: 'tb' }) + K.note(636, 84, 'saturation:\na parabola', { a: 'end', to: [T.X(4.75) + 4, T.Y(6.9)], from: [566, 92] }));
    s += K.g(4, K.note(636, 160, 'triode,\nsmall V_{DS}:\na line', { a: 'end', to: [T.X(5.4) + 2, T.Y(2.2) - 2], from: [576, 172] }));
    return K.svg(640, 328, s, { label: 'Reading the transfer characteristic off the output characteristics' });
  };
  /* ==== end L36 ==== */

  /* ==== L37 ==== */
  /* ---------- lesson 3.7: the four types and CMOS ---------- */
  var TYPES = {
    ne: { n: 'nMOS enhancement', t: 'n', vth: 1.5, dep: false, sign: 'V_{th} > 0', off: 'off at V_{GS} = 0' },
    nd: { n: 'nMOS depletion', t: 'n', vth: -2, dep: true, sign: 'V_{th} < 0', off: 'on at V_{GS} = 0' },
    pe: { n: 'pMOS enhancement', t: 'p', vth: -1.5, dep: false, sign: 'V_{th} < 0', off: 'off at V_{GS} = 0' },
    pd: { n: 'pMOS depletion', t: 'p', vth: 2, dep: true, sign: 'V_{th} > 0', off: 'on at V_{GS} = 0' }
  };
  // overdrive (always >= 0 when on) for a type at a gate voltage
  function ovOf(T, vgs) { return T.t === 'n' ? vgs - T.vth : T.vth - vgs; }
  // signed saturation current, k = 0.5: + for nMOS, - for pMOS
  function isat(T, vgs) { var ov = ovOf(T, vgs); return ov > 0 ? (T.t === 'n' ? 1 : -1) * 0.5 * ov * ov : 0; }

  // the four types at V_GS = 0, 2 x 2
  F.s3b_types = function (o) {
    o = o || {}; var s = '', keys = o.only ? [o.only] : ['ne', 'pe', 'nd', 'pd'], pos = o.only ? [[175, 0]] : [[22, 0], [342, 0], [22, 190], [342, 190]];
    keys.forEach(function (key, i) {
      var T = TYPES[key], x = pos[i][0], y = pos[i][1], X = xs({ x: x, y: y + 22, w: 276, hb: 62, type: T.t, implant: T.dep, aImp: 12, back: false, volts: o.only ? ['0 V', 'V_{GS} = 0', '0 V'] : null, bodyName: T.t === 'n' ? 'p body' : 'n body' }), G = X.G, t = '';
      t += K.text(x, y + 14, T.n, { c: 'tb' }) + X.s;
      t += K.text(x + 138, G.bot + 24, T.dep ? 'channel at V_{GS} = 0: normally on' : 'no channel at V_{GS} = 0: normally off', { a: 'middle', c: 'sm' });
      t += K.text(x + 138, G.bot + 44, T.sign, { a: 'middle', c: 'tpu tb' });
      if (T.dep && o.only) t += K.note(632, G.ys + 34, T.t === 'n' ? 'built-in\nn layer' : 'built-in\np layer', { a: 'end', to: [G.xD0 - 20, G.ys + 7], from: [570, G.ys + 26] });
      s += K.g(o.only || o.nost ? 0 : i + 1, t);
    });
    return K.svg(640, o.only ? 200 : 376, s, { label: 'The four MOSFET types at zero gate voltage' });
  };

  // four transfer curves in one picture (signed current: nMOS up, pMOS down)
  F.s3b_transfer4 = function (o) {
    o = o || {}; var only = o.only, s = '', P = K.plot({ x: 70, y: 30, w: 440, h: 300, xr: [-5, 5], yr: [-6.4, 6.4], xl: null, yl: 'I_{DS}', xt: [[-4, '−4'], [4, '4 V']] });
    var cls = { ne: 'bl', nd: 'bld', pe: 'rd', pd: 'rdd' }, step = { ne: 1, nd: 2, pe: 3, pd: 4 }, keys = only === 'p' ? ['pe', 'pd'] : ['ne', 'nd', 'pe', 'pd'];
    keys.forEach(function (key) {
      var T = TYPES[key], d = '', i, v, a = T.t === 'n' ? T.vth : -5, b = T.t === 'n' ? 5 : T.vth, pts = [];
      for (i = 0; i <= 60; i++) { v = a + (b - a) * i / 60; var I = isat(T, v); if (Math.abs(I) <= 6.3) pts.push([v, I]); }
      pts.forEach(function (p, j) { d += (j ? 'L' : 'M') + r(P.X(p[0])) + ' ' + r(P.Y(p[1])); });
      var end = T.t === 'n' ? pts[pts.length - 1] : pts[0], lab = T.n.replace('enhancement', 'enh.').replace('depletion', 'depl.');
      var t = K.path(d, cls[key]) + K.circ(P.X(T.vth), P.Y(0), 4, 'pt') + K.text(P.X(T.vth), P.Y(0) + (T.t === 'n' ? 20 : -10), T.vth > 0 ? '+' + fx(T.vth) : '−' + fx(-T.vth), { a: 'middle', c: 'sm tpu' });
      t += K.text(P.X(end[0]) + (T.t === 'n' ? 8 : -8), P.Y(end[1]) + 5, lab, { a: T.t === 'n' ? 'start' : 'end', c: T.t === 'n' ? 'tbl sm' : 'trd sm' });
      if (T.dep) t += K.circ(P.X(0), P.Y(isat(T, 0)), 4.5, 'pt') ;
      P.add(K.g(o.st ? step[key] : 0, t));
    });
    s += P.out();
    s += K.text(P.X(5) + 4, P.Y(0) + 24, 'V_{GS}', { c: 'tb' });
    s += K.g(o.st ? 5 : 0, K.note(76, 96, 'at V_{GS} = 0:\nenhancement: no current\ndepletion: current flows', { a: 'start' }));
    s += K.text(632, 256, 'solid: enhancement', { a: 'end', c: 'sm' }) + K.text(632, 274, 'dashed: depletion', { a: 'end', c: 'sm' }) + (only ? '' : K.text(632, 298, 'blue: n-channel', { a: 'end', c: 'tbl sm' }) + K.text(632, 316, 'red: p-channel', { a: 'end', c: 'trd sm' }));
    s += K.g(o.st ? 1 : 0, (only ? '' : K.text(P.X(-4.8), P.Y(5.6), 'nMOS: I_{DS} > 0', { c: 'sm tm' })) + K.text(P.X(0.3), P.Y(-5.6), 'pMOS: I_{DS} < 0', { c: 'sm tm' }));
    return K.svg(640, 380, s, { label: 'Transfer characteristics of the four MOSFET types' });
  };

  // widget: pick a type, move V_GS, see the channel and the point on its transfer curve
  Wd.s3b_types = function (host) {
    K.widget(host, {
      controls: [
        { id: 'ty', type: 'choice', label: 'Type', options: [['ne', 'nMOS enh.'], ['nd', 'nMOS depl.'], ['pe', 'pMOS enh.'], ['pd', 'pMOS depl.']], value: 'ne' },
        { id: 'vgs', type: 'range', label: '$V_{GS}$', min: -5, max: 5, step: 0.5, value: 0, fmt: function (v) { return v + ' V'; } }
      ],
      draw: function (st) {
        var T = TYPES[st.ty], ov = ovOf(T, st.vgs), X = xs({ x: 30, y: 0, w: 320, hb: 80, type: T.t, ov: ov, vd: 0, aMax: 26, ovMax: 5, volts: ['0 V', fx(st.vgs) + ' V', '0 V'], bodyName: T.t === 'n' ? 'p body' : 'n body' }), G = X.G;
        var a = X.s + K.text(190, G.bot + 44, ov > 0 ? 'channel: ' + (T.t === 'n' ? 'electrons' : 'holes') : 'no channel', { a: 'middle', c: ov > 0 ? (T.t === 'n' ? 'tbl tb' : 'trd tb') : 'tb' });
        var A = K.svg(380, G.bot + 56, a, { label: 'Cross-section' });
        var P = K.plot({ x: 40, y: 30, w: 290, h: 230, xr: [-5, 5], yr: [-6.4, 6.4], xl: null, yl: 'I_{DS}', xt: [[-4, '−4'], [4, '4']] }), d = '', i, v;
        var a1 = T.t === 'n' ? T.vth : -5, b1 = T.t === 'n' ? 5 : T.vth;
        for (i = 0; i <= 50; i++) { v = a1 + (b1 - a1) * i / 50; var I = isat(T, v); if (Math.abs(I) <= 6.3) d += (d ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(I)); }
        P.add(K.path(d, T.t === 'n' ? 'bl' : 'rd') + K.line(P.X(T.vth), P.Y(0) - 5, P.X(T.vth), P.Y(0) + 5, 'pu') + K.text(P.X(T.vth), P.Y(0) + (T.t === 'n' ? 20 : -10), 'V_{th}', { a: 'middle', c: 'tpu sm' }));
        var Iv = Math.max(-6.3, Math.min(6.3, isat(T, st.vgs)));
        P.add(K.circ(P.X(st.vgs), P.Y(Iv), 6, 'pt'));
        return K.pair(A, K.svg(380, 280, P.out() + K.text(P.X(5) + 2, P.Y(0) + 24, 'V_{GS}', { c: 'tb' }), { label: 'Transfer characteristic' }));
      },
      readout: function (st) {
        var T = TYPES[st.ty], ov = ovOf(T, st.vgs), sgn = T.vth > 0 ? '+' : '−';
        var t = '**' + T.n + '**: $V_{th} = ' + sgn + fx(Math.abs(T.vth)) + '$ V. ';
        if (ov > 0) return t + 'The gate holds a channel of **' + (T.t === 'n' ? 'electrons' : 'holes') + '**. On.' + (st.vgs === 0 ? ' Even at $V_{GS} = 0$: **normally on**.' : '');
        return t + 'No channel. Off.' + (st.vgs === 0 ? ' At $V_{GS} = 0$ it is off: **normally off**.' : ' Move $V_{GS}$ ' + (T.t === 'n' ? 'up' : 'down') + ' past $V_{th}$.');
      }
    });
  };

  // CMOS cross-section: nMOS in the p substrate, pMOS in an n-well, gates tied (in), drains tied (out)
  F.s3b_cmos = function () {
    var s = '', yt = 160, yb = 300, dn = 38, gt = yt - 9 - 16;
    function dev(x0, w, f) { return K.rect(x0, yt, w, dn, f) + K.rect(x0, yt, w, dn, 'th'); }
    function gate(x0, x1) { return K.rect(x0, yt - 9, x1 - x0, 9, 'f-ox') + K.rect(x0, yt - 9, x1 - x0, 9, 'th') + K.rect(x0, gt, x1 - x0, 16, 'f-metal') + K.rect(x0, gt, x1 - x0, 16, 'th'); }
    function con(x) { return K.rect(x - 16, yt - 9, 32, 9, 'f-metal') + K.rect(x - 16, yt - 9, 32, 9, 'th'); }
    s += K.g(1, K.rect(20, yt, 600, yb - yt, 'f-p') + K.rect(20, yt, 600, yb - yt, 'th') + K.text(150, yb - 14, 'p substrate', { a: 'middle', c: 'tb' }));
    s += K.g(1, dev(40, 64, 'f-n') + dev(176, 64, 'f-n') + gate(104, 176) + con(72) + con(208) + K.text(72, yt + 26, 'n^+', { a: 'middle' }) + K.text(208, yt + 26, 'n^+', { a: 'middle' }) +
      K.text(72, yt + 58, 'S', { a: 'middle', c: 'tb' }) + K.text(208, yt + 58, 'D', { a: 'middle', c: 'tb' }) + K.text(140, yt + 78, 'nMOS', { a: 'middle', c: 'tbl tb' }));
    s += K.g(2, K.rect(290, yt, 320, 108, 'f-n') + K.rect(290, yt, 320, 108, 'th') + K.text(560, yt + 98, 'n-well', { a: 'middle', c: 'tb' }) +
      dev(316, 64, 'f-p') + dev(452, 64, 'f-p') + K.rect(546, yt, 44, dn, 'f-n') + K.rect(546, yt, 44, dn, 'th') + gate(380, 452) + con(348) + con(484) + con(568) +
      K.text(348, yt + 26, 'p^+', { a: 'middle' }) + K.text(484, yt + 26, 'p^+', { a: 'middle' }) + K.text(568, yt + 26, 'n^+', { a: 'middle' }) +
      K.text(348, yt + 58, 'D', { a: 'middle', c: 'tb' }) + K.text(484, yt + 58, 'S', { a: 'middle', c: 'tb' }) + K.text(416, yt + 78, 'pMOS', { a: 'middle', c: 'trd tb' }));
    var w = '';
    w += K.line(140, gt, 140, 60, 'k') + K.line(416, gt, 416, 60, 'k') + K.line(140, 60, 416, 60, 'k') + node(278, 60) + K.line(278, 60, 278, 40, 'k') + term(278, 36) + K.text(290, 40, 'V_{in}', { c: 'tpu tb' });
    w += K.line(208, yt - 9, 208, 100, 'k') + K.line(348, yt - 9, 348, 100, 'k') + K.line(208, 100, 348, 100, 'k') + node(278, 100) + K.line(278, 100, 278, 128, 'k') + term(278, 132) + K.text(290, 138, 'V_{out}', { c: 'tpu tb' });
    w += K.line(72, yt - 9, 72, 116, 'k') + term(72, 112) + K.text(60, 116, '0 V', { a: 'end', c: 'tpu tb' });
    w += K.line(484, yt - 9, 484, 116, 'k') + K.line(568, yt - 9, 568, 116, 'k') + K.line(484, 116, 568, 116, 'k') + K.line(526, 116, 526, 96, 'k') + term(526, 92) + K.text(540, 96, 'V_{DD}', { c: 'tpu tb' });
    s += K.g(3, w);
    return K.svg(640, yb + 8, s, { label: 'CMOS cross-section: nMOS in the p substrate and pMOS in an n-well' });
  };

  // CMOS inverter schematic. o: {vin: 'lo'|'hi'|null}
  function cmosSch(o) {
    o = o || {}; var s = '', lo = o.vin === 'lo', hi = o.vin === 'hi', pOn = lo, nOn = hi, x = 300;
    var p = fet(x, 112, { p: true, cls: o.vin && !pOn ? 'gd' : 'k' }), n = fet(x, 232, { cls: o.vin && !nOn ? 'gd' : 'k' });
    s += K.line(220, 40, 420, 40, 'k') + K.text(430, 45, 'V_{DD}', { c: 'tpu tb' }) + K.line(x + 22, 40, x + 22, 74, 'k');
    s += p.s + n.s + K.line(x + 22, 150, x + 22, 194, 'k') + node(x + 22, 172) + K.line(x + 22, 172, 420, 172, 'k') + term(424, 172) + K.text(436, 177, 'out', { c: 'tb' });
    s += K.line(x + 22, 270, x + 22, 290, 'k') + gnd(x + 22, 290);
    s += K.line(258, 112, 230, 112, 'k') + K.line(258, 232, 230, 232, 'k') + K.line(230, 112, 230, 232, 'k') + node(230, 172) + K.line(230, 172, 172, 172, 'k') + term(168, 172) + K.text(156, 177, 'in', { a: 'end', c: 'tb' });
    s += K.text(x + 40, 116, 'pMOS', { c: 'trd tb' }) + K.text(x + 40, 236, 'nMOS', { c: 'tbl tb' });
    if (o.vin) {
      s += K.text(x + 40, 136, pOn ? 'ON' : 'off', { c: pOn ? 'tb' : 'tm' }) + K.text(x + 40, 256, nOn ? 'ON' : 'off', { c: nOn ? 'tb' : 'tm' });
      s += K.text(156, 197, lo ? '0 V' : 'V_{DD}', { a: 'end', c: 'tpu' }) + K.text(436, 197, lo ? 'V_{DD}' : '0 V', { c: 'tpu' });
      s += lo ? K.path('M' + (x + 30) + ' 46 L' + (x + 30) + ' 166 L414 166', 'og') : K.path('M414 178 L' + (x + 30) + ' 178 L' + (x + 30) + ' 286', 'og');
      s += K.note(632, lo ? 90 : 262, lo ? 'out joined to V_{DD}' : 'out joined to ground', { a: 'end' });
    }
    return s;
  }
  F.s3b_cmosSch = function (o) { return K.svg(640, 320, cmosSch(o), { label: 'CMOS inverter circuit: pMOS on top, nMOS below, gates joined as the input, drains joined as the output' }); };
  Wd.s3b_cmos = function (host) {
    K.widget(host, {
      controls: [{ id: 'vin', type: 'choice', label: 'Input', options: [['lo', 'low: 0 V'], ['hi', 'high: $V_{DD}$']], value: 'lo' }],
      draw: function (st) { return K.svg(640, 320, cmosSch({ vin: st.vin }), { label: 'CMOS inverter' }); },
      readout: function (st) {
        return st.vin === 'lo' ? 'nMOS: $V_{GS} = 0 < V_{th,n}$ (positive). **Off.** pMOS: $V_{GS} = 0 - V_{DD} = -V_{DD}$, below its negative $V_{th,p}$. **On.** Output is pulled up to $V_{DD}$: **high**.'
          : 'nMOS: $V_{GS} = V_{DD} > V_{th,n}$. **On.** pMOS: $V_{GS} = V_{DD} - V_{DD} = 0$, above its negative $V_{th,p}$. **Off.** Output is pulled down to 0 V: **low**.';
      }
    });
  };
  /* ==== end L37 ==== */

  /* ==== L38 ==== */
  /* ---------- lesson 3.8: the small-signal model ---------- */
  // transfer curve in saturation with the slope at one bias point = g_m
  F.s3b_gmSlope = function () {
    var s = '', P = K.plot({ x: 90, y: 40, w: 360, h: 230, xr: [0, 5], yr: [0, 6], xl: 'V_{GS}', yl: 'I_{DS}', xt: [[1, 'V_{th}'], [3, 'V_{GS}']] });
    P.add(K.g(1, K.path((function () { var d = '', i, v; for (i = 0; i <= 60; i++) { v = 1 + 3.4 * i / 60; d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(0.5 * (v - 1) * (v - 1))); } return d; })(), 'kk')));
    P.add(K.g(2, K.line(P.X(3), P.Y(0), P.X(3), P.Y(2), 'gd') + K.line(P.X(0), P.Y(2), P.X(3), P.Y(2), 'gd') + K.circ(P.X(3), P.Y(2), 5.5, 'pt') + K.text(P.X(0) - 8, P.Y(2) + 5, 'I_{DS}', { a: 'end', c: 'sm' })));
    P.add(K.g(3, K.line(P.X(2.1), P.Y(2 - 1.8), P.X(4.2), P.Y(2 + 2.4), 'og') + K.line(P.X(3), P.Y(2), P.X(3.8), P.Y(2), 'pu') + K.line(P.X(3.8), P.Y(2), P.X(3.8), P.Y(3.6), 'pu')));
    s += P.out();
    s += K.g(2, K.note(P.X(3) - 14, P.Y(2) - 34, 'bias point', { a: 'end', to: [P.X(3) - 6, P.Y(2) - 4], from: [P.X(3) - 30, P.Y(2) - 30] }));
    s += K.g(3, K.text(P.X(3.4), P.Y(2) + 20, 'Δv_{gs}', { a: 'middle', c: 'tpu' }) + K.text(P.X(3.8) + 8, P.Y(2.8) + 5, 'Δi_{ds}', { c: 'tpu' }) +
      K.note(632, 80, 'the tangent:\nits slope is g_m', { a: 'end', to: [P.X(4.1) + 2, P.Y(4.25)], from: [560, 98] }));
    s += K.g(4, K.text(320, 346, 'g_m = dI_{DS} / dV_{GS}   (V_{DS} fixed)', { a: 'middle', c: 'tb lg' }) + K.note(632, 200, 'higher V_{GS}:\nsteeper, bigger g_m', { a: 'end' }));
    return K.svg(640, 358, s, { label: 'g_m is the slope of the transfer curve at the bias point' });
  };

  // widget: move the bias point along the transfer curve, see g_m, and g_m against V_GS
  Wd.s3b_gm = function (host) {
    var vdsT = 0.75;
    function cur(reg, v) { var ov = v - 1; if (ov <= 0) return 0; if (reg === 'sat' || ov < vdsT) return 0.5 * ov * ov; return ov * vdsT - vdsT * vdsT / 2; }
    function gm(reg, v) { var ov = v - 1; if (ov <= 0) return 0; if (reg === 'sat' || ov < vdsT) return ov; return vdsT; }
    K.widget(host, {
      controls: [
        { id: 'reg', type: 'choice', label: 'Bias', options: [['sat', 'saturation'], ['tri', 'triode, $V_{DS} = 0.75$ V']], value: 'sat' },
        { id: 'vgs', type: 'range', label: '$V_{GS}$', min: 0.5, max: 4.5, step: 0.25, value: 2.5, fmt: function (v) { return v + ' V'; } }
      ],
      draw: function (st) {
        var P = K.plot({ x: 50, y: 30, w: 280, h: 200, xr: [0, 5], yr: [0, 6.2], xl: 'V_{GS}', yl: 'I_{DS} (mA)', xt: [[1, '1'], [3, '3'], [5, '5 V']] }), d = '', i, v;
        for (i = 0; i <= 80; i++) { v = 5 * i / 80; if (cur(st.reg, v) <= 6.2) d += (d ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(cur(st.reg, v))); }
        P.add(K.path(d, 'kk'));
        var I = cur(st.reg, st.vgs), g = gm(st.reg, st.vgs), a = st.vgs - 0.9, b = st.vgs + 0.9;
        P.add(K.line(P.X(a), P.Y(Math.max(0, I + g * (a - st.vgs))), P.X(b), P.Y(Math.min(6.2, I + g * (b - st.vgs))), 'og') + K.circ(P.X(st.vgs), P.Y(I), 6, 'pt'));
        var A = K.svg(370, 290, P.out(), { label: 'Transfer curve with the tangent' });
        var Q = K.plot({ x: 50, y: 30, w: 280, h: 200, xr: [0, 5], yr: [0, 4.2], xl: 'V_{GS}', yl: 'g_m (mS)', xt: [[1, '1'], [3, '3'], [5, '5 V']] }), d2 = '';
        for (i = 0; i <= 80; i++) { v = 5 * i / 80; d2 += (i ? 'L' : 'M') + r(Q.X(v)) + ' ' + r(Q.Y(Math.min(4.2, gm(st.reg, v)))); }
        Q.add(K.path(d2, 'bl') + K.circ(Q.X(st.vgs), Q.Y(g), 6, 'pt'));
        var B2 = K.svg(370, 290, Q.out(), { label: 'g_m against V_GS' });
        return K.pair(A, B2);
      },
      readout: function (st) {
        var g = gm(st.reg, st.vgs), ov = st.vgs - 1;
        if (ov <= 0) return 'Below $V_{th} = 1$ V: no channel, $g_m = 0$.';
        if (st.reg === 'sat') return '$g_m = \\dfrac{\\mu C_{ox}W}{L}(V_{GS} - V_{th}) = ' + fx(g) + '$ mS. In saturation $g_m$ grows in a **straight line** with $V_{GS}$, starting at $V_{th}$.';
        if (ov < vdsT) return 'Here $V_{GS} - V_{th} < V_{DS}$, so the device is still in saturation: $g_m = ' + fx(g) + '$ mS.';
        return 'Triode: $g_m = \\dfrac{\\mu C_{ox}W}{L}V_{DS} = ' + fx(g) + '$ mS. It does **not** change with $V_{GS}$, but it does change with $V_{DS}$.';
      }
    });
  };

  // output resistance: the inverse slope of the output curve in saturation
  F.s3b_rds = function () {
    var s = '', lam = 0.12, P = K.plot({ x: 90, y: 30, w: 360, h: 190, xr: [0, 6], yr: [0, 3.8], xl: 'V_{DS}', yl: 'I_{DS}' }), d = '', d0 = '', i, v;
    for (i = 0; i <= 80; i++) { v = 6 * i / 80; d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(ids(3, v, 1, 1, lam))); d0 += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(ids(3, v, 1, 1, 0))); }
    P.add(K.path(d0, 'gd') + K.path(d, 'kk') + K.circ(P.X(4), P.Y(ids(3, 4, 1, 1, lam)), 5.5, 'pt'));
    var y4 = ids(3, 4, 1, 1, lam), y55 = ids(3, 5.5, 1, 1, lam);
    P.add(K.line(P.X(4), P.Y(y4), P.X(5.5), P.Y(y4), 'pu') + K.line(P.X(5.5), P.Y(y4), P.X(5.5), P.Y(y55), 'pu'));
    s += P.out();
    s += K.text(P.X(4.75), P.Y(y4) + 20, 'Δv_{ds}', { a: 'middle', c: 'tpu' }) + K.text(P.X(5.5) + 8, P.Y((y4 + y55) / 2) + 5, 'Δi_{ds}', { c: 'tpu' });
    s += K.note(632, 60, 'r_{ds} = Δv_{ds} / Δi_{ds}\nflatter line: bigger r_{ds}', { a: 'end' }) + K.note(632, 200, 'ideal flat line:\nr_{ds} infinite', { a: 'end', to: [P.X(5.6), P.Y(2) + 3], from: [570, 190] });
    return K.svg(640, 270, s, { label: 'Output resistance r_ds from the slope of the output curve in saturation' });
  };

  // gate capacitance shared between source and drain
  F.s3b_cgs = function () {
    var s = '', A = xs({ x: 20, y: 22, w: 280, hb: 60, ov: 2, vd: 0.6, aMax: 20, ovMax: 2, back: false, bodyName: 'p' }), Bx = xs({ x: 340, y: 22, w: 280, hb: 60, ov: 2, vd: 2.6, dL: 0.1, aMax: 20, ovMax: 2, back: false, bodyName: 'p' });
    s += K.g(1, K.text(20, 14, 'small V_{DS} (triode)', { c: 'tb' }) + A.s + K.text(160, A.G.bot + 26, 'C_{gs} = C_{gd} ≈ ½ C_{ox} W L', { a: 'middle', c: 'tb' }) +
      K.note(160, A.G.bot + 48, 'channel joins S and D:\ngate charge shared equally', { a: 'middle' }));
    s += K.g(2, K.text(340, 14, 'saturation', { c: 'tb' }) + Bx.s + K.text(480, Bx.G.bot + 26, 'C_{gd} = 0,  C_{gs} ≈ ⅔ C_{ox} W L', { a: 'middle', c: 'tb' }) +
      K.note(480, Bx.G.bot + 48, 'pinched off at D:\nthe drain no longer feels the gate', { a: 'middle' }));
    return K.svg(640, A.G.bot + 92, s, { label: 'Gate capacitance split between source and drain in the triode and saturation regions' });
  };

  // small-signal equivalent circuit
  F.s3b_ssc = function (o) {
    o = o || {}; var s = '', st = o.st !== false, yT = 110, yB = 240;
    s += K.g(st ? 1 : 0, term(70, yT) + K.text(58, yT + 5, 'G', { a: 'end', c: 'tb' }) + K.line(74.5, yT, 200, yT, 'k') + node(200, yT) + capV(200, yT, yB, 'C_{gs}', 'l') +
      K.line(200, yB, 460, yB, 'k') + node(330, yB) + K.line(330, yB, 330, yB + 26, 'k') + term(330, yB + 30) + K.text(344, yB + 36, 'S', { c: 'tb' }) +
      K.text(170, yT - 12, '+', { a: 'middle', c: 'tb' }) + K.text(170, yB - 6, '−', { a: 'middle', c: 'tb' }) + K.text(112, (yT + yB) / 2 + 5, 'v_{gs}', { a: 'middle', c: 'tpu tb' }));
    s += K.g(st ? 2 : 0, K.line(380, yT, 380, yT, 'k') + srcV(380, yT, yB, 'g_m v_{gs}', 'l') + K.line(380, yT, 560, yT, 'k') + node(380, yT) + term(564.5, yT) + K.text(578, yT + 5, 'D', { c: 'tb' }) + node(380, yB));
    s += K.g(st ? 3 : 0, resV(460, yT, yB, 'r_{ds}', 'r') + node(460, yT));
    s += K.g(st ? 4 : 0, K.line(200, yT, 200, 50, 'k') + capH(200, 380, 50, 'C_{gd}') + K.line(380, 50, 380, yT, 'k') + K.note(632, 40, 'C_{gd} = 0 in\nsaturation', { a: 'end' }));
    return K.svg(640, yB + 50, s, { label: 'Small-signal equivalent circuit of a MOSFET' });
  };

  // Tutorial 3 Q8: the measured g_m,sat against V_GS, redrawn, with the readings
  F.s3b_q8 = function () {
    var s = '', P = K.plot({ x: 90, y: 30, w: 440, h: 250, xr: [0, 4], yr: [0, 1.2], zero: false, xl: 'V_{GS} (V)', yl: 'g_{m,sat} (S)',
      xt: [[0.5, '0.5'], [1, '1'], [1.5, '1.5'], [2, '2'], [2.5, '2.5'], [3, '3'], [3.5, '3.5'], [4, '4']], yt: [[0.2, '0.2'], [0.4, '0.4'], [0.6, '0.6'], [0.8, '0.8'], [1, '1']] }), g = '', i;
    for (i = 1; i <= 8; i++) g += K.line(P.X(i * 0.5), P.Y(0), P.X(i * 0.5), P.Y(1.2), 'gd');
    for (i = 1; i <= 6; i++) g += K.line(P.X(0), P.Y(i * 0.2), P.X(4), P.Y(i * 0.2), 'gd');
    P.add(K.g(1, g + K.line(P.X(1), P.Y(0), P.X(3.4), P.Y(1.2), 'kk')));
    P.add(K.g(2, K.circ(P.X(1), P.Y(0), 6, 'pt')));
    P.add(K.g(3, K.line(P.X(1), P.Y(0) - 3, P.X(3), P.Y(0) - 3, 'pu') + K.line(P.X(3), P.Y(0), P.X(3), P.Y(1), 'pu') + K.circ(P.X(3), P.Y(1), 5, 'pt')));
    s += P.out();
    s += K.g(2, K.note(P.X(0.06), P.Y(0.62), 'g_m = 0 here:\nV_{th} = 1 V', { a: 'start', to: [P.X(1) - 4, P.Y(0) - 6], from: [P.X(0.5), P.Y(0.5)] }));
    s += K.g(3, K.text(P.X(2), P.Y(0) - 12, 'Δ = 2 V', { a: 'middle', c: 'tpu tb' }) + K.text(P.X(3) + 8, P.Y(0.5), 'Δ = 1 S', { c: 'tpu tb' }) +
      K.note(632, 120, 'slope = 1 S / 2 V\n= 0.5 S/V\n= μ C_{ox} W / L', { a: 'end' }));
    return K.svg(640, 330, s, { label: 'Tutorial 3 Q8: saturation transconductance against gate voltage' });
  };
  /* ==== end L38 ==== */

  /* ==== L39 ==== */
  /* ---------- lesson 3.9: checkpoint figures ---------- */
  // MOS capacitor on p-type Si, gate to bulk, at one gate voltage
  F.s3b_mos = function (o) {
    o = o || {}; var VG = o.VG || 1.6, phiF = 0.3, psi = 2 * phiF;   // drawn schematically: strong inversion, psi = 2 phi_F
    return K.surface({ type: 'p', phiF: phiF, ox: true, psi: psi, VG: VG, vox: VG - psi, w: 640, h: 330, padL: 92, padR: 66, metalW: 100, oxW: 64, top: 62 }, function (B, G) {
      var s = '', ym = (B.Y(G.ec(G.xs)) + B.Y(G.ev(G.xs))) / 2;
      s += K.arrow(G.xo0 + 8, 50, G.xo1 - 6, 50, 'gn') + K.text((G.xo0 + G.xo1) / 2, 44, 'field', { a: 'middle', c: 'tgn sm' });
      s += K.note(G.xs + G.d + 30, B.Y(G.ec(G.xs + G.d + 30)) - 40, 'bands bend DOWN\nat the surface', { to: [G.xs + 12, B.Y(G.ec(G.xs + 12)) - 2], from: [G.xs + G.d + 26, B.Y(G.ec(G.xs + G.d + 30)) - 34] });
      s += K.note(G.xs + 20, B.Y(0) + 70, 'E_i below E_F at the surface:\nthe surface is n-type (inverted)', { to: [G.xs + 6, B.Y(G.ei(G.xs + 6)) + 3], from: [G.xs + 30, B.Y(0) + 56] });
      s += B.gap(G.xm0 - 18, 0, G.efm, 'eV_G', { side: 'l' });
      return s;
    });
  };

  // high-frequency C-V curve of a MOS capacitor on p-type Si
  F.s3b_cv = function () {
    var s = '', P = K.plot({ x: 70, y: 40, w: 440, h: 200, xr: [-4, 4], yr: [0, 1.2], xl: 'V_{GS}', yl: 'C', xt: [[1, 'V_{th}']] });
    P.add(K.path((function () { var d = '', i, v, c; for (i = 0; i <= 120; i++) { v = -4 + 8 * i / 120; c = v < -0.6 ? 1 : v > 1 ? 0.3 : 0.3 + 0.7 * (1 - (v + 0.6) / 1.6) * (1 - (v + 0.6) / 1.6) * 0 + 0.7 * Math.pow(Math.max(0, 1 - (v + 0.6) / 1.6), 1.6); d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(P.Y(c)); } return d; })(), 'kk'));
    P.add(K.line(P.X(-4), P.Y(1), P.X(4), P.Y(1), 'gd') + K.line(P.X(-4), P.Y(0.3), P.X(4), P.Y(0.3), 'gd'));
    s += P.out();
    s += K.text(P.X(4) + 6, P.Y(1) + 5, 'C_{max} = C_{ox}', { c: 'sm tb' }) + K.text(P.X(4) + 6, P.Y(0.3) + 5, 'C_{min}', { c: 'sm tb' });
    s += K.text(P.X(-2.6), P.Y(1) - 10, 'accumulation', { a: 'middle', c: 'tpu' }) + K.text(P.X(-0.8), P.Y(0.62), 'depletion', { a: 'end', c: 'tpu' }) + K.text(P.X(2.8), P.Y(0.3) - 10, 'inversion', { a: 'middle', c: 'tpu' });
    s += K.note(P.X(1.6), P.Y(0.75), 'C_{ox} and C_{depl}\nin series', { to: [P.X(0.25), P.Y(0.45)], from: [P.X(1.55), P.Y(0.73)] });
    return K.svg(640, 290, s, { label: 'High-frequency C-V curve of a MOS capacitor on p-type silicon' });
  };

  // source to drain through the channel: off and on side by side
  F.s3b_sdPair = function () {
    var a = chan({ w: 330, h: 290, padL: 46, padR: 46, on: false, names: ['n^+', 'p', 'n^+'], els: true }, function (B, G) { return K.note(G.x0, G.H - 10, 'V_{GS} < V_{th}: high barrier, off', { a: 'start', to: [(G.xa + G.xb) / 2, B.Y(G.ec((G.xa + G.xb) / 2)) + 4], from: [G.x0 + 120, G.H - 24] }); });
    var b = chan({ w: 330, h: 290, padL: 46, padR: 46, on: true, names: ['n^+', 'n (inverted)', 'n^+'], els: true }, function (B, G) { return K.note(G.x0, G.H - 10, 'V_{GS} > V_{th}: barrier lowered, on', { a: 'start', to: [G.xa + 6, B.Y(G.ec(G.xa + 6)) - 4], from: [G.x0 + 100, G.H - 24] }); });
    return K.pair(a, b);
  };
  /* ==== end L39 ==== */
})();
