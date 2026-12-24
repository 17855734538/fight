import { test, expect } from '@playwright/test';

test('V19 HUD layer + 3D battle + mechanics smoke', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto('/index.html');
  await page.waitForFunction(() => window.SFFX && window.SF7 && window.SF7.api);
  await page.click('#btnTraining');
  await page.waitForFunction(() => window.SFFX.G.screen === 'select');
  await page.evaluate(() => window.SF7.selectTools.choose(46));
  await page.click('#btnSelNext');
  await page.click('#btnFight');
  await page.waitForFunction(() => window.SFFX.G.screen === 'fight' && window.SFFX.G.phase === 'fight', null, { timeout: 25_000 });

  await page.waitForFunction(() => window.gl3dState().active >= 1);
  expect(await page.evaluate(() => window.gl3dState().ready)).toBe(true);
  // HUD must now be painted on its own canvas above the WebGL layer.
  await page.waitForTimeout(250);
  const hudPainted = await page.evaluate(() => {
    const c = document.getElementById('hudCanvas'); if (!c) return 0;
    const d = c.getContext('2d').getImageData(0, 0, c.width, Math.min(c.height, 260)).data;
    let painted = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) painted++;
    return painted;
  });
  expect(hudPainted).toBeGreaterThan(100);
  expect(await page.evaluate(() => !!document.getElementById('hudCanvas'))).toBe(true);

  // Let opponent stand still next to the player, then hit with U and check damage/mark.
  await page.evaluate(() => {
    const G = window.SFFX.G, f = G.f[0], d = G.f[1];
    G.announce.length = 0; f.x = 500; f.facing = 1; f.drive = 600; f.meter = 100; f.hp = f.maxHp = 99999;
    d.x = 590; d.y = 0; d.facing = -1; d.ai = null; d.hp = d.maxHp = 99999; d.ghostHp = 99999;
    G.training.infDrive = true;
  });
  await page.keyboard.press('u');
  await page.waitForFunction(() => window.SFFX.G.f[1].hp < 99999, null, { timeout: 8000 });
  expect(await page.evaluate(() => window.SFFX.G.f[1].ygN)).toBeGreaterThanOrEqual(1);
  expect(errors, errors.join('\n')).toEqual([]);
});

test('V19 Xbox pad mock can start from the title and confirm a fighter', async ({ page }) => {
  await page.addInitScript(() => {
    window.__fakePad = {
      id: 'Xbox Wireless Controller (STANDARD GAMEPAD)', index: 0, connected: true, mapping: 'standard', timestamp: 0,
      buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0, touched: false })), axes: [0, 0, 0, 0]
    };
    Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: () => [window.__fakePad] });
  });
  await page.goto('/index.html');
  await page.waitForFunction(() => window.SFFX && window.SF7 && window.SF7.api);
  await expect(page.locator('#xboxPadHud')).not.toHaveClass(/off/);
  const press = async (i, on) => page.evaluate(([i, on]) => { const b = window.__fakePad.buttons[i]; b.pressed = on; b.value = on ? 1 : 0; }, [i, on]);
  const settle = ctx => page.waitForFunction(ctx => {
    const s = window.SF7.gamepad && window.SF7.gamepad.state;
    return s && !s.blocked && (!ctx || s.lastCtx === ctx);
  }, ctx || null, { timeout: 5000 });
  await page.waitForFunction(() => window.SF7.gamepad && /^title/.test(window.SF7.gamepad.state.lastCtx));
  // A on the title -> select step 1
  await press(0, true); await page.waitForFunction(() => window.SFFX.G.screen === 'select'); await press(0, false); await settle('select|1|run'); await page.waitForTimeout(60);
  // Start -> next to roster step
  await press(9, true); await page.waitForFunction(() => window.SFFX.SEL.step === 2); await press(9, false); await settle('select|2|run'); await page.waitForTimeout(60);
  const before = await page.evaluate(() => window.SFFX.SEL.cursor);
  // D-pad right changes cursor
  await press(15, true); await page.waitForFunction(b => window.SFFX.SEL.cursor !== b, before); await press(15, false); await settle('select|2|run'); await page.waitForTimeout(60);
  // A confirms the fighter
  await press(0, true); await page.waitForFunction(() => window.SFFX.SEL.l1); await press(0, false); await settle('select|2|run');
  expect(await page.evaluate(() => window.SFFX.G.screen)).toBe('select');
});

