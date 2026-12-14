import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { collections, dbConnect } from "@/lib/dbConnect";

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
      new URL(`/login?callbackUrl=${encodeURIComponent(reqPath)}`, req.url),
    );
  }

  // Check current user status from database
  if (isAuthorized && isPrivateRoute) {
    try {
      if (!token.id || !ObjectId.isValid(token.id)) {
        return NextResponse.redirect(
          new URL("/api/auth/signout?callbackUrl=/login", req.url),
        );
      }

      const userCollection = await dbConnect(collections.USERS);

      const currentUser = await userCollection.findOne(
        {
          _id: new ObjectId(token.id),
        },
        {
          projection: {
            password: 0,
          },
        },
      );

      // Block suspended, deactivated or deleted users
      if (
        !currentUser ||
        currentUser.isActive === false ||
        currentUser.isSuspended === true
      ) {
        return NextResponse.redirect(
          new URL("/api/auth/signout?callbackUrl=/login", req.url),
        );
      }

      // Admin and Super Admin only
      if (
        reqPath.startsWith("/dashboard") &&
        !["admin", "superadmin"].includes(currentUser.role)
      ) {
        return NextResponse.redirect(new URL("/", req.url));
      }
    } catch (error) {
      console.error("Proxy User Check Error:", error);

      // Do not allow access if database check fails
      return new NextResponse("Unable to verify account. Please try again.", {
        status: 503,
      });
    }
  }

  // Redirect logged-in users away from login/register
  if (isAuthorized && isAuthRoute) {
    return NextResponse.redirect(new URL("/", req.url));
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
