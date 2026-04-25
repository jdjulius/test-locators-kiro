/**
 * Flujo E2E para llegar a la pantalla "Practice Form"
 * Ruta: Home → Forms → Practice Form
 *
 * El agente con MCP de Playwright debe llamar navigate()
 * antes de extraer los XPaths de la pantalla objetivo.
 */

export const flow = {
  name: "practice-form-flow",
  startUrl: "https://demoqa.com/",
  targetScreen: "practice-form",
  steps: [
    {
      action: "click",
      description: "Clic en la card Forms desde el home",
      xpath: "//a[@href='/forms']",
    },
    {
      action: "click",
      description: "Clic en Practice Form en el menú lateral",
      xpath: "//span[normalize-space()='Practice Form']",
    },
  ],
};

/**
 * Función principal del flujo.
 * El agente MCP ejecuta cada paso en orden y deja
 * el navegador posicionado en la pantalla objetivo.
 */
export async function navigate() {
  // Paso 1: ir al home
  // mcp: browser_navigate({ url: flow.startUrl })

  // Paso 2: ejecutar cada step en orden
  for (const step of flow.steps) {
    // mcp: browser_click({ element: step.description, ref: <ref del snapshot> })
    console.log(`→ ${step.description}`);
  }

  // Al terminar, el navegador está en: https://demoqa.com/automation-practice-form
}