import { NextResponse } from "next/server";
import { isSessionValid, SESSION_COOKIE } from "@/lib/auth/session";

/**
 * Turn away unauthenticated requests for the admin area on the server, before
 * any admin page or its JavaScript is sent. Signed-in admins pass straight
 * through; the client-side useAdminAuth guard remains as a second layer.
 *
 * @param {import("next/server").NextRequest} request
 */
export function proxy(request) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (isSessionValid(token)) return NextResponse.next();

  const loginUrl = new URL("/auth/login", request.url);
  const response = NextResponse.redirect(loginUrl);
  if (token) response.cookies.delete(SESSION_COOKIE);
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
