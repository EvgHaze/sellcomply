import { BASE } from './base';
const basePath = BASE.replace(/\/$/, '');

/** Build an absolute, base-aware path for internal links. */
export function u(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  if (p === '/') return `${basePath}/`;
  return `${basePath}${p}`;
}

/** Absolute URL for canonical / OG tags. */
export function abs(path: string, site: string): string {
  return new URL(u(path), site).toString();
}
