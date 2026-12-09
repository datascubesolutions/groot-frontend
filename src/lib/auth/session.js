/**
 * Server-side admin session cookie.
 *
 * After a successful login, /api/auth/login sets an httpOnly cookie holding
 * the session's expiry signed with HMAC-SHA256 (ADMIN_SESSION_SECRET). That
 * lets src/proxy.js and the admin API routes tell a real session from a
 * hand-made cookie before any admin page or data is served. The browser copy
 * of the token in localStorage is kept for the existing backend API calls,
 * which the backend checks itself.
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

/* ─── Signed session cookie ──────────────────────────────────────────────── */

const encoder = new TextEncoder();
let warnedMissingSecret = false;

/**
 * Development-only fallback. It must be a constant: the proxy and the route
 * handlers run in separate bundles, so a per-module random value would differ
 * between the code that signs a session and the code that checks it.
 */
const DEV_SECRET = "groot-dev-only-admin-session-secret";

/**
 * The signing secret. Production needs ADMIN_SESSION_SECRET; development falls
 * back to a fixed dev-only value.
 * @returns {string | null}
 */
function getSecret() {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return DEV_SECRET;
  if (!warnedMissingSecret) {
    warnedMissingSecret = true;
    console.error(
      "ADMIN_SESSION_SECRET is not set: admin sessions are disabled."
    );
  }
  return null;
}

/** @param {Uint8Array} bytes */
function toBase64Url(bytes) {
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/**
 * @param {string} value
 * @param {string} secret
 */
async function sign(value, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const mac = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return toBase64Url(new Uint8Array(mac));
}

/**
 * Constant-time string comparison.
 * @param {string} a
 * @param {string} b
 */
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Build the signed cookie value for a session: "<expiry>.<signature>".
 * @param {string} token the token the auth service returned
 * @param {number} [nowSeconds]
 * @returns {Promise<string | null>} null when no secret is configured
 */
export async function createSessionValue(
  token,
  nowSeconds = Date.now() / 1000
) {
  const secret = getSecret();
  if (!secret) return null;
  const exp = readJwtExpiry(token) ?? nowSeconds + DEFAULT_MAX_AGE_SECONDS;
  const payload = String(Math.floor(exp));
  return `${payload}.${await sign(payload, secret)}`;
}

/**
 * Whether a session cookie carries a valid signature and has not expired.
 * @param {string | undefined | null} value
 * @param {number} [nowSeconds]
 */
export async function verifySessionValue(
  value,
  nowSeconds = Date.now() / 1000
) {
  if (!value) return false;
  const secret = getSecret();
  if (!secret) return false;
  const parts = value.split(".");
  const [payload, signature] = parts;
  if (parts.length !== 2 || !payload || !signature || !/^\d+$/.test(payload)) {
    return false;
  }
  if (!safeEqual(signature, await sign(payload, secret))) return false;
  return Number(payload) > nowSeconds;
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
