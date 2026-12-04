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
})();
