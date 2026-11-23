export function parseGrade(value: string): number | null {
  const score = Number(value);
  return value.trim() !== "" && Number.isInteger(score) && score >= 0 && score <= 100 ? score : null;
}