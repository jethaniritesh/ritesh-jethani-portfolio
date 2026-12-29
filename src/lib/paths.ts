/** Resolve website file paths safely. */
export function withBase(path?: string): string {
  if (!path) return "";

  if (/^(https?:|mailto:|tel:|data:)/i.test(path)) {
    return path;
  }

  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

  return `${base}/${path.replace(/^\//, "")}`;
}
