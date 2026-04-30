/**
 * Devuelve el XPath de mayor prioridad para un componente.
 * Orden: id > name > data-testid > aria-label > label > class
 */
export type LocatorStrategies = Record<string, string>;

const PRIORITY = ["id", "name", "data-testid", "aria-label", "label", "href", "text", "class"];

export function xpath(strategies: LocatorStrategies): string {
  for (const key of PRIORITY) {
    if (strategies[key]) return strategies[key];
  }
  const first = Object.values(strategies)[0];
  if (!first) throw new Error(`No strategies found: ${JSON.stringify(strategies)}`);
  return first;
}
