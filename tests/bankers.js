/* node tests/bankers.js : checks every banker card has a valid answer, a reason, a source, clean maths and clean figures. */
global.window = global;
global.katex = require('../vendor/katex/katex.min.js');
global.localStorage = { getItem: function () { return null; }, setItem: function () {} };
global.document = {};
require('../js/bankers.js');
require('../content/' + (process.argv[2] || 'bankers3') + '.js');
var BK = global.BK, bad = 0, per = {};
function fail(id, msg) { console.log('FAIL', id, msg); bad++; }
function maths(id, s) {
  if ((s.split('$').length - 1) % 2) fail(id, 'odd number of $');
  (s.match(/\$\$[^$]+\$\$|\$[^$]+\$/g) || []).forEach(function (m) {
    try { katex.renderToString(m.replace(/^\$+|\$+$/g, ''), { throwOnError: true }); } catch (e) { fail(id, 'katex: ' + e.message); }
  });
  if (/[A-Za-z]_[A-Za-z{]/.test(s.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, ''))) fail(id, 'underscore outside maths: ' + s.slice(0, 60));
}
function fig(id, f) { var s = f(); if (!/^<svg/.test(s) || /NaN|undefined/.test(s)) fail(id, 'figure'); }
BK.cards.forEach(function (c) {
  if (!BK.decks.some(function (d) { return d.id === c.d; })) fail(c.id, 'unknown deck');
  maths(c.id, c.q); if (c.fig) fig(c.id, c.fig);
  if (c.t === 'info') return;
  if (c.t === 'pick') fail(c.id, 'tick-several cards are not used');
  per[c.d] = (per[c.d] || 0) + 1;
  var ans = c.t === 'pick' ? c.a : [c.a];
  if (Array.isArray(c.a) !== (c.t === 'pick')) fail(c.id, 'answer shape');
  if (!c.o || ans.some(function (i) { return !(i >= 0 && i < c.o.length); })) fail(c.id, 'answer index');
  if (c.t === 'yn' && c.o.length !== 2) fail(c.id, 'yn options');
  if (!c.why) fail(c.id, 'no why'); else maths(c.id, c.why);
  if (!c.src) fail(c.id, 'no source'); else if (/_/.test(c.src)) fail(c.id, 'underscore in source');
  c.o.forEach(function (o) { if (typeof o === 'object') { fig(c.id, o.fig); if (o.t) maths(c.id, o.t); } else maths(c.id, o); });
  if (c.figA) fig(c.id, c.figA);
});
BK.decks.forEach(function (d) { if (d.sub) maths(d.id, d.sub); });
console.log(per, 'total', Object.keys(per).reduce(function (a, k) { return a + per[k]; }, 0));
console.log(bad ? bad + ' problem(s)' : 'all cards OK');
process.exit(bad ? 1 : 0);
