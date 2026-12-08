/**
 * Normalised base path. Astro exposes BASE_URL without a trailing slash when
 * `base` is configured without one, which silently breaks every string
 * concatenation (`${BASE_URL}checker/` -> "/sellcomplychecker/").
 */
const raw = import.meta.env.BASE_URL || '/';
export const BASE = raw.endsWith('/') ? raw : `${raw}/`;
