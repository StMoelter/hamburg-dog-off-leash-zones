export function formatArea(qm: string): string {
  const num = parseFloat(qm)
  if (isNaN(num)) return qm
  return num.toLocaleString('de-DE', { maximumFractionDigits: 0 }) + ' m\u00B2'
}
