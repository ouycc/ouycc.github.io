export const withBase = (path?: string) => {
  if (!path) return path
  const clean = path.startsWith('/') ? path.slice(1) : path
  // Must be a direct `import.meta.env.BASE_URL` access so Vite can statically
  // replace it at build time (required for sub-path deployments on Pages).
  const base = import.meta.env.BASE_URL || '/'
  const normalized = base.endsWith('/') ? base : base + '/'
  return normalized + clean
}
