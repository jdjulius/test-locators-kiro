import { test, expect } from "@playwright/test";
import locators from "../locators/practice-form.locators.json";
import { xpath } from "./utils/locator";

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
  await page.locator(xpath(locators["input-first-name"])).fill("Juan");
  await page.locator(xpath(locators["input-last-name"])).fill("Perez");
  await page.locator(xpath(locators["input-email"])).fill("juan.perez@example.com");

  // Género: click en label (más estable que check en el input)
  await page.locator(locators["radio-gender-male"]["label"]).click();

  // Teléfono
  await page.locator(xpath(locators["input-mobile"])).fill("1234567890");

  // Hobbies: click en labels
  await page.locator(locators["checkbox-hobby-sports"]["label"]).click();
  await page.locator(locators["checkbox-hobby-music"]["label"]).click();

  // Dirección
  await page.locator(xpath(locators["textarea-current-address"])).fill("Calle Falsa 123");

  // Estado (react-select)
  await page.locator(xpath(locators["select-state"])).click();
  await page.locator(xpath(locators["select-state"])).fill("NCR");
  await page.keyboard.press("Enter");

  // Ciudad
  await page.locator(xpath(locators["select-city"])).click();
  await page.locator(xpath(locators["select-city"])).fill("Delhi");
  await page.keyboard.press("Enter");

  // ── Submit ───────────────────────────────────────────────────
  await page.locator(xpath(locators["btn-submit"])).scrollIntoViewIfNeeded();
  await page.locator(xpath(locators["btn-submit"])).click();

  // Verificar modal de confirmación
  await expect(page.locator("#example-modal-sizes-title-lg")).toBeVisible();
});
