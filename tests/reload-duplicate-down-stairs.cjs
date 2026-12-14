const assert = require('node:assert/strict');
const { game } = require('../scripts/sim/harness.cjs');

const g = game(null, () => 0);
const read = expr => JSON.parse(g.run(`JSON.stringify(${expr})`));

for (const floor of [1, 5, 7]) {
  for (const type of ['down', 'boss']) {
    for (const sharesStart of [false, true]) {
      g.run(`
        s.guardiansDefeated = ${type === 'down' ? `[${floor}]` : '[]'};
        fresh(${floor});
        s.pos = s.boss;
        if (${sharesStart}) {
          s.cells[s.start].type = '';
          s.start = s.pos;
        }
        Object.assign(s.cells[s.pos], {open: true, spent: true});
      `);

      const oldPosition = g.run('s.pos');
      assert.equal(g.run('s.cells[s.pos].type'), type);
      g.run('reloadFloor()');
      const newGuardian = g.run('s.boss');
      const scenario = `${floor}F ${type}, shared start: ${sharesStart}`;
      assert.equal(g.run('s.pos'), oldPosition, scenario);
      assert.notEqual(newGuardian, oldPosition, scenario);
      for (const landmark of ['down', 'boss']) {
        assert.deepEqual(
          read(`s.cells.flatMap((c, i) => c.type === '${landmark}' ? [i] : [])`),
          landmark === type ? [newGuardian] : [],
          scenario
        );
      }
      assert.deepEqual(
        read('[s.cells[s.pos].type, s.cells[s.pos].open, s.cells[s.pos].spent]'),
        [sharesStart ? 'stairs' : '', true, true],
        scenario
      );
    }
  }
}
console.log('PASS 176 reload moves the guardian or descent and preserves current exploration and shared ascent');
