import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "./lib/auth/middleware";
import {
  showcaseMode,
  SHOWCASE_UNAVAILABLE_MESSAGE,
} from "./lib/showcase-mode";

// Generated metadata routes that have no file extension.
const METADATA_ROUTES = ["/opengraph-image", "/twitter-image"];

/**
 * Without an agent backend, serve the showcase at `/`, answer API calls with
 * 503 and send every other page to `/` instead of an empty chat shell.
 */
function showcaseResponse(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Clone nextUrl rather than building from request.url: a different origin
  // (localhost vs 127.0.0.1) would turn the rewrite into an external proxy.
  const withPath = (path: string) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = "";
    return url;
  };

  if (pathname === "/") {
    return NextResponse.rewrite(withPath("/showcase"));
  }
  if (
    pathname === "/showcase" ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/__nextjs") ||
    METADATA_ROUTES.some((route) => pathname.startsWith(route)) ||
    /\.[a-z0-9]+$/i.test(pathname)
  ) {
    return NextResponse.next();
  }
  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      {
        error: "agent_backend_unavailable",
        message: SHOWCASE_UNAVAILABLE_MESSAGE,
      },
      { status: 503 },
    );
  }
  return NextResponse.redirect(withPath("/"));
}

export async function middleware(request: NextRequest) {
  if (showcaseMode) {
    return showcaseResponse(request);
  }
  return await updateSession(request);
}

export const config = {
  // Skip middleware for static assets and endpoints that handle auth
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - api/auth (auth API routes)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm|ogg)$).*)",

    /*
     * Match all API routes except for auth-related ones
     * This allows the middleware to run on API routes and check authentication
     */
    "/api/((?!auth).*)",
  ],
};
