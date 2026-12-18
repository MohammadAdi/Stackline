import { strict as assert } from "node:assert";
import { randomBytes, createHmac } from "node:crypto";
import { handle } from "../.security-tests/lib/services/submission.js";
import { loadConfig } from "../.security-tests/lib/services/config.js";

const key = () => randomBytes(32).toString("hex");
const c = {
  NODE_ENV: "production",
  VERCEL: "1",
  VERCEL_ENV: "production",
  SITE_URL: "https://example.org",
  PRIVACY_EMAIL: "privacy@example.org",
  REDIS_REST_ORIGIN: "https://redis.invalid",
  PRIVATE_API_ORIGIN: "https://receiver.invalid",
  REDIS_REST_TOKEN: key(),
  LIMIT_KEY: key(),
  TURNSTILE_SECRET: key(),
  SIGNING_KEY: key(),
  TURNSTILE_SITE_KEY: key(),
  LIMIT_SECONDS: 900,
  BUSINESS_LIMIT: 5,
  TALENT_LIMIT: 5,
  NETWORK_LIMIT: 50,
};
assert.equal(loadConfig({}), null);
assert.equal(loadConfig({ ...c, SUBMISSION_MODE: "preview" }), null);
assert.throws(() => loadConfig({ SUBMISSION_MODE: "live" }));
assert.throws(() =>
  loadConfig({
    ...c,
    SUBMISSION_MODE: "live",
    BUSINESS_LIMIT: "5",
    TALENT_LIMIT: "5",
    LIMIT_SECONDS: "900",
    NETWORK_LIMIT: "50",
  }),
);
const shared = {
  name: "Fictional Candidate",
  phone: "+62000000000",
  email: "sample@example.org",
  position: "Engineer",
};
const talent = {
  ...shared,
  stack: "C#, SQL",
  years: "2",
  salary: "10000000",
  arrangement: "Remote",
  availability: "Immediately",
  linkedin: "https://linkedin.com/in/fictional",
  cv: "https://drive.google.com/file/d/fictional",
  consent: true,
  opportunities: false,
  marketing: false,
};
const business = {
  ...shared,
  company: "Fictional Company",
  count: "2",
  details: "",
  engagement: "Permanent",
};

const records = [],
  logs = [],
  store = new Map(),
  calls = [];
let failure = "",
  kind = "talent";
console.info = (line) => logs.push(JSON.parse(line));
globalThis.fetch = async (url, opts) => {
  calls.push(url);
  assert.equal(opts.redirect, "error");
  assert.ok(opts.signal);
  if (url === c.REDIS_REST_ORIGIN) {
    if (failure === "redis") throw Error(c.SIGNING_KEY);
    assert.ok(!opts.body.includes(shared.email));
    const cmd = JSON.parse(opts.body);
    if (cmd[0] === "EVAL") {
      assert.equal(cmd[4], 900);
      const n = (store.get(cmd[3]) ?? 0) + 1;
      store.set(cmd[3], n);
      return Response.json({ result: n });
    }
    assert.equal(cmd[0], "SET");
    assert.deepEqual(cmd.slice(3), ["NX", "EX", 900]);
    if (store.has(cmd[1])) return Response.json({ result: null });
    store.set(cmd[1], true);
    return Response.json({ result: "OK" });
  }
  if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
    assert.equal(JSON.parse(opts.body).secret, c.TURNSTILE_SECRET);
    return Response.json({
      success: failure !== "token",
      hostname: failure === "host" ? "wrong.invalid" : "example.org",
      action: failure === "action" ? "other" : kind,
    });
  }
  const path = "/v1/inquiries/" + kind;
  assert.equal(url, c.PRIVATE_API_ORIGIN + path);
  const id = opts.headers["Idempotency-Key"];
  const signed = [
    "POST",
    path,
    opts.headers["X-Timestamp"],
    id,
    opts.body,
  ].join("\n");
  assert.equal(
    opts.headers["X-Signature"],
    createHmac("sha256", c.SIGNING_KEY).update(signed).digest("hex"),
  );
  assert.ok(!opts.body.includes("token"));
  records.push(JSON.parse(opts.body));
  return new Response(null, { status: failure === "receiver" ? 500 : 204 });
};
function request(data, options = {}) {
  return new Request(c.SITE_URL + "/api/inquiries/" + kind, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: c.SITE_URL,
      host: "example.org",
      "x-stacklane-form": "1",
      "sec-fetch-site": "same-origin",
      "x-vercel-forwarded-for": "192.0.2.1",
      ...options.headers,
    },
    body:
      options.raw ??
      JSON.stringify({
        data,
        version: "1.0",
        website: "",
        token: "mock",
        ...options.extra,
      }),
  });
}
let checks = 0;
async function check(status, data = talent, options = {}) {
  const res = await handle(
    request(data, options),
    kind,
    options.preview ? null : c,
  );
  assert.equal(res.status, status, "case " + (checks + 1));
  assert.equal(await res.text(), "");
  assert.match(res.headers.get("Cache-Control"), /no-store/);
  if (status === 429) assert.equal(res.headers.get("retry-after"), "900");
  checks++;
}
await check(404, talent, { preview: true });
for (const patch of [
  { extra: 1 },
  { name: "" },
  { name: "<b>sample</b>" },
  { stack: "=SUM(1)" },
  { phone: "bad" },
  { years: 2 },
  { salary: "-1" },
  { salary: "10000000000" },
  { cv: "http://drive.google.com/private" },
  { cv: "https://user@drive.google.com/a" },
  { cv: "https://example.org/x" },
  { linkedin: "https://linkedin.com.example.org/in/test" },
  { email: "invalid" },
  { availability: "later" },
  { marketing: "yes" },
  { consent: false },
  { consent: undefined },
  { name: "a".repeat(101) },
])
  await check(400, { ...talent, ...patch });
