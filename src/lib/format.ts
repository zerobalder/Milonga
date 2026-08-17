export function clp(value: number): string {
  return "$" + value.toLocaleString("es-CL", { maximumFractionDigits: 0 });
}

export function plus(value: number): string {
  return value > 0 ? `+${clp(value)}` : "Sin costo";
}
