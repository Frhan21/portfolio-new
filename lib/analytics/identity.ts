export const VISITOR_COOKIE = 'pv_vid';
export const SESSION_COOKIE = 'pv_sid';

// Sesi dianggap baru setelah idle 30 menit (slide setiap pageview).
export const SESSION_IDLE_MS = 30 * 60 * 1000;
export const SESSION_COOKIE_MAX_AGE = Math.floor(SESSION_IDLE_MS / 1000);
export const VISITOR_COOKIE_MAX_AGE = 365 * 24 * 60 * 60;

export const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
