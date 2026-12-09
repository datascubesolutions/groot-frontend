import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionValue } from "@/lib/auth/session";

/**
 * Turn away requests for the admin area that lack a valid signed session, on
 * the server, before any admin page or its JavaScript is sent. Signed-in
 * admins pass straight through; the client-side useAdminAuth guard remains as
 * a second layer.
 *
 * @param {import("next/server").NextRequest} request
 */
export async function proxy(request) {
  const value = request.cookies.get(SESSION_COOKIE)?.value;
  if (await verifySessionValue(value)) return NextResponse.next();

  const loginUrl = new URL("/auth/login", request.url);
  const response = NextResponse.redirect(loginUrl);
  if (value) response.cookies.delete(SESSION_COOKIE);
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
