const assert = require('assert'), fs = require('fs'), path = require('path');
const L = require('../licenses.js');
let n = 0; const test = (name, f) => { f(); n++; console.log('ok', name); };
const rows = fs.readFileSync(path.join(__dirname, '../data/licenses.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(','));
const get = k => L.FLEET.find(r => r[0] === k);

test('licenses.js matches data/licenses.csv', () => { assert.equal(rows.length, 94); rows.forEach((r, i) => assert.deepEqual(L.FLEET[i], [r[1], r[2], +r[3], r[0], r[4], r[5]])); });
test('94 reactors: 25 approved, 7 under review, 25 planned, 37 with no named plan', () => assert.deepEqual(['approved', 'applied', 'planned', 'none'].map(L.count), [25, 7, 25, 37]));
test('total capacity is about 102 gigawatts', () => assert.equal(Math.round(L.TOTAL / 1000), 102));
test('headline: 13 end by 2035. Six have applied, five plan to, and two have no named plan', () => {
  const o = rows.filter(r => +r[0].slice(0, 4) <= 2035); assert.equal(o.length, 13); assert.equal(L.over(2035).length, 13);
  const by = s => o.filter(r => r[4] === s).map(r => r[1]).sort();
  assert.equal(by('applied').length, 6); assert.equal(by('planned').length, 5); assert.deepEqual(by('none'), ['Calvert Cliffs 1', 'FitzPatrick']); assert.equal(by('approved').length, 0);
});
test('known end dates: Ginna 2029, Dresden 2 2049, Hatch 1 2054, St. Lucie 2 2063', () => {
  assert.equal(get('Ginna')[3], '2029-09-18'); assert.equal(get('Dresden 2')[3], '2049-12-22'); assert.equal(get('Hatch 1')[3], '2054-08-06'); assert.equal(get('St. Lucie 2')[3], '2063-04-06');
});
test('a renewal adds exactly 20 years, and only to the groups switched on', () => { assert.equal(L.ends(get('Ginna'), ['applied']), '2049-09-18'); assert.equal(L.ends(get('Ginna'), ['planned']), '2029-09-18'); assert.equal(L.ends(get('Dresden 2'), ['applied', 'planned', 'none']), '2049-12-22'); });
test('Quad Cities has the next five-year mark, and its owner plans to file in time', () => { const q = L.next()[0]; assert.equal(q.name, 'Quad Cities 1'); assert.equal(q.by, '2027-12-14'); assert.equal(q.late, false); });
test('only the two Arkansas reactors plan to file after their marks', () => assert.deepEqual(L.next().filter(q => q.late).map(q => q.name), ['Arkansas Nuclear One 1', 'Arkansas Nuclear One 2']));
test('capacity never rises with time or falls when more renewals are approved', () => {
  const sets = [[], ['applied'], ['applied', 'planned'], ['applied', 'planned', 'none']];
  for (let y = 2027; y <= 2070; y++) sets.forEach((s, i) => { assert(L.left(y, s) <= L.left(y - 1, s)); if (i) assert(L.left(y, s) >= L.left(y, sets[i - 1])); });
});
test('69 dates are on the reactor page, 24 add an approved renewal, and Watts Bar 1 uses its amendment', () => {
  const by = k => rows.filter(r => r[6] === k); assert.equal(by('page').length, 69); assert.equal(by('page+20').length, 24); assert.deepEqual(by('amendment').map(r => r[1]), ['Watts Bar 1']);
});
test('dates that were corrected on December 24, 2026', () => {
  for (const [k, d] of [['Watts Bar 1', '2036-02-07'], ['Watts Bar 2', '2055-10-21'], ['Waterford 3', '2044-12-18'], ['Grand Gulf 1', '2044-11-01'], ['Fermi 2', '2045-03-20'], ['River Bend 1', '2045-08-29'], ['South Texas 1', '2047-08-20'], ['South Texas 2', '2048-12-15']]) assert.equal(get(k)[3], d, k);
});
test("total capacity is 3.4% above EIA's net summer figure of 98,441 MW", () => assert.equal(Math.round((L.TOTAL / 98441 - 1) * 1000), 34));
console.log(n + ' tests passed');
