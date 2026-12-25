/** Resolve a file in /public against the site's base URL so it works at any deploy path. */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|data:)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
