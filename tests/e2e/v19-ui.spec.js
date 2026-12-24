import { test, expect } from '@playwright/test';

async function ready(page) {
  await page.goto('/index.html');
  await page.waitForFunction(() => window.SFFX && window.SF7 && window.SF7.api && window.SFFX.G.screen === 'title');
}

test.describe('V19 select tools', () => {
  test('recent, rarity/role filters and inline move list', async ({ page }) => {
    await ready(page);
    await expect(page.locator('#sf7Filter .sf7-fbtn[data-kind="tier"][data-val="treasure"]')).toHaveCount(1);
    await page.click('#btnStart');
    await expect.poll(() => page.evaluate(() => window.SFFX.G.screen)).toBe('select');
    await expect(page.locator('#sf7InlineMoves')).toBeVisible();
    await expect(page.locator('#sf7InlineMoves')).toContainText('招式表');

    // rarity filter: treasure contains exactly 姝
    await page.click('#sf7Filter .sf7-fbtn[data-kind="tier"][data-val="treasure"]');
    await expect(page.locator('#sf7FilterResults')).toBeVisible();
    await expect(page.locator('#sf7FilterResults .sf7-result-card')).toHaveCount(1);
    await expect(page.locator('#sf7FilterResults .sf7-result-card')).toContainText('姝');

    // role filter combines; all cards should be ranged role
    await page.click('#sf7Filter .sf7-fbtn[data-kind="tier"][data-val="all"]');
    await page.click('#sf7Filter .sf7-fbtn[data-kind="role"][data-val="远程"]');
    const ranged = await page.evaluate(() => window.SF7.selectCore.filterChars(window.SFFX.CHARS, 'all', '远程').length);
    expect(ranged).toBeGreaterThan(0);
    await expect(page.locator('#sf7FilterResults .sf7-result-card')).toHaveCount(ranged);
    await page.click('#sf7FilterClear');
    await expect(page.locator('#roster')).toBeVisible();

    // select 姝 via filter, verify inline moveset and recent history
    await page.click('#sf7Filter .sf7-fbtn[data-kind="tier"][data-val="treasure"]');
    await page.locator('#sf7FilterResults .sf7-result-card').click();
    await expect(page.locator('#pvName')).toContainText('姝');
    await expect(page.locator('#sf7InlineMoves')).toContainText('夜蔷薇');
    await page.locator('#sf7InlineMoves summary').click();
    await expect(page.locator('#sf7InlineMoves')).toHaveAttribute('open', '');
    await expect(page.locator('#sf7InlineMoves')).toContainText('必杀');
    await expect(page.locator('#sf7Recent .sf7-recent-chip')).toHaveCount(1);
    expect(await page.evaluate(() => localStorage.getItem('sf7_recent_v19'))).toContain('45');
  });

  test('3D Yaoguang preview uses Three.js and a 3D badge', async ({ page }) => {
    await ready(page);
    await page.click('#btnStart');
    await page.waitForFunction(() => window.SFFX.G.screen === 'select');
    await page.evaluate(() => window.SF7.selectTools.choose(46));
    await expect(page.locator('#pvName')).toContainText('瑶光');
    await expect.poll(() => page.evaluate(() => window.gl3dState && window.gl3dState().ready)).toBe(true);
    expect(await page.evaluate(() => window.gl3dState().pv)).toBe(true);
    await expect(page.locator('#gl3dPreview')).toBeVisible();
    await expect(page.locator('#tile46 .badge3d')).toHaveText('3D');
  });
});
