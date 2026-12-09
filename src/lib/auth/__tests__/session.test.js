/**
 * @jest-environment node
 */
import {
  createSessionValue,
  extractToken,
  readJwtExpiry,
  sessionCookieOptions,
  verifySessionValue,
} from "../session";
import { proxy } from "../../../proxy";
import { GET as analyticsOverview } from "../../../app/api/admin/analytics/overview/route";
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

  it("accepts its own signed value until the token expires", async () => {
    const value = await createSessionValue(jwt({ exp: now + 60 }), now);
    expect(value).toMatch(/^\d+\.[\w-]+$/);
    expect(await verifySessionValue(value, now)).toBe(true);
    expect(await verifySessionValue(value, now + 61)).toBe(false);
  });

  it("gives opaque tokens the default 12-hour lifetime", async () => {
    const value = await createSessionValue("opaque-token", now);
    expect(await verifySessionValue(value, now + 11 * 3600)).toBe(true);
    expect(await verifySessionValue(value, now + 13 * 3600)).toBe(false);
  });

  it("rejects missing, hand-made and tampered values", async () => {
    const value = /** @type {string} */ (
      await createSessionValue(jwt({ exp: now + 60 }), now)
    );
    const [, signature] = value.split(".");
    expect(await verifySessionValue(undefined, now)).toBe(false);
    expect(await verifySessionValue("x", now)).toBe(false);
    expect(await verifySessionValue(jwt({ exp: now + 60 }), now)).toBe(false);
    expect(await verifySessionValue(`${now + 99999}.${signature}`, now)).toBe(
      false
    );
    expect(await verifySessionValue(`${value}x`, now)).toBe(false);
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

  it("redirects visitors without a session to the login page", async () => {
    const res = await proxy(request());
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost/auth/login");
  });

  it("lets a signed-in admin through", async () => {
    const value = await createSessionValue(
      jwt({ exp: Date.now() / 1000 + 600 })
    );
    const res = await proxy(request(`groot_admin_session=${value}`));
    expect(res.headers.get("location")).toBeNull();
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("turns away a hand-made cookie and clears it", async () => {
    const res = await proxy(request("groot_admin_session=anything"));
    expect(res.status).toBe(307);
    expect(res.headers.get("set-cookie")).toMatch(/groot_admin_session=;/);
  });

  it("clears an expired session and redirects", async () => {
    const value = await createSessionValue(
      jwt({ exp: Date.now() / 1000 - 10 })
    );
    const res = await proxy(request(`groot_admin_session=${value}`));
    expect(res.status).toBe(307);
    expect(res.headers.get("set-cookie")).toMatch(/groot_admin_session=;/);
  });
});

describe("admin analytics API", () => {
  it("refuses requests without a signed session", async () => {
    const req = new NextRequest(
      "http://localhost/api/admin/analytics/overview",
      { headers: { cookie: "groot_admin_session=anything" } }
    );
    const res = await analyticsOverview(req);
    expect(res.status).toBe(401);
  });
});
