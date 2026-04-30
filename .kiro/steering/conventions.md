# Convenciones del proyecto

## Código
- Usar TypeScript estricto
- Nombrar archivos de locators como `<nombre-pantalla>.locators.json`
- Guardar los JSON generados en la carpeta `locators/`
- Nombrar los componentes en kebab-case (ej: `btn-login`, `input-username`)

## XPaths
- Preferir XPaths relativos sobre absolutos
- Por cada componente, extraer todas las estrategias disponibles en este orden de prioridad: `id` > `name` > `data-testid` > `aria-label` > `class`
- Evitar XPaths basados en índices numéricos o clases CSS dinámicas
- El JSON resultante tiene esta estructura por componente:
```json
{
  "nombre-componente": {
    "id":          "//*[@id=\"valor\"]",
    "name":        "//input[@name=\"valor\"]",
    "data-testid": "//*[@data-testid=\"valor\"]",
    "aria-label":  "//*[@aria-label=\"valor\"]",
    "class":       "//input[@class=\"valor\"]"
  }
}
```
- En los tests, usar siempre la primera estrategia disponible (la de mayor prioridad)

## Flujos E2E
- Documentar cada flujo en `flows/<nombre-flujo>.ts`
- Cada flujo debe exportar una función `navigate()` que deja el navegador en la pantalla objetivo

## Estructura de carpetas
```
locators/          # JSONs generados con los XPaths
flows/             # Flujos E2E para llegar a pantallas
scripts/           # Scripts de extracción de locators
```

## Tests de levantamiento de XPaths

- Por cada pantalla registrada en `config/screens.ts`, generar un test en `tests/<nombre-pantalla>.spec.ts`
- El test debe ser un único `test()` que cubra el flujo completo de la pantalla
- Si la pantalla tiene `type: "flow"`, el test debe ejecutar los pasos del flujo definido en `flows/<nombre-flujo>.ts` para llegar a la pantalla objetivo
- Si la pantalla tiene `type: "url"`, el test navega directamente con `page.goto(url)`
- El test debe usar los locators del archivo `locators/<nombre-pantalla>.locators.json`
- Para radios y checkboxes, hacer `.click()` sobre el `label[@for="<id>"]` en lugar de `.check()` sobre el input, ya que el label es el elemento visible e interactuable
- Para react-select, hacer `.click()` seguido de `.fill()` y `keyboard.press("Enter")` sobre el input del select
- El test debe terminar verificando que la acción principal de la pantalla fue exitosa (ej: modal de confirmación, navegación a nueva URL, etc.)
- Guardar los tests en la carpeta `tests/`
