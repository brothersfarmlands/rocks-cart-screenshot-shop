export type Theme = "light" | "dark";

/** Old or invalid saved preferences retain the original light appearance. */
export function resolveTheme(value: unknown): Theme {
  return value === "dark" ? "dark" : "light";
}