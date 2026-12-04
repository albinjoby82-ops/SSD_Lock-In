/* SSD Lock-In drawing kit (K).
   Every function returns an SVG string, so figures are built by adding strings.
   Read AUTHORING.md for the rules and examples.

   Colour code (never change it, it is the same on every page):
     electrons = blue dots      holes = red rings
     E_C, E_V  = black lines    E_F = thick dashed black     E_i = thin grey dash-dot
     E-field   = green arrows   energy / voltage sizes = purple double arrows
     notes     = orange text with a thin leader line
     n-type    = pale blue fill p-type = pale red fill       depletion = pale grey
*/
(function (root) {
  'use strict';
  var K = {};
  K.kT = 0.026;         // eV at 300 K (course value)
  K.ni = 1.45e10;       // cm^-3 (course value)
  K.Eg = 1.12;          // eV
  K.q = 1.6e-19; K.eps0 = 8.85e-14; K.epsSi = 11.8; K.epsOx = 3.9; // F/cm units

  function r(v) { return Math.round(v * 10) / 10; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  K.clamp = clamp;

  /* ---------- text ---------- */
  // 'E_C'  'V_0'  'n_{p0}'  'cm^{-3}'  ->  real subscripts / superscripts
  K.fmt = function (s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/_\{([^}]*)\}|_([A-Za-z0-9+\-−])/g, function (m, a, b) {
        return '<tspan class="sb" dy="4">' + (a || b) + '</tspan><tspan dy="-4">​</tspan>';
      })
      .replace(/\^\{([^}]*)\}|\^([A-Za-z0-9+\-−])/g, function (m, a, b) {
        return '<tspan class="sb" dy="-6">' + (a || b) + '</tspan><tspan dy="6">​</tspan>';
      });
  };
  // o: {c:'class', a:'start|middle|end', size:px}.  '\n' makes a new line.
  K.text = function (x, y, s, o) {
    o = o || {};
    var lines = String(s).split('\n'), at = ' x="' + r(x) + '"';
    var body = lines.length === 1 ? K.fmt(s) : lines.map(function (l, i) {
      return '<tspan' + at + ' dy="' + (i ? '1.25em' : '0') + '">' + K.fmt(l) + '</tspan>';
    }).join('');
    return '<text' + at + ' y="' + r(y) + '" text-anchor="' + (o.a || 'start') + '"' +
      (o.c ? ' class="' + o.c + '"' : '') + (o.size ? ' font-size="' + o.size + '"' : '') + '>' + body + '</text>';
  };

  /* ---------- shapes ---------- */
  K.line = function (x1, y1, x2, y2, c) { return '<line x1="' + r(x1) + '" y1="' + r(y1) + '" x2="' + r(x2) + '" y2="' + r(y2) + '" class="' + (c || 'k') + '"/>'; };
  K.path = function (d, c) { return '<path d="' + d + '" class="' + (c || 'k') + '"/>'; };
  K.rect = function (x, y, w, h, c) { return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" class="' + (c || 'k') + '"/>'; };
  K.circ = function (x, y, rad, c) { return '<circle cx="' + r(x) + '" cy="' + r(y) + '" r="' + rad + '" class="' + (c || 'k') + '"/>'; };
  K.el = function (x, y, rad) { return K.circ(x, y, rad || 4.5, 'el'); };          // electron
  K.ho = function (x, y, rad) { return K.circ(x, y, rad || 4.5, 'ho'); };          // hole
  // fixed ion: a small square with + or - in it (cannot move)
  K.ion = function (x, y, sign) {
    return K.rect(x - 7, y - 7, 14, 14, sign === '+' ? 'ionp' : 'ionn') + K.text(x, y + 4.5, sign === '+' ? '+' : '−', { a: 'middle', c: 'iont' });
  };
  function head(x1, y1, x2, y2, s) {
    var a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - s * 1.5 * Math.cos(a), by = y2 - s * 1.5 * Math.sin(a);
    return { pts: r(x2) + ',' + r(y2) + ' ' + r(bx - s * 0.55 * Math.sin(a)) + ',' + r(by + s * 0.55 * Math.cos(a)) + ' ' + r(bx + s * 0.55 * Math.sin(a)) + ',' + r(by - s * 0.55 * Math.cos(a)), bx: bx, by: by };
  }
  // arrow with a head at (x2,y2). c = stroke class (k, bl, rd, gn, pu, og, th)
  K.arrow = function (x1, y1, x2, y2, c, s) {
    c = c || 'k'; var h = head(x1, y1, x2, y2, s || 7);
    return K.line(x1, y1, h.bx, h.by, c) + '<polygon points="' + h.pts + '" class="h-' + c + '"/>';
  };
  K.darrow = function (x1, y1, x2, y2, c, s) {   // head at both ends
    c = c || 'pu'; var h2 = head(x1, y1, x2, y2, s || 6), h1 = head(x2, y2, x1, y1, s || 6);
    return K.line(h1.bx, h1.by, h2.bx, h2.by, c) + '<polygon points="' + h1.pts + '" class="h-' + c + '"/><polygon points="' + h2.pts + '" class="h-' + c + '"/>';
  };
  // orange note with a leader line to the thing it describes.  o:{to:[x,y], a:'start|middle|end', from:[x,y]}
  K.note = function (x, y, s, o) {
    o = o || {}; var out = K.text(x, y, s, { c: 'nt', a: o.a || 'start' });
    if (o.to) { var f = o.from || [x + (o.a === 'end' ? -4 : o.a === 'middle' ? 0 : 4), y + 6]; out += K.arrow(f[0], f[1], o.to[0], o.to[1], 'og', 5); }
    return out;
  };
  // group shown from step s onwards (for build-up diagrams).  K.g(2, a, b, c)
  K.g = function (s) {
    var parts = Array.prototype.slice.call(arguments, 1).join('');
    return s ? '<g data-s="' + s + '">' + parts + '</g>' : parts;
  };
  // two or three figures side by side (they wrap on a narrow screen)
  K.pair = function () { return '<div class="pair">' + Array.prototype.slice.call(arguments).join('') + '</div>'; };
  K.svg = function (w, h, body, o) {
    o = o || {};
    return '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img"' + (o.label ? ' aria-label="' + String(o.label).replace(/"/g, '') + '"' : '') + '>' + body + '</svg>';
  };

  /* ---------- band-diagram context: energy (eV) -> y pixels ---------- */
  // B = K.band({yTop:px, eTop:eV, ppe:px per eV});   B.Y(E) gives the y pixel of energy E.
  K.band = function (o) {
    var B = { o: o, out: [] };
    B.Y = function (E) { return o.yTop + (o.eTop - E) * o.ppe; };
    B.add = function (s) { B.out.push(s); return B; };
    B.fn = function (fn, xa, xb, cls, step) {       // draw the curve E = fn(x)
      var d = '', x, st = 2;
      for (x = xa; x < xb; x += st) d += (d ? 'L' : 'M') + r(x) + ' ' + r(B.Y(fn(x)));
      d += 'L' + r(xb) + ' ' + r(B.Y(fn(xb)));
      return K.g(step, K.path(d, cls || 'k'));
    };
    B.level = function (E, xa, xb, cls) { return K.line(xa, B.Y(E), xb, B.Y(E), cls || 'k'); };
    B.label = function (x, E, s, o2) { return K.text(x, B.Y(E) + 5, s, o2); };
    // vertical purple double arrow between two energies, with a label beside it.  o2:{side:'l'|'r', c:'pu'}
    B.gap = function (x, E1, E2, s, o2) {
      o2 = o2 || {}; var left = o2.side === 'l';
      return K.darrow(x, B.Y(E1), x, B.Y(E2), o2.c || 'pu') + (s ? K.text(x + (left ? -7 : 7), (B.Y(E1) + B.Y(E2)) / 2 + 5, s, { c: 'tpu', a: left ? 'end' : 'start' }) : '');
    };
    // n electrons sitting just above the curve fn between xa and xb (two staggered rows)
    B.els = function (fn, xa, xb, n) {
      var s = '', i, x; for (i = 0; i < n; i++) { x = xa + (i + 0.5) * (xb - xa) / n; s += K.el(x, B.Y(fn(x)) - 9 - (i % 2) * 11); } return s;
    };
    B.hos = function (fn, xa, xb, n) {             // holes just below the curve
      var s = '', i, x; for (i = 0; i < n; i++) { x = xa + (i + 0.5) * (xb - xa) / n; s += K.ho(x, B.Y(fn(x)) + 9 + (i % 2) * 11); } return s;
    };
    return B;
  };

  /* ---------- K.stack: band diagram of 1, 2 or 3 semiconductor regions in a row ----------
     One uniform bar, a pn junction, an npn / pnp BJT, or source-channel-drain of a MOSFET.
     regions: [{type:'n'|'p'|'i', N:1e16, V:0, name:'n', frac:1, phi:eV?, dots:n?, efName:'E_{Fn}'?}]
        N    doping in cm^-3 (sets how far E_F is from E_i:  kT ln(N/ni))
        V    voltage applied to that region's contact, in volts.  +V pushes that side's bands DOWN.
        phi  optional: E_F - E_i in eV directly (+ = n-type, - = p-type), instead of type and N
     o: {w,h, regions, show:{ei,ef,carriers,depl,names,labels,barrier,minority}, s:{bands,ei,ef,depl,carriers,barrier,names},
         barrier:['eV_0', ...] one label per junction ('' hides that one), pxPerUm, ppe, labels:'left'|'both'}
     s:{...} gives the see-card step at which each part appears (0 = always shown).
     extra(B, G) may return more SVG.  G = {xs, J, regs, ec(x), ev(x), ei(x), x0, x1, W, H}
  */
  K.stack = function (o, extra) {
    var W = o.w || 640, H = o.h || 320, padL = o.padL || 62, padR = o.padR || 62, top = o.top || 54, bot = o.bot || 22;
    var eg = o.eg || K.Eg, kT = K.kT, regs = o.regions.map(function (R) { return Object.assign({}, R); }), n = regs.length;
    var show = Object.assign({ ei: true, ef: true, carriers: true, depl: true, names: true, labels: true, barrier: true, minority: false }, o.show || {});
    var S = Object.assign({ bands: 0, ei: 0, ef: 0, depl: 0, carriers: 0, barrier: 0, names: 0 }, o.s || {});
    regs.forEach(function (R) {
      R._phi = R.phi != null ? R.phi : (R.type === 'i' ? 0 : (R.type === 'n' ? 1 : -1) * kT * Math.log((R.N || 1e16) / K.ni));
      R._t = R.type || (R._phi > 0.02 ? 'n' : R._phi < -0.02 ? 'p' : 'i');
      R._N = R.N != null ? R.N : K.ni * Math.exp(Math.abs(R._phi) / kT);
      R._ef = -(R.V || 0); R._ei = R._ef - R._phi; R._ec = R._ei + eg / 2; R._ev = R._ei - eg / 2;
    });
    var eMax = Math.max.apply(null, regs.map(function (R) { return Math.max(R._ec, R._ef); }));
    var eMin = Math.min.apply(null, regs.map(function (R) { return Math.min(R._ev, R._ef); }));
    var ppe = o.ppe || Math.min(125, (H - top - bot - 46) / (eMax - eMin));
    var B = K.band({ yTop: top + 24, eTop: eMax, ppe: ppe });
    var x0 = padL, x1 = W - padR, tot = 0, xs = [x0], i, j;
    regs.forEach(function (R) { tot += R.frac || 1; });
    regs.forEach(function (R) { xs.push(xs[xs.length - 1] + (x1 - x0) * (R.frac || 1) / tot); });
    // junction geometry (depletion approximation: parabolas)
    var J = [];
    for (j = 0; j < n - 1; j++) {
      var L = regs[j], Rr = regs[j + 1], dE = Rr._ec - L._ec, wl = 0, wr = 0;
      if (Math.abs(dE) > 0.015) {
        var Wcm = Math.sqrt(2 * K.epsSi * K.eps0 * Math.abs(dE) * (L._N + Rr._N) / (K.q * L._N * Rr._N));
        var wpx = clamp(Wcm * 1e4 * (o.pxPerUm || 180), 26, 0.8 * Math.min(xs[j + 1] - xs[j], xs[j + 2] - xs[j + 1]));
        wl = Math.max(5, wpx * Rr._N / (L._N + Rr._N)); wr = Math.max(5, wpx * L._N / (L._N + Rr._N));
        wl = Math.min(wl, 0.46 * (xs[j + 1] - xs[j])); wr = Math.min(wr, 0.46 * (xs[j + 2] - xs[j + 1]));
      }
      J.push({ x: xs[j + 1], wl: wl, wr: wr, dE: dE, dl: wl + wr ? dE * wl / (wl + wr) : 0, dr: wl + wr ? dE * wr / (wl + wr) : 0, pn: L._t !== Rr._t });
    }
    function reg(x) { for (var k = 0; k < n; k++) if (x <= xs[k + 1]) return k; return n - 1; }
    function ec(x) {
      var k = reg(x), E = regs[k]._ec, a = J[k - 1], b = J[k];
      if (a && a.wr && x < a.x + a.wr) E -= a.dr * Math.pow((a.x + a.wr - x) / a.wr, 2);
      if (b && b.wl && x > b.x - b.wl) E += b.dl * Math.pow((x - (b.x - b.wl)) / b.wl, 2);
      return E;
    }
    function ev(x) { return ec(x) - eg; }
    function ei(x) { return ec(x) - eg / 2; }
    var out = '';
    // region name tabs + depletion shading
    if (show.names) out += K.g(S.names, regs.map(function (R, k) {
      return K.rect(xs[k], 12, xs[k + 1] - xs[k], 24, R._t === 'n' ? 'f-n' : R._t === 'p' ? 'f-p' : 'f-i') +
        K.text((xs[k] + xs[k + 1]) / 2, 29, R.name || (R._t + '-type'), { a: 'middle', c: 'tb' });
    }).join(''));
    if (show.depl) out += K.g(S.depl, J.map(function (q) {
      return q.pn && q.wl + q.wr > 0 ? K.rect(q.x - q.wl, 40, q.wl + q.wr, H - 40 - 6, 'f-dep') : '';
    }).join(''));
    out += B.fn(ec, x0, x1, 'k', S.bands) + B.fn(ev, x0, x1, 'k', S.bands);
    if (show.ei) out += B.fn(ei, x0, x1, 'ei', S.ei);
    // Fermi level(s): each region's own flat line, carried through the depletion regions beside it
    var flat = regs.every(function (R) { return Math.abs(R._ef - regs[0]._ef) < 1e-6; }), efs = '', LL = [], RL = [];
    if (show.ef) {
      regs.forEach(function (R, k) {
        var xa = xs[k] - (J[k - 1] ? J[k - 1].wl : 0), xb = xs[k + 1] + (J[k] ? J[k].wr : 0);
        efs += B.level(R._ef, xa, xb, 'ef');
      });
      if (flat) RL.push([regs[0]._ef, 'E_F', 'tb', S.ef]);
      else regs.forEach(function (R, k) {
        var nm = R.efName || ('E_{F' + R._t + '}');
        if (k === 0) LL.push([R._ef, nm, 'tb', S.ef]);
        else if (k === n - 1) RL.push([R._ef, nm, 'tb', S.ef]);
        else efs += K.text((xs[k] + xs[k + 1]) / 2, B.Y(R._ef) + (R._t === 'n' ? 18 : -7), nm, { a: 'middle', c: 'tb' });
      });
      out += K.g(S.ef, efs);
    }
    if (show.labels) {
      var A = regs[0], Z = regs[n - 1];
      LL.push([A._ec, 'E_C', '', S.bands]); LL.push([A._ev, 'E_V', '', S.bands]); if (show.ei) LL.push([A._ei, 'E_i', 'tm', S.ei]);
      if (o.labels === 'both' || !flat) { RL.push([Z._ec, 'E_C', '', S.bands]); RL.push([Z._ev, 'E_V', '', S.bands]); }
    }
    // labels are pushed apart so they never sit on top of each other
    function place(list, x, anchor) {
      list.sort(function (p, q) { return q[0] - p[0]; });
      var ys = list.map(function (l) { return B.Y(l[0]) + 5; }), k2;
      for (k2 = 1; k2 < ys.length; k2++) if (ys[k2] - ys[k2 - 1] < 17) { var mid = (ys[k2] + ys[k2 - 1]) / 2; ys[k2 - 1] = mid - 8.5; ys[k2] = mid + 8.5; }
      for (k2 = 1; k2 < ys.length; k2++) if (ys[k2] - ys[k2 - 1] < 17) ys[k2] = ys[k2 - 1] + 17;
      return list.map(function (l, i2) { return K.g(l[3], K.text(x, ys[i2], l[1], { a: anchor, c: l[2] })); }).join('');
    }
    out += place(LL, x0 - 7, 'end') + place(RL, x1 + 7, 'start');
    // room kept clear of carriers for the barrier label
    var resv = regs.map(function () { return [0, 0]; });
    J.forEach(function (q, k) {
      if (!show.barrier || !q.pn || Math.abs(q.dE) < 0.03) return;
      var txt = (o.barrier && o.barrier[k]) || (flat ? 'eV_0' : 'e(V_0 − V)'), wtxt = 30 + 7.5 * txt.replace(/[_{}^]/g, '').length;
      if (regs[k + 1]._ec < regs[k]._ec) { if (regs[k + 1]._t === 'n') resv[k + 1][0] = wtxt; } else if (regs[k]._t === 'n') resv[k][1] = wtxt;
    });
    if (show.carriers) out += K.g(S.carriers, regs.map(function (R, k) {
      var xa = xs[k] + (J[k - 1] ? J[k - 1].wr : 0) + 8 + resv[k][0], xb = xs[k + 1] - (J[k] ? J[k].wl : 0) - 8 - resv[k][1];
      var cnt = R.dots != null ? R.dots : clamp(Math.round((Math.log(R._N) / Math.LN10 - 13) * 1.6), 2, 9);
      cnt = Math.min(cnt, Math.max(1, Math.floor((xb - xa) / 13)));
      if (xb - xa < 10) return '';
      var s = R._t === 'n' ? B.els(ec, xa, xb, cnt) : R._t === 'p' ? B.hos(ev, xa, xb, cnt) : '';
      if (show.minority) s += R._t === 'n' ? K.ho((xa + xb) / 2, B.Y(ev((xa + xb) / 2)) + 9, 3.5) : R._t === 'p' ? K.el((xa + xb) / 2, B.Y(ec((xa + xb) / 2)) - 9, 3.5) : '';
      return s;
    }).join(''));
    if (show.barrier) out += K.g(S.barrier, J.map(function (q, k) {
      if (!q.pn || Math.abs(q.dE) < 0.03 || (o.barrier && o.barrier[k] === '')) return '';
      var hi = Math.max(regs[k]._ec, regs[k + 1]._ec), lo = Math.min(regs[k]._ec, regs[k + 1]._ec);
      var onRight = regs[k + 1]._ec < regs[k]._ec, bx = onRight ? q.x + q.wr + 16 : q.x - q.wl - 16;
      var txt = (o.barrier && o.barrier[k]) || (flat ? 'eV_0' : 'e(V_0 − V)');
      return K.line(onRight ? q.x - q.wl : q.x + q.wr, B.Y(hi), bx + (onRight ? 10 : -10), B.Y(hi), 'gd') + B.gap(bx, lo, hi, txt, { side: onRight ? 'r' : 'l' });
    }).join(''));
    var G = { xs: xs, J: J, regs: regs, ec: ec, ev: ev, ei: ei, x0: x0, x1: x1, W: W, H: H, flat: flat };
    if (extra) out += extra(B, G) || '';
    return K.svg(W, H, out, { label: o.label || 'Energy band diagram' });
  };

  /* ---------- K.surface: metal | (oxide) | semiconductor, looking from the gate into the silicon ----------
     Metal-semiconductor contacts (ox:false) and the MOS capacitor (ox:true).
     o: {w,h, type:'p'|'n', N, psi, VG, vox, ox, d, show:{ei,carriers,depl,labels,names,surfaceCarriers}, s:{...}, names:['metal','oxide','p-type Si']}
        psi  surface potential in volts.  psi > 0 bends the bands DOWN at the surface, psi < 0 bends them UP.
        VG   voltage on the metal relative to the silicon bulk.  The metal E_F sits at -VG (silicon E_F = 0).
        vox  volts dropped across the oxide (metal minus silicon surface).  Only with ox:true.
        d    depletion width in px (default grows with sqrt|psi|)
     extra(B, G): G = {xm0, xm1 (metal), xo0, xo1 (oxide), xs (silicon surface), x1, d, ec(x), ev(x), ei(x), efm, R}
  */
  K.surface = function (o, extra) {
    var W = o.w || 620, H = o.h || 330, padL = o.padL || 30, padR = o.padR || 60, top = o.top || 50, eg = o.eg || K.Eg;
    var show = Object.assign({ ei: true, carriers: true, depl: true, labels: true, names: true, surfaceCarriers: true }, o.show || {});
    var S = Object.assign({ metal: 0, oxide: 0, bands: 0, ei: 0, ef: 0, depl: 0, carriers: 0, names: 0 }, o.s || {});
    var p = (o.type || 'p') === 'p', phiF = o.phiF != null ? o.phiF : K.kT * Math.log((o.N || 1e16) / K.ni);
    var psi = o.psi || 0, VG = o.VG || 0, ox = !!o.ox, vox = o.vox || 0;
    var eiB = p ? phiF : -phiF, ecB = eiB + eg / 2, evB = eiB - eg / 2, efm = -VG;
    var oxUp = 0.75, oxDn = 0.75;                       // schematic: the oxide gap is drawn shorter than it really is
    var eMax = Math.max(ecB, ecB - psi, efm) + (ox ? oxUp + Math.max(0, -vox) : 0.15), eMin = Math.min(evB, evB - psi, efm) - (ox ? oxDn + Math.max(0, vox) : 0.25);
    var ppe = o.ppe || Math.min(120, (H - top - 30) / (eMax - eMin));
    var B = K.band({ yTop: top + 8, eTop: eMax, ppe: ppe });
    var xm0 = padL, mw = o.metalW || 110, xm1 = xm0 + mw, ow = ox ? (o.oxW || 70) : 0, xsf = xm1 + ow, x1 = W - padR;
    var d = o.d != null ? o.d : (Math.abs(psi) < 0.01 ? 0 : clamp(Math.sqrt(Math.abs(psi)) * (o.dScale || 150), 22, (x1 - xsf) * 0.6));
    if (psi * (p ? 1 : -1) < 0) d = Math.min(d, 46);    // accumulation layer is thin
    function ec(x) { return x < xsf + d && d ? ecB - psi * Math.pow(1 - (x - xsf) / d, 2) : ecB; }
    function ev(x) { return ec(x) - eg; }
    function ei(x) { return ec(x) - eg / 2; }
    var nm = o.names || ['metal', 'oxide', (p ? 'p' : 'n') + '-type Si'], out = '';
    if (show.names) out += K.g(S.names, K.rect(xm0, 12, mw, 24, 'f-metal') + K.text(xm0 + mw / 2, 29, nm[0], { a: 'middle', c: 'tb' }) +
      (ox ? K.rect(xm1, 12, ow, 24, 'f-ox') + K.text(xm1 + ow / 2, 29, nm[1], { a: 'middle', c: 'tb' }) : '') +
      K.rect(xsf, 12, x1 - xsf, 24, p ? 'f-p' : 'f-n') + K.text((xsf + x1) / 2, 29, nm[2], { a: 'middle', c: 'tb' }));
    // metal: filled with electrons up to E_Fm
    out += K.g(S.metal, K.rect(xm0, B.Y(efm), mw, H - 8 - B.Y(efm), 'f-metalfill') + B.level(efm, xm0, xm1, 'ef') + B.label(xm0 + 6, efm + 14 / ppe, 'E_{Fm}', { c: 'tb' }));
    if (ox) {
      var cS = ec(xsf) + oxUp, vS = ev(xsf) - oxDn, cM = cS - vox, vM = vS - vox;
      out += K.g(S.oxide, K.path('M' + r(xm1) + ' ' + r(B.Y(cM)) + 'L' + r(xsf) + ' ' + r(B.Y(cS)) + 'L' + r(xsf) + ' ' + r(B.Y(vS)) + 'L' + r(xm1) + ' ' + r(B.Y(vM)) + 'Z', 'f-oxband') +
        K.line(xm1, B.Y(cM), xsf, B.Y(cS), 'k') + K.line(xm1, B.Y(vM), xsf, B.Y(vS), 'k') + K.line(xm1, B.Y(cM), xm1, B.Y(vM), 'th') + K.line(xsf, B.Y(cS), xsf, B.Y(vS), 'th'));
    } else out += K.line(xsf, B.Y(Math.max(ec(xsf), efm)) - 10, xsf, H - 8, 'th');
    if (show.depl && d && psi * (p ? 1 : -1) > 0) out += K.g(S.depl, K.rect(xsf, 40, d, H - 46, 'f-dep'));
    out += B.fn(ec, xsf, x1, 'k', S.bands) + B.fn(ev, xsf, x1, 'k', S.bands);
    if (show.ei) out += B.fn(ei, xsf, x1, 'ei', S.ei);
    out += K.g(S.ef, B.level(0, xsf, x1, 'ef') + B.label(x1 + 7, 0, o.efName || 'E_F', { c: 'tb' }));
    if (show.labels) out += K.g(S.bands, B.label(x1 + 7, ecB, 'E_C') + B.label(x1 + 7, evB, 'E_V') + (show.ei ? B.label(x1 + 7, eiB, 'E_i', { c: 'tm' }) : ''));
    if (show.carriers) {
      var xa = xsf + d + 10, c = '';
      if (x1 - xa > 30) c += p ? B.hos(ev, xa, x1 - 8, Math.min(6, Math.floor((x1 - xa) / 26))) : B.els(ec, xa, x1 - 8, Math.min(6, Math.floor((x1 - xa) / 26)));
      if (show.surfaceCarriers) {
        var acc = psi * (p ? 1 : -1) < -0.02, inv = psi * (p ? 1 : -1) >= 2 * phiF - 0.02, k;
        if (acc) for (k = 0; k < 4; k++) c += p ? K.ho(xsf + 8 + (k % 2) * 11, B.Y(ev(xsf + 8)) + 10 + Math.floor(k / 2) * 11) : K.el(xsf + 8 + (k % 2) * 11, B.Y(ec(xsf + 8)) - 10 - Math.floor(k / 2) * 11);
        if (inv) for (k = 0; k < 4; k++) c += p ? K.el(xsf + 8 + (k % 2) * 11, B.Y(ec(xsf + 8)) - 10 - Math.floor(k / 2) * 11) : K.ho(xsf + 8 + (k % 2) * 11, B.Y(ev(xsf + 8)) + 10 + Math.floor(k / 2) * 11);
      }
      out += K.g(S.carriers, c);
    }
    var G = { xm0: xm0, xm1: xm1, xo0: xm1, xo1: xsf, xs: xsf, x1: x1, d: d, ec: ec, ev: ev, ei: ei, efm: efm, ecB: ecB, evB: evB, eiB: eiB, phiF: phiF, W: W, H: H, p: p };
    if (extra) out += extra(B, G) || '';
    return K.svg(W, H, out, { label: o.label || 'Energy band diagram from the metal into the semiconductor' });
  };

  // MOS capacitor on p-type Si: gate voltage -> surface potential, oxide drop, depletion width, mode.
  // o: {VG, NA (cm^-3), tox (cm), Vfb (V)}.  Returns {psi, vox, d (cm), dmax, Vth, phiF, mode, Cox}
  K.mosSolve = function (o) {
    var NA = o.NA || 1e16, tox = o.tox || 10e-7, Vfb = o.Vfb || 0, es = K.epsSi * K.eps0;
    var phiF = K.kT * Math.log(NA / K.ni), Cox = K.epsOx * K.eps0 / tox, gam = Math.sqrt(2 * K.q * es * NA) / Cox;
    var Vth = Vfb + 2 * phiF + gam * Math.sqrt(2 * phiF), v = o.VG - Vfb, psi, mode;
    if (o.VG >= Vth) { psi = 2 * phiF; mode = 'inversion'; }
    else if (v > 0.005) { var sq = (-gam + Math.sqrt(gam * gam + 4 * v)) / 2; psi = sq * sq; mode = 'depletion'; }
    else if (v < -0.005) { psi = -Math.min(0.16, 0.07 * Math.log(1 + -v * 6)); mode = 'accumulation'; }
    else { psi = 0; mode = 'flat band'; }
    var d = psi > 0 ? Math.sqrt(2 * es * psi / (K.q * NA)) : 0;
    return { psi: psi, vox: v - psi, d: d, dmax: Math.sqrt(2 * es * 2 * phiF / (K.q * NA)), Vth: Vth, phiF: phiF, mode: mode, Cox: Cox };
  };

  /* ---------- K.plot: simple graph axes with curves ----------
     P = K.plot({x,y,w,h, xr:[a,b], yr:[c,d], xl:'V', yl:'I', xt:[[v,'label'],...], yt:[...], zero:true})
     P.X(v) P.Y(v) pixel positions.  P.curve(fn,a,b,cls)  P.dot(x,y,cls)  P.vline(x,cls)  P.hline(y,cls)
     P.text(x,y,s,o)  P.area(fn,a,b,cls)  P.add(svg)   P.out() -> SVG string (axes + everything added)
  */
  K.plot = function (o) {
    var P = { o: o, items: [] }, x = o.x, y = o.y, w = o.w, h = o.h, xr = o.xr, yr = o.yr;
    P.X = function (v) { return x + (v - xr[0]) / (xr[1] - xr[0]) * w; };
    P.Y = function (v) { return y + h - (v - yr[0]) / (yr[1] - yr[0]) * h; };
    P.add = function () { for (var a = 0; a < arguments.length; a++) P.items.push(arguments[a]); return P; };
    P.curve = function (fn, a, b, cls, n) {
      var d = '', i, v, yy; n = n || 120;
      for (i = 0; i <= n; i++) { v = a + (b - a) * i / n; yy = clamp(P.Y(fn(v)), y - 4, y + h + 4); d += (i ? 'L' : 'M') + r(P.X(v)) + ' ' + r(yy); }
      return P.add(K.path(d, cls || 'kk'));
    };
    P.area = function (fn, a, b, cls, n) {
      var d = 'M' + r(P.X(a)) + ' ' + r(P.Y(0)), i, v; n = n || 80;
      for (i = 0; i <= n; i++) { v = a + (b - a) * i / n; d += 'L' + r(P.X(v)) + ' ' + r(P.Y(fn(v))); }
      return P.add(K.path(d + 'L' + r(P.X(b)) + ' ' + r(P.Y(0)) + 'Z', cls || 'f-dep'));
    };
    P.dot = function (vx, vy, cls) { return P.add(K.circ(P.X(vx), P.Y(vy), 5, cls || 'pt')); };
    P.vline = function (vx, cls) { return P.add(K.line(P.X(vx), y, P.X(vx), y + h, cls || 'gd')); };
    P.hline = function (vy, cls) { return P.add(K.line(x, P.Y(vy), x + w, P.Y(vy), cls || 'gd')); };
    P.text = function (vx, vy, s, o2) { return P.add(K.text(P.X(vx), P.Y(vy), s, o2)); };
    P.out = function () {
      var ax = clamp(P.X(0), x, x + w), ay = clamp(P.Y(0), y, y + h), s = '';
      if (o.zero === false) { ax = x; ay = y + h; }
      s += K.arrow(x - 4, ay, x + w + 14, ay, 'k') + K.arrow(ax, y + h + 4, ax, y - 14, 'k');
      if (o.xl) s += K.text(x + w / 2, y + h + (o.xt ? 44 : 26), o.xl, { c: 'tb', a: 'middle' });
      if (o.yl) s += K.text(ax - 6, y - 22, o.yl, { c: 'tb', a: ax - x < 60 ? 'start' : 'middle' });
      (o.xt || []).forEach(function (t) { s += K.line(P.X(t[0]), ay - 4, P.X(t[0]), ay + 4, 'k') + K.text(P.X(t[0]), ay + 20, t[1], { a: 'middle', c: 'sm' }); });
      (o.yt || []).forEach(function (t) { s += K.line(ax - 4, P.Y(t[0]), ax + 4, P.Y(t[0]), 'k') + K.text(ax - 8, P.Y(t[0]) + 4, t[1], { a: 'end', c: 'sm' }); });
      return s + P.items.join('');
    };
    return P;
  };

  /* ---------- K.widget: tap-and-watch demo ----------
     K.widget(host, {controls:[...], draw(state) -> svg string, readout(state) -> html string})
     control: {id, type:'range', label, min, max, step, value, fmt(v)}
              {id, type:'choice', label, options:[[value,'label'],...], value}
              {id, type:'toggle', label, value:true|false}
     label and readout may use $...$ maths.
  */
  K.widget = function (host, cfg) {
    var st = {}, fig = document.createElement('div'), ctl = document.createElement('div'), ro = document.createElement('div');
    fig.className = 'wfig'; ctl.className = 'wctl'; ro.className = 'wread';
    host.appendChild(fig); host.appendChild(ctl); host.appendChild(ro);
    function math(el) { if (root.SSD && root.SSD.math) root.SSD.math(el); }
    function redraw() { fig.innerHTML = cfg.draw(st); if (cfg.readout) { var t = cfg.readout(st); ro.innerHTML = root.SSD && root.SSD.md ? root.SSD.md(t) : t; } }
    (cfg.controls || []).forEach(function (c) {
      st[c.id] = c.value;
      var row = document.createElement('div'); row.className = 'wrow';
      var lab = document.createElement('span'); lab.className = 'wlab'; lab.innerHTML = c.label || ''; row.appendChild(lab);
      if (c.type === 'range') {
        var inp = document.createElement('input'), val = document.createElement('span');
        inp.type = 'range'; inp.min = c.min; inp.max = c.max; inp.step = c.step || 'any'; inp.value = c.value;
        val.className = 'wval'; val.innerHTML = c.fmt ? c.fmt(c.value) : c.value;
        inp.addEventListener('input', function () { st[c.id] = parseFloat(inp.value); val.innerHTML = c.fmt ? c.fmt(st[c.id]) : st[c.id]; math(val); redraw(); });
        row.appendChild(inp); row.appendChild(val);
      } else if (c.type === 'choice') {
        var box = document.createElement('span'); box.className = 'wchoice';
        c.options.forEach(function (op) {
          var b = document.createElement('button'); b.type = 'button'; b.innerHTML = op[1]; b.className = 'b' + (op[0] === c.value ? ' on' : '');
          b.addEventListener('click', function () { st[c.id] = op[0]; Array.prototype.forEach.call(box.children, function (x) { x.classList.remove('on'); }); b.classList.add('on'); redraw(); });
          box.appendChild(b);
        });
        row.appendChild(box);
      } else if (c.type === 'toggle') {
        var t = document.createElement('button'); t.type = 'button'; t.className = 'b' + (c.value ? ' on' : ''); t.innerHTML = c.value ? 'on' : 'off';
        t.addEventListener('click', function () { st[c.id] = !st[c.id]; t.classList.toggle('on', st[c.id]); t.innerHTML = st[c.id] ? 'on' : 'off'; redraw(); });
        row.appendChild(t);
      }
      ctl.appendChild(row);
    });
    math(ctl); redraw();
    return { state: st, redraw: redraw };
  };

  // number formatting for readouts:  K.sci(1.45e10) -> '1.45 × 10^10' as KaTeX-ready text
  K.sci = function (v, sig) {
    if (v === 0) return '0'; sig = sig || 2;
    var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10), m = v / Math.pow(10, e);
    if (e >= -2 && e <= 3) return String(parseFloat(v.toPrecision(sig + 1)));
    return (Math.abs(m - 1) < 0.005 ? '' : m.toFixed(sig - 1) + '\\times') + '10^{' + e + '}';
  };

  root.K = K;
})(window);
