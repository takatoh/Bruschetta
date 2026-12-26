export function buildUrl({ base, path = '', params = {} }) {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const url = new URL(normalizedBase)

  if (path) {
    const cleanPath = path.replace(/^\/+/, '')
    const resolved = new URL(cleanPath, url)
    url.pathname = resolved.pathname
  }

  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) continue
    url.searchParams.set(key, String(value))
  }

  return url
}
