import "server-only";
import { createHmac, randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { z } from "zod";
import { MAX_BYTES, schemas, consentVersion } from "../validations/inquiry";
import type { Live } from "./config";
import type { Audience } from "../../config/site";

class Reject extends Error {
  constructor(
    readonly status: number,
    readonly event: string,
  ) {
    super(event);
  }
}
const envelope = z.strictObject({
  data: z.unknown(),
  website: z.literal(""),
  token: z.string().min(1).max(2048),
  version: z.literal(consentVersion),
});

async function read(request: Request) {
  const length = request.headers.get("content-length");
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > MAX_BYTES))
    throw new Reject(413, "size");
  const reader = request.body?.getReader();
  if (!reader) throw new Reject(400, "body");
  let expired = false;
  const timer = setTimeout(() => {
    expired = true;
    void reader.cancel().catch(() => {});
  }, 5000);
  const buf = new Uint8Array(MAX_BYTES);
  let used = 0;

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (expired) throw new Reject(408, "timeout");
      if (done) break;
      if (value.length + used > MAX_BYTES) {
        void reader.cancel().catch(() => {});
        throw new Reject(413, "size");
      }
      buf.set(value, used);
      used += value.length;
    }
    return JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(buf.subarray(0, used)),
    ) as unknown;
  } catch (e) {
    if (e instanceof Reject) throw e;
    throw new Reject(400, "body");
  } finally {
    clearTimeout(timer);
    reader.releaseLock();
  }
}

function mac(key: string, text: string) {
  return createHmac("sha256", key).update(text).digest("hex");
}
async function post(
  url: string,
  body: string,
  headers: Record<string, string>,
  ms = 2500,
) {
  return fetch(url, {
    method: "POST",
    body,
    headers,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(ms),
  });
}
async function redis(c: Live, command: (string | number)[]) {
  const response = await post(
    c.REDIS_REST_ORIGIN,
    JSON.stringify(command),
    {
      Authorization: "Bearer " + c.REDIS_REST_TOKEN,
      "Content-Type": "application/json",
    },
    1500,
  );
  if (!response.ok) throw Error();
  const reply = await response.json();
  if (!reply || reply.error || !("result" in reply)) throw Error();
  return reply.result as unknown;
}

// An atomic fixed window starts on the first request; no orphan counters.
const counter = `local n=redis.call('INCR',KEYS[1])
if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end
return n`;
async function consume(c: Live, key: string, limit: number) {
  const n = await redis(c, ["EVAL", counter, 1, key, c.LIMIT_SECONDS]);
  if (typeof n !== "number" || !Number.isSafeInteger(n) || n < 1) throw Error();
  if (n > limit) throw new Reject(429, "rate");
}

async function verify(c: Live, kind: Audience, token: string) {
  const response = await post(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    JSON.stringify({ secret: c.TURNSTILE_SECRET, response: token }),
    { "Content-Type": "application/json" },
  );
  if (!response.ok) throw Error();
  const r = await response.json();
  if (
    r?.success !== true ||
    r.action !== kind ||
    r.hostname !== new URL(c.SITE_URL).hostname
  )
    throw new Reject(403, "challenge");
}

async function processRequest(request: Request, kind: Audience, c: Live) {
  const h = request.headers;
  if (
    h.get("origin") !== c.SITE_URL ||
    h.get("host") !== new URL(c.SITE_URL).host ||
    h.get("sec-fetch-site") !== "same-origin" ||
    h.get("x-stacklane-form") !== "1" ||
    h.has("cookie") ||
    h.has("authorization")
  )
    throw new Reject(403, "origin");
  if (
    !/^application\/json(?:;\s*charset=utf-8)?$/i.test(
      h.get("content-type") || "",
    ) ||
    h.has("content-encoding")
  )
    throw new Reject(415, "type");
  if (new URL(request.url).search) throw new Reject(400, "query");
  const input = envelope.safeParse(await read(request));
  if (!input.success) throw new Reject(400, "envelope");
  const result = schemas[kind].safeParse(input.data.data);
  if (!result.success) throw new Reject(400, "validation");
  const data = result.data;
  // Only approved Vercel ingress with this header overwritten at the edge.
  const address = h.get("x-vercel-forwarded-for") || "";
  if (!isIP(address)) throw new Reject(503, "ingress");
  const prefix = "stacklane:" + kind + ":";
  const digest = (scope: string, value: string) =>
    mac(c.LIMIT_KEY, prefix + scope + ":" + value);
  await consume(c, prefix + "net:" + digest("net", address), c.NETWORK_LIMIT);
  await verify(c, kind, input.data.token);
  await consume(
    c,
    prefix + "email:" + digest("email", data.email),
    kind === "talent" ? c.TALENT_LIMIT : c.BUSINESS_LIMIT,
  );
  // Only reserve after verified challenge. On ambiguous failure retain the TTL.
  const hash = digest("record", JSON.stringify(data));
  const reserved = await redis(c, [
    "SET",
    prefix + "duplicate:" + hash,
    "1",
    "NX",
    "EX",
    c.LIMIT_SECONDS,
  ]);
  if (reserved === null) throw new Reject(409, "duplicate");
  if (reserved !== "OK") throw Error();
  const now = new Date().toISOString();
  const id = randomUUID();
  const path = "/v1/inquiries/" + kind;
  const consent =
    "consent" in data
      ? {
          version: consentVersion,
          recordedAt: now,
          recruitment: data.consent,
          opportunities: data.opportunities,
          marketing: data.marketing,
          employerDisclosure: false,
        }
      : undefined;
  const body = JSON.stringify({ data, consent, receivedAt: now });
  const signature = mac(
    c.SIGNING_KEY,
    ["POST", path, now, id, body].join("\n"),
  );
  const response = await post(
    c.PRIVATE_API_ORIGIN + path,
    body,
    {
      "Content-Type": "application/json",
      "Idempotency-Key": id,
      "X-Timestamp": now,
      "X-Signature": signature,
    },
    4000,
  );
  if (response.status !== 204) throw new Reject(502, "receiver");
}

export async function handle(request: Request, kind: string, c: Live | null) {
  const start = Date.now();
  const requestId = randomUUID();
  const endpoint = kind === "business" || kind === "talent" ? kind : "unknown";
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Request-ID": requestId,
    Allow: "POST",
  });
  let status = 204,
    event = "accepted";
  try {
    if (request.method !== "POST") throw new Reject(405, "method");
    if (!c || endpoint === "unknown") throw new Reject(404, "disabled");
    await processRequest(request, endpoint, c);
  } catch (e) {
    status = e instanceof Reject ? e.status : 503;
    event = e instanceof Reject ? e.event : "dependency";
    if (status === 429 && c)
      headers.set("Retry-After", String(c.LIMIT_SECONDS));
  }
  if (c)
    console.info(
      JSON.stringify({
        requestId,
        timestamp: new Date().toISOString(),
        endpoint,
        status,
        durationMs: Date.now() - start,
        event,
      }),
    );
  return new Response(null, { status, headers });
}
