import { test, expect } from '@playwright/test';

test('Maintenir une flèche fait avancer le joueur', async ({ page }) => {
  await page.goto('/');
  const canvas = page.locator('canvas#jeu');
  await expect(canvas).toBeVisible();

  const avant = await page.evaluate(() => window.__game.joueur);
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(500);
  await page.keyboard.up('ArrowRight');
  const apres = await page.evaluate(() => window.__game.joueur);

  expect(apres.x).toBeGreaterThan(avant.x);
  expect(apres.y).toBeCloseTo(avant.y);
  expect(await page.evaluate(() => window.__game.victoire)).toBe(false);

  // Vue du jeu pour le guide : le joueur vient de passer le trou vers la salle 2.
  await canvas.screenshot({ path: '../guide/captures/jeu-vue.png' });
});
