import test from 'node:test';
import assert from 'node:assert/strict';
// V21: these modules are now true ES Modules with an explicit import graph.
globalThis.window = { dispatchEvent() {}, addEventListener() {} };
const { SF7 } = await import('../../src/core/plugin-bus.js');
await import('../../src/features/select-tools.js');
await import('../../src/input/gamepad.js');
const pad = () => ({ buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] });

test('filter helpers: rarity and role can be combined', () => {
  const core = SF7.selectCore;
  const chars = [
    { name: 'A', weapon: 'fist', stats: [4, 4, 3, 2] },
    { name: 'B', weapon: 'bow', stats: [2, 3, 2, 5] },
    { name: 'C', weapon: 'divine', stats: [5, 4, 4, 4] }
  ];
  window.SFFX = { TIER_OF: ['brave', 'epic', 'mythic'] };
  assert.equal(core.roleOf(chars[1]), '远程');
  assert.equal(core.roleOf(chars[2]), '术法');
  assert.deepEqual(Array.from(core.filterChars(chars, 'brave', 'all')), [0]);
  assert.deepEqual(Array.from(core.filterChars(chars, 'all', '远程')), [1]);
});

test('Xbox standard mapping covers gameplay and menu contexts', () => {
  const core = SF7.gamepadCore;
  const p = pad(); p.buttons[0].pressed = true;
  assert.deepEqual([...core.mapCodes(p, 'title||run')], ['Enter']);
  assert.deepEqual([...core.mapCodes(p, 'select|2|run')], ['KeyJ']);
  assert.deepEqual([...core.mapCodes(p, 'select|1|run')], ['Enter']);
  assert.deepEqual([...core.mapCodes(p, 'fight||run')], ['KeyW']);
  const p2 = pad(); p2.buttons[1].pressed = true; p2.buttons[5].pressed = true; p2.buttons[7].pressed = true;
  const fight = [...core.mapCodes(p2, 'fight||run')].sort();
  assert.deepEqual(fight, ['KeyI', 'KeyJ', 'KeyP'].sort());
  const p3 = pad(); p3.buttons[4].pressed = true; p3.axes[0] = 1;
  assert.deepEqual([...core.mapCodes(p3, 'fight||run')].sort(), ['KeyD', 'KeyU'].sort());
  assert.equal(core.contextKey({ screen: 'fight', paused: true, guideOpen: false, storyOpen: false }, { step: 2 }), 'fight||paused');
});
