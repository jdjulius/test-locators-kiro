/**
 * Script principal de extracción de XPaths.
 * Usa el MCP de Playwright para navegar cada pantalla registrada
 * en config/screens.ts y genera los archivos JSON en locators/
 *
 * Uso:
 *   npm run extract                  # extrae todas las pantallas
 *   npm run extract -- --name login  # extrae solo la pantalla "login"
 */

import * as fs from "fs";
import * as path from "path";
import { screens, Screen } from "../config/screens";

const LOCATORS_DIR = path.join(__dirname, "../locators");

function ensureLocatorsDir() {
  if (!fs.existsSync(LOCATORS_DIR)) {
    fs.mkdirSync(LOCATORS_DIR, { recursive: true });
  }
}

function saveLocators(screenName: string, locators: Record<string, string>) {
  const filePath = path.join(LOCATORS_DIR, `${screenName}.locators.json`);
  fs.writeFileSync(filePath, JSON.stringify(locators, null, 2), "utf-8");
  console.log(`✓ Locators guardados: ${filePath}`);
}

function getTargetScreens(): Screen[] {
  const args = process.argv.slice(2);
  const nameIndex = args.indexOf("--name");
  if (nameIndex !== -1 && args[nameIndex + 1]) {
    const name = args[nameIndex + 1];
    const found = screens.filter((s) => s.name === name);
    if (!found.length) throw new Error(`Pantalla "${name}" no encontrada en config/screens.ts`);
    return found;
  }
  return screens;
}

async function main() {
  ensureLocatorsDir();
  const targets = getTargetScreens();

  if (!targets.length) {
    console.log("No hay pantallas registradas en config/screens.ts");
    return;
  }

  for (const screen of targets) {
    console.log(`\nProcesando: ${screen.name} (${screen.type})`);

    if (screen.type === "url" && screen.url) {
      console.log(`  → Navegar a: ${screen.url}`);
      // El agente con MCP de Playwright debe:
      // 1. Navegar a screen.url
      // 2. Extraer XPaths de los componentes interactivos
      // 3. Llamar saveLocators(screen.name, { ... })
    } else if (screen.type === "flow" && screen.flow) {
      console.log(`  → Ejecutar flujo: flows/${screen.flow}.ts`);
      // El agente con MCP de Playwright debe:
      // 1. Importar y ejecutar el flujo flows/<screen.flow>.ts
      // 2. Extraer XPaths una vez en la pantalla objetivo
      // 3. Llamar saveLocators(screen.name, { ... })
    }
  }
}

main().catch(console.error);
