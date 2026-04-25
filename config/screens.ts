/**
 * Registro de pantallas del proyecto.
 * Agrega aquí cada pantalla que necesites mapear.
 */

export type NavigationType = "url" | "flow";

export interface Screen {
  name: string;           // nombre en kebab-case, usado para el archivo de salida
  type: NavigationType;
  url?: string;           // para navegación directa
  flow?: string;          // nombre del archivo en flows/ (sin extensión)
  description?: string;
}

export const screens: Screen[] = [
  {
    name: "home",
    type: "url",
    url: "https://demoqa.com/",
    description: "Home de DemoQA - listado de categorías principales"
  },
  {
    name: "practice-form",
    type: "flow",
    flow: "practice-form-flow",
    description: "Formulario de práctica — se llega desde Home → Forms → Practice Form"
  },
  {
    name: "text-box",
    type: "flow",
    flow: "text-box-flow",
    description: "Text Box — se llega desde Home → Elements → Text Box"
  },
];
