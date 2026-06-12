// apps/web/proxy.ts
// Request proxy layer for the web app.
// Linked to: app router requests in apps/web/app/*.
// Keep this file minimal because proxy runs before routes render.

import { NextResponse } from "next/server";

export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};