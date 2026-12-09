import {
  createSessionValue,
  extractToken,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/auth/session";
import { NextResponse } from "next/server";

const AUTH_LOGIN_URL =
  "https://us-central1-datascube-2b74e.cloudfunctions.net/auth_login";

/** @param {Request} request */
export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  try {
    const upstreamResponse = await fetch(AUTH_LOGIN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const raw = await upstreamResponse.text();
    let parsed = null;

    try {
      parsed = raw ? JSON.parse(raw) : null;
    } catch {
      parsed = null;
    }

    const responseBody = parsed ?? { message: raw || "No response body" };

    const response = NextResponse.json(responseBody, {
      status: upstreamResponse.status,
    });

    // Record the session in a signed httpOnly cookie for the /admin gate in
    // src/proxy.js and the admin API routes. The response body is unchanged.
    const token = upstreamResponse.ok ? extractToken(parsed) : null;
    const sessionValue = token ? await createSessionValue(token) : null;
    if (token && sessionValue) {
      response.cookies.set(
        SESSION_COOKIE,
        sessionValue,
        sessionCookieOptions(token)
      );
    }
    return response;
  } catch {
    return NextResponse.json(
      { message: "Unable to reach auth service" },
      { status: 502 }
    );
  }
}
