/**
 * @jest-environment node
 */
import {
  extractToken,
  isSessionValid,
  readJwtExpiry,
  sessionCookieOptions,
} from "../session";
import { proxy } from "../../../proxy";
import { NextRequest } from "next/server";

/** @param {object} payload */
const jwt = (payload) =>
  [
    Buffer.from('{"alg":"none"}').toString("base64url"),
    Buffer.from(JSON.stringify(payload)).toString("base64url"),
    "sig",
  ].join(".");

describe("admin session", () => {
  const now = 1_700_000_000;

  it("reads the expiry of a JWT", () => {
    expect(readJwtExpiry(jwt({ exp: now + 60 }))).toBe(now + 60);
    expect(readJwtExpiry("opaque-token")).toBeNull();
    expect(readJwtExpiry("a.!!!.c")).toBeNull();
  });

  it("accepts live and opaque tokens, rejects missing or expired ones", () => {
    expect(isSessionValid(jwt({ exp: now + 60 }), now)).toBe(true);
    expect(isSessionValid("opaque-token", now)).toBe(true);
    expect(isSessionValid(jwt({ exp: now - 1 }), now)).toBe(false);
    expect(isSessionValid(undefined, now)).toBe(false);
  });

  it("finds the token in every response shape the auth service uses", () => {
    expect(extractToken({ idToken: "a" })).toBe("a");
    expect(extractToken({ result: { token: "b" } })).toBe("b");
    expect(extractToken({ data: { idToken: "c" } })).toBe("c");
    expect(extractToken({})).toBeNull();
  });

  it("makes the cookie httpOnly, strict and live only as long as the token", () => {
    const opts = sessionCookieOptions(jwt({ exp: now + 3600 }), now);
    expect(opts).toMatchObject({
      httpOnly: true,
      sameSite: "strict",
      path: "/",
      maxAge: 3600,
    });
    expect(sessionCookieOptions("opaque", now).maxAge).toBe(12 * 60 * 60);
  });
});

describe("proxy /admin gate", () => {
  /** @param {string} [cookie] */
  const request = (cookie) =>
    new NextRequest("http://localhost/admin/dashboard", {
      headers: cookie ? { cookie } : {},
    });

  it("redirects visitors without a session to the login page", () => {
    const res = proxy(request());
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost/auth/login");
  });

  it("lets a signed-in admin through", () => {
    const token = jwt({ exp: Date.now() / 1000 + 600 });
    const res = proxy(request(`groot_admin_session=${token}`));
    expect(res.headers.get("location")).toBeNull();
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("clears an expired session and redirects", () => {
    const token = jwt({ exp: Date.now() / 1000 - 10 });
    const res = proxy(request(`groot_admin_session=${token}`));
    expect(res.status).toBe(307);
    expect(res.headers.get("set-cookie")).toMatch(/groot_admin_session=;/);
  });
});
