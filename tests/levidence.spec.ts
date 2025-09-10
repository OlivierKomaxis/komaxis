import test, { expect } from "@playwright/test";

test("L'evidence page test", async ({ page }) => {
    test.setTimeout(200_000);
  await page.goto("https://levidencefrance.fr/");
  //verifier titre du site
    await expect(page).toHaveTitle(/Spécialiste de la Pierre Naturelle/);

    //attendre le site bien charger
    await page.waitForLoadState('networkidle');
    //verifier logo
    await expect(page.locator('xpath=/html/body/div[1]/div[2]/div[1]/div/div/a/img')).toBeVisible();

    //fermer le site
    await page.close();
});