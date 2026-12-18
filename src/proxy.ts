import { NextResponse, type NextRequest } from "next/server";
import { randomBytes } from "node:crypto";
import { live } from "./lib/services/config";

export function proxy(request: NextRequest) {
  const nonce = randomBytes(18).toString("base64");
  const dev = process.env.NODE_ENV === "development";
  const turnstile = live ? " https://challenges.cloudflare.com" : "";
  const policy = [
    "default-src 'none'",
    "script-src 'self' 'nonce-" +
      nonce +
      "'" +
      turnstile +
      (dev ? " 'unsafe-eval'" : ""),
    "style-src 'self' " + (dev ? "'unsafe-inline'" : "'nonce-" + nonce + "'"),
    // next/image emits style attributes for responsive fill and object fit.
    "style-src-attr 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data:",
    "base-uri 'none'",
    "object-src 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "frame-src " + (turnstile.trim() || "'none'"),
    "connect-src 'self'" + turnstile + (dev ? " ws://localhost:3000" : ""),
  ].join("; ");
  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", policy);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set("Content-Security-Policy", policy);
  res.headers.set("Cache-Control", "private, no-store");
  if (!live) res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return res;
}
export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|images/|brand/).*)"],
};
