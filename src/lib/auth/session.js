/**
 * Server-side admin session cookie.
 *
 * The login proxy (/api/auth/login) mirrors the token it hands to the browser
 * into an httpOnly cookie, so src/proxy.js can turn away requests for /admin
 * before any admin code is served. The browser copy in localStorage is kept
 * for the existing API calls. Admin data stays protected by the backend's own
 * token check; this is the "optimistic" gate the Next.js docs recommend.
 */

export const SESSION_COOKIE = "groot_admin_session";

/** Used when the token is not a JWT with an `exp` claim. */
const DEFAULT_MAX_AGE_SECONDS = 12 * 60 * 60;

/**
 * Read the `exp` claim (seconds since epoch) of a JWT without verifying it.
 * @param {string | undefined | null} token
 * @returns {number | null}
 */
export function readJwtExpiry(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const payload = JSON.parse(atob(padded));
    return typeof payload?.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
}

/**
 * Whether a session token is present and not past its expiry.
 * @param {string | undefined | null} token
 * @param {number} [nowSeconds]
 */
export function isSessionValid(token, nowSeconds = Date.now() / 1000) {
  if (!token) return false;
  const exp = readJwtExpiry(token);
  return exp === null || exp > nowSeconds;
}

/**
 * Pull the token out of the auth service's response, whichever shape it uses
 * (mirrors extractToken in src/services/authService.js).
 * @param {any} data
 * @returns {string | null}
 */
export function extractToken(data) {
  return (
    data?.token ||
    data?.idToken ||
    data?.accessToken ||
    data?.result?.token ||
    data?.result?.idToken ||
    data?.data?.token ||
    data?.data?.idToken ||
    null
  );
}

/**
 * Cookie attributes for a session token.
 * @param {string} token
 * @param {number} [nowSeconds]
 */
export function sessionCookieOptions(token, nowSeconds = Date.now() / 1000) {
  const exp = readJwtExpiry(token);
  const maxAge =
    exp !== null
      ? Math.max(0, Math.floor(exp - nowSeconds))
      : DEFAULT_MAX_AGE_SECONDS;
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: /** @type {const} */ ("strict"),
    path: "/",
    maxAge,
  };
}
