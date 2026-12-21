import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const base = process.env.TEST_URL || "http://127.0.0.1:3000";
assert.match(base, /^http:\/\/(127\.0\.0\.1|localhost):\d+$/);
let previous = "";
for (const path of ["/", "/", "/privacy"]) {
  const r = await fetch(base + path);
  assert.equal(r.status, 200);
  const html = await r.text();
  const h = r.headers;
  assert.equal(h.get("x-content-type-options"), "nosniff");
  assert.equal(h.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.match(
    h.get("permissions-policy"),
    /camera=\(\), microphone=\(\), geolocation=\(\), payment=\(\)/,
  );
  assert.match(h.get("strict-transport-security"), /max-age=31536000/);
  assert.match(h.get("x-robots-tag"), /noindex/);
  assert.match(h.get("cache-control"), /no-store/);
  assert.match(html, /name="robots" content="noindex/);
  const csp = h.get("content-security-policy");
  assert.match(csp, /frame-ancestors 'none'/);
  assert.doesNotMatch(csp, /unsafe-eval|script-src[^;]*unsafe-inline|\*/);
  const nonce = csp.match(/'nonce-([^']+)'/)[1];
  assert.notEqual(nonce, previous);
  previous = nonce;
  assert.ok(html.includes('nonce="' + nonce + '"'));
  assert.doesNotMatch(
    html,
    /PRIVATE_API_ORIGIN|LIMIT_KEY|SIGNING_KEY|REDIS_REST_TOKEN|TURNSTILE_SECRET|siteverify/,
  );
}
for (const path of ["business", "talent", "unknown"]) {
  for (const method of [
    "GET",
    "POST",
    "PUT",
    "OPTIONS",
    "DELETE",
    "HEAD",
    "PATCH",
  ]) {
    const r = await fetch(base + "/api/inquiries/" + path, { method });
    assert.equal(r.status, method === "POST" ? 404 : 405);
    assert.equal(await r.text(), "");
    assert.equal(r.headers.has("access-control-allow-origin"), false);
    assert.match(r.headers.get("cache-control"), /no-store/);
  }
}
assert.equal((await fetch(base + "/api/candidates")).status, 404);
let chunks = 0;
for (const file of readdirSync(".next/static", { recursive: true }).filter(
  (f) => f.endsWith(".js"),
)) {
  chunks++;
  assert.doesNotMatch(
    readFileSync(".next/static/" + file, "utf8"),
    /PRIVATE_API_ORIGIN|REDIS_REST_TOKEN|TURNSTILE_SECRET|LIMIT_KEY|SIGNING_KEY|\/turnstile\/v0\/siteverify/,
  );
}
assert.ok(chunks > 0);
console.log(
  "Local production preview passed: headers, fresh nonce, robots, API isolation, 405, no-store, no CORS grants, no listing,",
  chunks,
  "client chunks scanned.",
);
