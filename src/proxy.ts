import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/betterAuth/auth";

// This function can be marked `async` if using `await` inside
export const proxy = async (request: NextRequest) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return;
  }

  // THIS IS NOT SECURE!
  // This is the recommended approach to optimistically redirect users
  // We recommend handling auth checks in each page/route
  if (!session) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  // Role-based redirects
  if (
    request.nextUrl.pathname.startsWith("/admin") &&
    session.user.role !== "ADMIN"
  ) {
    return NextResponse.redirect(new URL("/user", request.url));
  }

  if (
    request.nextUrl.pathname.startsWith("/user") &&
    session.user.role !== "USER"
  ) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/admin/:path*", "/user/:path*"],
};
