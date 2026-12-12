/* Home page: the 4-stage plan. */
(function () {
  SSD.figs.roadmap = function () {
    var s = '', W = 760, H = 250, bx = [20, 205, 390, 575], bw = 165, by = 60, bh = 96;
    var col = ['#1f4fbf', '#0f7f76', '#7b3fc4', '#a8480a'], name = ['Semiconductors', 'Junctions', 'MOSFET', 'BJT'];
    var one = ['carriers and\nthe band diagram', 'two materials touch:\nbands bend', 'a gate bends the\nbands: a channel', 'two junctions,\none thin base'];
    var re = ['', 'Stage 1 + contact', 'Stage 2 + a gate', 'two Stage 2 diodes'];
    bx.forEach(function (x, k) {
      s += '<rect x="' + x + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="#fff" stroke="' + col[k] + '" stroke-width="2"/><rect x="' + x + '" y="' + by + '" width="' + bw + '" height="7" fill="' + col[k] + '"/>';
      s += K.text(x + bw / 2, by + 32, 'Stage ' + (k + 1), { a: 'middle', c: 'tb' }) + K.text(x + bw / 2, by + 53, name[k], { a: 'middle', c: 'tb lg' }) + K.text(x + bw / 2, by + 73, one[k], { a: 'middle', c: 'sm' });
      if (k) s += K.arrow(bx[k - 1] + bw + 2, by + bh / 2, x - 3, by + bh / 2, 'k') + K.text(x + bw / 2, by + bh + 24, '= ' + re[k], { a: 'middle', c: 'nt' });
    });
    s += K.text(bx[0] + bw / 2, by + bh + 24, 'the trunk: learn it properly', { a: 'middle', c: 'nt' });
    s += K.path('M' + (bx[0] + bw / 2) + ' ' + (by - 6) + 'C' + (bx[0] + bw / 2) + ' 14,' + (bx[3] + bw / 2) + ' 14,' + (bx[3] + bw / 2) + ' ' + (by - 10), 'gd') + K.text(W / 2, 20, 'the 7 rules from Stage 1 are used in every stage', { a: 'middle', c: 'tm' });
    s += K.text(W / 2, H - 14, 'Review: do the due cards before every session', { a: 'middle', c: 'tb' });
    return K.svg(W, H, s, { label: 'The four stages and how each builds on the one before' });
  };
  SSD.home = function (page, api) {
    var h = api.h, all = api.allLessons(), next = all.filter(function (L) { return !api.mem.done[L.id]; })[0];
    page.appendChild(h('div', 'head', '<span class="sc">EEEN20070 Solid State Devices</span><span>4 chapters, 4 stages</span>'));
    page.appendChild(h('h1', '', 'SSD in 4 stages'));
    page.appendChild(h('div', 'intro', api.md('This module is **one idea used four times**. Chapter 1 is the idea. Chapters 2, 3 and 4 use it again.\n\nSo you do not learn four chapters. You learn **7 rules**, and practise drawing them until your hand knows them.')));
    page.appendChild(api.figBox('roadmap'));
    var row = h('p'); var go = h('a', 'b pri', next ? (Object.keys(api.mem.done).length ? 'Continue: ' : 'Start: ') + next.id + ' ' + api.inl(next.title) : 'All lessons done. Go to the Drill'); go.href = next ? '#/l/' + next.id : '#/drill';
    var ru = h('a', 'b', 'See the 7 rules first'); ru.href = '#/rules'; ru.style.marginLeft = '10px'; row.appendChild(go); row.appendChild(ru); page.appendChild(row);

    page.appendChild(h('h3', '', 'How every lesson works'));
    page.appendChild(h('div', 'loop', [['See', 'A diagram builds up one piece at a time.'], ['Play', 'You change something and watch what moves.'], ['Draw', 'You draw it on paper from memory, then check.'], ['Say', 'You explain it in a chain of short links.'], ['Do', 'The real tutorial question, at the right moment.']].map(function (x, i) { return '<div><b>' + (i + 1) + '. ' + x[0] + '</b>' + x[1] + '</div>'; }).join('')));
    page.appendChild(h('div', 'key', api.md('**Why this way.** The exam asks you to draw and explain from memory. Reading does not train that. Pulling it out of your own head does.\n\nSo the drawing and saying cards are the real study. Do them on paper every time, even when they feel slow.')));

    page.appendChild(h('h3', '', 'Review: how it sticks'));
    page.appendChild(h('div', 'intro', api.md('Every **diagram** and **written answer** the 2014 to 2018 papers asked for is in the **Review** deck, marked *Exam deck* in the lessons.\n\nRate each one: **Missed it** brings it back in 10 minutes, **Nearly** tomorrow, **Got it** after 1, then 2, then 4 days.\n\nStuck on a diagram? Use **Hint: the draw order** or **Study it first**, then hide it and draw it again.')));
    var rv = h('p'), ra = h('a', 'b', 'Open Review'); ra.href = '#/review'; rv.appendChild(ra); page.appendChild(rv);

    page.appendChild(h('h3', '', 'Bankers: click and move on'));
    page.appendChild(h('div', 'intro', api.md('The questions the papers keep asking, as **about 40 quick cards per stage**: one answer each, multiple choice, yes or no, or pick the diagram.\n\nMiss one and it comes straight back. Get it right and it returns tomorrow.')));
    var bkp = h('p'); [['1 Semiconductors', 'bankers1.html'], ['2 Junctions', 'bankers2.html'], ['3 MOSFET', 'bankers.html'], ['4 BJT', 'bankers4.html']].forEach(function (x) { var a = h('a', 'b', x[0]); a.href = x[1]; bkp.appendChild(a); bkp.appendChild(document.createTextNode(' ')); }); page.appendChild(bkp);

    page.appendChild(h('h3', '', 'The 4 stages'));
    var grid = h('div', 'stagegrid');
    Object.keys(SSD.stages).sort().forEach(function (s) {
      var S = SSD.stages[s], ls = api.lessonsOf(s), dn = ls.filter(function (L) { return api.mem.done[L.id]; }).length;
      var a = h('a', 'scard c' + s, '<span class="sc">Stage ' + s + '</span><b>' + api.inl(S.title) + '</b><small>' + api.inl(S.one || '') + '</small><small>' + (ls.length ? ls.length + ' lessons' : 'being built, later today') + ' · ' + (S.hours || '') + ' · ' + dn + ' done</small><div class="meter"><i style="width:' + (ls.length ? Math.round(100 * dn / ls.length) : 0) + '%"></i></div>');
      a.href = '#/s/' + s; grid.appendChild(a);
    });
    page.appendChild(grid);

    page.appendChild(h('h3', '', 'A 5 day plan'));
    page.appendChild(h('table', 'fs', [
      ['Day 1', 'Stage 1. Do not rush it. Everything later leans on it.'],
      ['Day 2', 'Review the due cards. Then Stage 2.'],
      ['Day 3', 'Review the due cards. Then Stage 3.'],
      ['Day 4', 'Review the due cards. Then Stage 4.'],
      ['Day 5', 'Review: "Everything once". Then redo every tutorial question on paper, without looking.']
    ].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join('')));
    page.appendChild(h('div', 'intro', api.md('Short on time? Do Stage 1 lessons on **energy bands** and all of Stage 2 first. They carry the most marks, and Stages 3 and 4 are built from them.')));
  };
})();
