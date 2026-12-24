import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function loadBrowserModules() {
  const window = { dispatchEvent() {}, addEventListener() {} };
  const context = vm.createContext({ window, console });
  vm.runInContext(fs.readFileSync('src/core/plugin-bus.js', 'utf8'), context, { filename: 'plugin-bus.js' });
  vm.runInContext(fs.readFileSync('src/features/select-tools.js', 'utf8'), context, { filename: 'select-tools.js' });
  vm.runInContext(fs.readFileSync('src/input/gamepad.js', 'utf8'), context, { filename: 'gamepad.js' });
  return window;
}
const pad = () => ({ buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] });

test('filter helpers: rarity and role can be combined', () => {
  const window = loadBrowserModules();
  const core = window.SF7.selectCore;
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
  const window = loadBrowserModules();
  const core = window.SF7.gamepadCore;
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
