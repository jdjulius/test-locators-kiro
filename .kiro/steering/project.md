# Proyecto: test-locators-kiro

## Contexto
Proyecto de automatización de pruebas cuyo objetivo es reducir el trabajo manual de actualizar XPaths. La solución navega páginas web usando el MCP de Playwright, extrae los XPaths de los componentes y genera un JSON estructurado.

## Stack
- Playwright MCP para interacción con el navegador
- Node.js / TypeScript
- Output: archivos JSON con locators

## Estructura esperada del output
```json
{
  "nombre-componente": "xpath",
  "nombre-componente": "xpath"
}
```

## Tipos de navegación
- Por ruta directa (URL)
- Por flujo E2E (secuencia de pasos para llegar a la pantalla)

## Rol
Ingeniero de automatización de pruebas: creación de flujos nuevos, mantenimiento y flujos pendientes.
