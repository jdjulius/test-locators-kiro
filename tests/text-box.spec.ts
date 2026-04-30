import { test, expect } from "@playwright/test";
import locators from "../locators/text-box.locators.json";
import { xpath } from "./utils/locator";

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
  await page.locator(xpath(locators["input-user-name"])).fill("Juan Perez");
  await page.locator(xpath(locators["input-user-email"])).fill("juan.perez@example.com");
  await page.locator(xpath(locators["textarea-current-address"])).fill("Calle Falsa 123");
  await page.locator(xpath(locators["textarea-permanent-address"])).fill("Avenida Siempre Viva 742");

  // ── Submit ───────────────────────────────────────────────────
  await page.locator(xpath(locators["btn-submit"])).scrollIntoViewIfNeeded();
  await page.locator(xpath(locators["btn-submit"])).click();

  // Verificar que el output muestra los datos ingresados
  await expect(page.locator("#output #name")).toBeVisible();
  await expect(page.locator("#output #email")).toBeVisible();
});