test('V19 Blender glTF SkinnedMesh rebuild for 神化·许文磊', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/index.html');
  await page.waitForFunction(() => window.SFFX && window.SF7 && window.SF7.api);
  await page.evaluate(() => { window.SFFX.G.divineUnlocked = true; });
  await page.click('#btnTraining');
  await page.waitForFunction(() => window.SFFX.G.screen === 'select');
  await page.evaluate(() => window.SF7.selectTools.choose(29));
  await expect(page.locator('#pvName')).toContainText('神化');
  await page.waitForFunction(() => window.gl3dState().gltf === 'ready', null, { timeout: 20_000 });
  const st = await page.evaluate(() => window.gl3dState());
  expect(st.gltfClips).toEqual(expect.arrayContaining(['Idle', 'Walk', 'Run', 'Slash', 'Overhead', 'Super', 'Intro', 'Win', 'Block', 'Jump', 'Dash']));
  await page.click('#btnSelNext');
  await page.click('#btnFight');
  await page.waitForFunction(() => window.SFFX.G.screen === 'fight' && window.SFFX.G.phase === 'fight', null, { timeout: 25_000 });
  await page.waitForFunction(() => window.gl3dState().kinds.includes('divine-gltf'), null, { timeout: 8_000 });
  await page.waitForTimeout(500);
  const fight = await page.evaluate(() => window.gl3dState());
  expect(fight.skinned).toBeGreaterThan(0);
  expect(fight.gltfClips).toContain('Idle');
  // A real hit with the skinned model active.
  await page.evaluate(() => {
    const G = window.SFFX.G, f = G.f[0], d = G.f[1];
    G.announce.length = 0; f.x = 500; f.facing = 1; f.drive = 600; f.meter = 100; f.divine = 300; f.hp = f.maxHp = 99999;
    d.x = 590; d.y = 0; d.facing = -1; d.ai = null; d.hp = d.maxHp = 99999; d.ghostHp = 99999; G.training.infDrive = true;
  });
  await page.keyboard.press('u');
  await page.waitForFunction(() => window.SFFX.G.f[1].hp < 99999, null, { timeout: 8_000 });
  expect(await page.evaluate(() => window.SFFX.G.f[0].divine)).toBeGreaterThan(0);
  expect(errors, errors.join('\n')).toEqual([]);
});

test('V20 姝：强化后的蔷薇印记引爆、回复与处刑', async ({ page }) => {
  await page.goto('/index.html');
  await page.waitForFunction(() => window.SFFX && window.SF7 && window.SF7.api);
  expect(await page.evaluate(() => ({ hp: window.SFFX.CHARS[45].hp, dmg: window.SFFX.CHARS[45].u.dmg, sup: window.SFFX.CHARS[45].sup.dmg }))).toEqual({ hp: 1220, dmg: 68, sup: 34 });
  await page.click('#btnTraining');
  await page.waitForFunction(() => window.SFFX.G.screen === 'select');
  await page.evaluate(() => window.SF7.selectTools.choose(45));
  await page.click('#btnSelNext');
  await page.click('#btnFight');
  await page.waitForFunction(() => window.SFFX.G.screen === 'fight' && window.SFFX.G.phase === 'fight', null, { timeout: 25_000 });
  await page.evaluate(() => {
    const G = window.SFFX.G, f = G.f[0], d = G.f[1];
    G.announce.length = 0; G.training.infDrive = true; G.training.autoHeal = true;
    f.x = 500; f.facing = 1; f.drive = 600; f.meter = 50; f.hp = 600; d.ai = null;
    d.x = 590; d.y = 0; d.facing = -1; d.maxHp = 99999; d.hp = 99999; d.ghostHp = 99999; d.shuN = 2; d.shuT = 300;
  });
  await page.keyboard.press('u');
  await page.waitForFunction(() => window.SFFX.G.f[1].hp < 99999, null, { timeout: 8_000 });
  const r = await page.evaluate(() => {
    const f = window.SFFX.G.f[0], d = window.SFFX.G.f[1];
    return { rootT: d.rootT, mark: d.shuN, hp: f.hp, maxHp: f.maxHp, meter: f.meter };
  });
  expect(r.rootT).toBeGreaterThan(0);
  expect(r.mark).toBe(0);
  expect(r.hp).toBeGreaterThan(600);
});
