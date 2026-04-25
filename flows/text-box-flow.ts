/**
 * Flujo E2E para llegar a la pantalla "Text Box"
 * Ruta: Home → Elements → Text Box
 */

export const flow = {
  name: "text-box-flow",
  startUrl: "https://demoqa.com/",
  targetScreen: "text-box",
  steps: [
    {
      action: "click",
      description: "Clic en la card Elements desde el home",
      xpath: "//a[@href='/elements']",
    },
    {
      action: "click",
      description: "Clic en Text Box en el menú lateral",
      xpath: "//span[normalize-space()='Text Box']",
    },
  ],
};

/**
 * Deja el navegador posicionado en: https://demoqa.com/text-box
 */
export async function navigate() {
  // mcp: browser_navigate({ url: flow.startUrl })
  for (const step of flow.steps) {
    // mcp: browser_click({ element: step.description, ref: <ref del snapshot> })
    console.log(`→ ${step.description}`);
  }
}
