// Files in public/ are served from the site root, or from a sub-path when Vite's `base` is set.
export function publicUrl(fileName) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${fileName}`;
}
