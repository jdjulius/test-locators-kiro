import { test, expect } from "@playwright/test";
import locators from "../locators/practice-form.locators.json";

/**
 * Test E2E: Practice Form
 * Flujo: Home → Forms → Practice Form
 * Locators: locators/practice-form.locators.json
 */
test("practice form - flujo completo", async ({ page }) => {
  // ── Navegación ──────────────────────────────────────────────
  await page.goto("https://demoqa.com/automation-practice-form");
  await expect(page).toHaveURL(/automation-practice-form/);

  // ── Datos personales ─────────────────────────────────────────
  await page.locator(locators["input-first-name"]).fill("Juan");
  await page.locator(locators["input-last-name"]).fill("Perez");
  await page.locator(locators["input-email"]).fill("juan.perez@example.com");

  // Género: click en el label para evitar problemas con el input oculto
  await page.locator(locators["label-gender-male"]).click();

  // Teléfono
  await page.locator(locators["input-mobile"]).fill("1234567890");

  // Hobbies: click en labels
  await page.locator(locators["label-hobby-sports"]).click();
  await page.locator(locators["label-hobby-music"]).click();

  // Dirección
  await page.locator(locators["textarea-current-address"]).fill("Calle Falsa 123");

  // Estado (react-select)
  await page.locator(locators["select-state"]).click();
  await page.locator(locators["select-state"]).fill("NCR");
  await page.keyboard.press("Enter");

  // Ciudad
  await page.locator(locators["select-city"]).click();
  await page.locator(locators["select-city"]).fill("Delhi");
  await page.keyboard.press("Enter");

  // ── Submit ───────────────────────────────────────────────────
  await page.locator(locators["btn-submit"]).scrollIntoViewIfNeeded();
  await page.locator(locators["btn-submit"]).click();

  // Verificar modal de confirmación
  await expect(page.locator("#example-modal-sizes-title-lg")).toBeVisible();
});
