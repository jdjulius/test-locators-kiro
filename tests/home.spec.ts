import { test, expect } from "@playwright/test";
import locators from "../locators/home.locators.json";
import { xpath } from "./utils/locator";

/**
 * Test E2E: Home
 * Navegación: URL directa
 * Locators: locators/home.locators.json
 */
test("home - verificar cards de navegación", async ({ page }) => {
  // ── Navegación ──────────────────────────────────────────────
  await page.goto("https://demoqa.com/");
  await expect(page).toHaveURL("https://demoqa.com/");

  // ── Verificar que todas las cards están visibles ─────────────
  await expect(page.locator(xpath(locators["card-elements"]))).toBeVisible();
  await expect(page.locator(xpath(locators["card-forms"]))).toBeVisible();
  await expect(page.locator(xpath(locators["card-alerts-frame-windows"]))).toBeVisible();
  await expect(page.locator(xpath(locators["card-widgets"]))).toBeVisible();
  await expect(page.locator(xpath(locators["card-interactions"]))).toBeVisible();
  await expect(page.locator(xpath(locators["card-book-store-application"]))).toBeVisible();

  // ── Verificar navegación a Elements ─────────────────────────
  await page.locator(xpath(locators["card-elements"])).click();
  await expect(page).toHaveURL(/\/elements/);
});
