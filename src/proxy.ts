import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/betterAuth/auth";
import { headers } from "next/headers";

// This function can be marked `async` if using `await` inside
export const proxy = async (request: NextRequest) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  // THIS IS NOT SECURE!
  // This is the recommended approach to optimistically redirect users
  // We recommend handling auth checks in each page/route
  if (!session) {
    return NextResponse.redirect(new URL("/user/login", request.url));
  }
  return NextResponse.next();
};

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ["/admin/:path*", "/user/profile/:path*"],
};
