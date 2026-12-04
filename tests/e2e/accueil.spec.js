import { test, expect } from '@playwright/test';

test('la page du jeu s\'ouvre et une capture est enregistrée', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Trousseau');
  await expect(page.locator('canvas#jeu')).toBeVisible();
  await page.screenshot({ path: 'tests/e2e/captures/accueil.png' });
});
