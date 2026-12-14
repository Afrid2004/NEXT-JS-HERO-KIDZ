import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

const privateRoutes = ["/cart", "/orders", "/checkout", "/dashboard"];
const authRoutes = ["/login", "/register"];

export async function proxy(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const reqPath = req.nextUrl.pathname;
  const isAuthorized = Boolean(token);

  const isPrivateRoute = privateRoutes.some((route) =>
    reqPath.startsWith(route),
  );

  const isAuthRoute = authRoutes.some((route) => reqPath.startsWith(route));

  // Redirect guests to login
  if (!isAuthorized && isPrivateRoute) {
    return NextResponse.redirect(
      new URL(`/login?callbackUrl=${reqPath}`, req.url),
    );
  }

  // Block suspended or deactivated users
  if (
    isAuthorized &&
    (token.isActive === false || token.isSuspended === true) &&
    isPrivateRoute
  ) {
    return NextResponse.redirect(
      new URL("/api/auth/signout?callbackUrl=/login", req.url),
    );
  }

  // Redirect logged-in users away from login/register
  if (isAuthorized && isAuthRoute) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Admin and Super Admin only
  if (reqPath.startsWith("/dashboard")) {
    if (!isAuthorized) {
      return NextResponse.redirect(
        new URL(`/login?callbackUrl=${reqPath}`, req.url),
      );
    }

    if (!["admin", "superadmin"].includes(token.role)) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login/:path*",
    "/register/:path*",
    "/cart/:path*",
    "/orders/:path*",
    "/checkout/:path*",
    "/dashboard/:path*",
  ],
};
