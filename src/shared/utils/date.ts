export function isDate(value: unknown): value is Date {
  return value instanceof Date && !isNaN(value.getTime());
}

export function isBefore(date: Date, dateToCompare: Date): boolean {
  return date < dateToCompare;
}
