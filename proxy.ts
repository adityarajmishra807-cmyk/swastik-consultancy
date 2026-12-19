import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";

/**
 * Return a real HTTP 404 for unknown service slugs. With Cache Components a
 * notFound() inside the page streams after a 200 status has been sent.
 */
const slugs = new Set(services.map((s) => s.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.replace(/^\/services\//, "").replace(/\/$/, "");
  if (slug && !slugs.has(slug as (typeof services)[number]["slug"])) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/services/:slug+",
};
