import { expect, test } from '@playwright/test';

test('la page Actualités présente les étapes et des faits sourcés @public', async ({ page }) => {
  await page.goto('/actualites');
  await expect(page.locator('.etapes > li')).toHaveCount(6);
  const articles = page.locator('.news > li');
  expect(await articles.count()).toBeGreaterThan(3);
  expect(await page.locator('.news > li:not(:has(.news-source a))').count(), 'chaque actualité cite une source').toBe(0);
  await expect(page.locator('html')).not.toContainText('gabarit:');
});

test('l’assistant répond avec une source et avoue ses limites @public', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Poser une question' }).click();
  const champ = page.getByLabel('Votre question');
  await expect(champ).toBeFocused();
  await champ.fill('Quand commencent les consultations ?');
  await champ.press('Enter');
  const derniere = page.locator('.chatbot-echange').last();
  await expect(derniere).toContainText('Aucune date');
  await expect(derniere.locator('.chatbot-sources a').first()).toBeVisible();

  await champ.fill('<img src=x onerror=alert(1)> recette du pondu');
  await champ.press('Enter');
  await expect(page.locator('.chatbot-echange').last()).toContainText('Je n’ai pas cette information');
  expect(await page.locator('.chatbot-messages img').count(), 'la saisie reste du texte').toBe(0);

  await champ.press('Escape');
  await expect(page.locator('#dialogue-assistant')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Poser une question' })).toBeFocused();
});

test('les sous-menus s’ouvrent au clic et se ferment avec Échap @public', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/mentions');
  const bouton = page.getByRole('button', { name: 'Le Dialogue', exact: true });
  await bouton.click();
  await expect(page.getByRole('link', { name: 'Étapes du processus' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('link', { name: 'Étapes du processus' })).toBeHidden();
  await expect(bouton).toBeFocused();
});

test('une thématique choisie sur l’accueil est présélectionnée @public', async ({ page }) => {
  await page.goto('/');
  await page.locator('.themes a[href*="Sant"]').click();
  await expect(page.locator('select[name="theme"]')).toHaveValue('Santé');
  await page.goto('/participer?theme=Inconnue');
  await expect(page.locator('select[name="theme"]')).toHaveValue('');
});
