const EXCLUDED_PREFIXES = ['/dashboard', '/login', '/register', '/api'];

export function normalizePath(raw: unknown): string | null {
  if (typeof raw !== 'string' || !raw.startsWith('/')) return null;
  const pathOnly = raw.split(/[?#]/)[0];
  const trimmed = pathOnly.length > 1 ? pathOnly.replace(/\/+$/, '') : '/';
  return trimmed || '/';
}

export function isTrackablePath(path: string): boolean {
  return !EXCLUDED_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`)
  );
}

export function extractProjectSlug(path: string): string | null {
  const match = path.match(/^\/projects\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}
