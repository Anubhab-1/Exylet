/**
 * Joins truthy class names into a single space-delimited string.
 */
export function cn(
  ...classes: ReadonlyArray<string | undefined | null | false>
): string {
  return classes.filter(Boolean).join(" ");
}
