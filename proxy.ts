import { NextResponse, type NextRequest } from "next/server";
import { isWithheldDdwRequest } from "./lib/ddw-public-image-policy";

// Intercept only DDW media paths and the Next image optimizer, never an editorial release or auth route.
// This reduces delivery from this deployment; it cannot revoke files distributed by prior deployments or Git history.
export function proxy(request: NextRequest) {
  if (isWithheldDdwRequest(request.url)) {
    return new NextResponse("Not found", { status: 404, headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "X-Robots-Tag": "noindex",
      "Content-Type": "text/plain; charset=utf-8",
    } });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/field-kits/ddw-2026/:path*", "/work/ddw-2026/:path*", "/_next/image"],
};
