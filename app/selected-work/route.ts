import { readFile } from "node:fs/promises";
import path from "node:path";

// Standalone public editorial selection. Only reviewed first-party typography and
// links to already-published work; no private collection data, media or scripts.
export const dynamic = "force-static";

export async function GET() {
  const body = await readFile(path.join(process.cwd(), "data", "selected-works-public.html"), "utf8");
  return new Response(body, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; script-src 'sha256-XIJtSVKaYK6+fLdfIY7pBZDcvAYNBhDazArfeZ2owNc='; style-src 'sha256-G/D6ddDNmI2zx2w25n4bxaLG+o/138n0NEekgR4LAeE='; img-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
    },
  });
}