for (const extra of [
  { website: "filled" },
  { version: "old" },
  { token: "" },
  { other: true },
])
  await check(400, talent, { extra });
await check(400, talent, { raw: "{" });
await check(413, talent, { raw: "x".repeat(16385) });
await check(413, talent, { headers: { "content-length": "16385" } });
await check(415, talent, { headers: { "content-type": "text/plain" } });
for (const headers of [
  { origin: "https://example.net" },
  { cookie: "test=1" },
  { "sec-fetch-site": "cross-site" },
  { "x-stacklane-form": "" },
])
  await check(403, talent, { headers });
await check(503, talent, {
  headers: { "x-vercel-forwarded-for": "", "x-forwarded-for": "192.0.2.1" },
});
assert.equal(calls.length, 0);
for (failure of ["host", "token", "action"]) await check(403);
failure = "redis";
await check(503);
failure = "";
assert.equal(records.length, 0);
for (kind of ["business", "talent"]) {
  const data = kind === "talent" ? talent : business;
  await check(204, data);
  await check(409, data);
  for (let i = 0; i < 3; i++)
    await check(204, { ...data, position: "Example " + i });
  await check(429, { ...data, position: "Sixth" });
}
const consent = records.at(-1).consent;
assert.equal(consent.version, "1.0");
assert.equal(consent.recruitment, true);
assert.equal(consent.employerDisclosure, false);
assert.equal(consent.opportunities, false);
assert.equal(consent.marketing, false);
assert.ok(Number.isFinite(Date.parse(consent.recordedAt)));
const next = { ...talent, email: "another@example.org", marketing: true };
const concurrent = await Promise.all([
  handle(request(next), kind, c),
  handle(request(next), kind, c),
]);
assert.deepEqual(concurrent.map((r) => r.status).sort(), [204, 409]);
assert.equal(records.at(-1).consent.marketing, true);
failure = "receiver";
await check(502, { ...next, position: "New role" });
await check(409, { ...next, position: "New role" });
for (const log of logs)
  assert.deepEqual(Object.keys(log), [
    "requestId",
    "timestamp",
    "endpoint",
    "status",
    "durationMs",
    "event",
  ]);
for (const secret of [
  ...Object.values(shared),
  talent.cv,
  c.SIGNING_KEY,
  c.TURNSTILE_SECRET,
  c.REDIS_REST_TOKEN,
])
  assert.ok(!JSON.stringify(logs).includes(secret));
console.log(
  checks,
  "request assertions plus parallel deduplication, signed delivery, consent, log minimization and fail-closed startup passed using mocked providers.",
);
