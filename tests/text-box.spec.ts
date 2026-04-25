import { test, expect } from "@playwright/test";
import locators from "../locators/text-box.locators.json";

/**
 * Test E2E: Text Box
 * Flujo: Home → Elements → Text Box
 * Locators: locators/text-box.locators.json
 */
test("text box - flujo completo", async ({ page }) => {
  // ── Navegación ──────────────────────────────────────────────
  await page.goto("https://demoqa.com/text-box");
  await expect(page).toHaveURL(/text-box/);

  // ── Llenar formulario ────────────────────────────────────────
  await page.locator(locators["input-full-name"]).fill("Juan Perez");
  await page.locator(locators["input-email"]).fill("juan.perez@example.com");
  await page.locator(locators["textarea-current-address"]).fill("Calle Falsa 123");
  await page.locator(locators["textarea-permanent-address"]).fill("Avenida Siempre Viva 742");

  // ── Submit ───────────────────────────────────────────────────
  await page.locator(locators["btn-submit"]).scrollIntoViewIfNeeded();
  await page.locator(locators["btn-submit"]).click();

  // Verificar que el output muestra los datos ingresados
  await expect(page.locator("#output #name")).toBeVisible();
  await expect(page.locator("#output #email")).toBeVisible();
});
