import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /admin/dashboard and all sub-routes
  if (pathname.startsWith("/admin/dashboard")) {
    const session = request.cookies.get("admin_session")?.value;

    if (!session) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect /admin to dashboard or login
  if (pathname === "/admin") {
    const session = request.cookies.get("admin_session")?.value;
    const targetUrl = new URL(session ? "/admin/dashboard" : "/admin/login", request.url);
    return NextResponse.redirect(targetUrl);
  }

  // Redirect to dashboard if logged-in user hits login page
  if (pathname === "/admin/login") {
    const session = request.cookies.get("admin_session")?.value;
    if (session) {
      const dashboardUrl = new URL("/admin/dashboard", request.url);
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
