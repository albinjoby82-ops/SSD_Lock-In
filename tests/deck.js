// Checks the exam deck (content/r.js): every entry must match exactly one lesson card, and card ids must be unique.
// Run: node tests/deck.js      (no browser needed)
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const noop = () => {};
const el = () => new Proxy(function () {}, { get: (t, k) => k === 'style' ? {} : k === 'classList' ? { add: noop, remove: noop, toggle: noop, contains: () => false } : k === 'children' ? [] : k === Symbol.toPrimitive ? () => '' : el(), apply: () => el(), set: () => true });
const ctx = { console, setTimeout, setInterval: noop, Date, Math, JSON, localStorage: { getItem: () => null, setItem: noop }, katex: { renderToString: (t) => t }, location: { hash: '' }, history: { replaceState: noop }, navigator: {} };
ctx.window = ctx; ctx.addEventListener = noop; ctx.document = { createElement: el, querySelector: el, querySelectorAll: () => [], addEventListener: noop, body: el(), getElementById: el };
vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const m of html.matchAll(/<script src="([^"?]+)[^"]*"/g)) if (!/vendor/.test(m[1])) vm.runInContext(fs.readFileSync(path.join(root, m[1]), 'utf8'), ctx, { filename: m[1] });
const SSD = ctx.SSD, warns = []; const cw = console.warn; console.warn = (...a) => warns.push(a.join(' '));
try { SSD.start(); } catch (e) { /* the DOM parts of start() need a browser; embeds and the deck are resolved before them */ }
console.warn = cw;
let core = 0; const ids = {}; let dup = 0;
Object.values(SSD.lessons).forEach(L => (L.cards || []).forEach(c => { if (c.core) core++; if (c.t === 'draw' || c.t === 'say') { const id = SSD.srDebug.sid(L, c); if (ids[id]) { dup++; console.log('duplicate card id', id, L.id); } ids[id] = 1; } }));
console.log(`deck entries ${SSD.deckSpec.length}, matched ${core}, draw/type-it cards ${Object.keys(ids).length}, duplicate ids ${dup}`);
warns.forEach(w => console.log('WARN', w));
process.exit(core === SSD.deckSpec.length && !warns.length && !dup ? 0 : 1);
