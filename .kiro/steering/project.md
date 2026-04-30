# Proyecto: test-locators-kiro

## Contexto
Proyecto de automatización de pruebas cuyo objetivo es reducir el trabajo manual de actualizar XPaths. La solución navega páginas web usando el MCP de Playwright, extrae los XPaths de los componentes y genera un JSON estructurado.

## Stack
- Playwright MCP para interacción con el navegador
- Node.js / TypeScript
- Output: archivos JSON con locators

## Estructura esperada del output

Cada componente tiene un objeto con múltiples estrategias de localización, priorizadas de más a menos estable:

```json
{
  "nombre-componente": {
    "id":          "//*[@id=\"valor\"]",
    "name":        "//input[@name=\"valor\"]",
    "data-testid": "//*[@data-testid=\"valor\"]",
    "class":       "//input[@class=\"valor\"]"
  }
}
```

Solo se incluyen las estrategias que el elemento realmente tiene. El orden de prioridad es: `id` > `name` > `data-testid` > `aria-label` > `class`.

## Tipos de navegación
- Por ruta directa (URL)
- Por flujo E2E (secuencia de pasos para llegar a la pantalla)

## Rol
Ingeniero de automatización de pruebas: creación de flujos nuevos, mantenimiento y flujos pendientes.
