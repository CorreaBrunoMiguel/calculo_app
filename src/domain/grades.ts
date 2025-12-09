export function isValidGradeValue(g: unknown, max = 10): g is number {
  return typeof g === "number" && Number.isFinite(g) && g >= 0 && g <= max;
}
