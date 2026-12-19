import "server-only";
import { createHash } from "node:crypto";
import { z } from "zod";

// Add exact origin tuple fingerprints only after provider, storage, edge and privacy review.
// Never put a URL with a token or private path in this list.
const approved: readonly string[] = [];
const secret = z
  .string()
  .min(32)
  .max(512)
  .regex(/^[!-~]+$/);
const bound = (fallback: string, max: number) =>
  z
    .string()
    .regex(/^[1-9]\d{0,5}$/)
    .default(fallback)
    .transform(Number)
    .pipe(z.number().max(max));
const settings = z.object({
  NODE_ENV: z.literal("production"),
  VERCEL: z.literal("1"),
  VERCEL_ENV: z.literal("production"),
  SITE_URL: z.string(),
  PRIVATE_API_ORIGIN: z.string(),
  REDIS_REST_ORIGIN: z.string(),
  PRIVACY_EMAIL: z.email(),
  REDIS_REST_TOKEN: secret,
  SIGNING_KEY: secret,
  LIMIT_KEY: secret,
  TURNSTILE_SECRET: z.string().min(20).max(256),
  TURNSTILE_SITE_KEY: z.string().regex(/^[\w-]{10,128}$/),
  BUSINESS_LIMIT: bound("5", 100),
  TALENT_LIMIT: bound("5", 100),
  LIMIT_SECONDS: bound("900", 86400),
  NETWORK_LIMIT: bound("50", 1000),
});
export type Live = z.output<typeof settings>;
export function loadConfig(env: NodeJS.ProcessEnv): Live | null {
  if (
    !env.SUBMISSION_MODE ||
    env.SUBMISSION_MODE === "preview" ||
    env.SUBMISSION_MODE === "production"
  )
    return null;
  const parsed = settings.safeParse(env);
  const fail = () => {
    throw Error("Live submission settings missing or not approved.");
  };
  if (env.SUBMISSION_MODE !== "live" || !parsed.success) return fail();
  const c = parsed.data;
  const fingerprint = createHash("sha256")
    .update(
      JSON.stringify([c.SITE_URL, c.PRIVATE_API_ORIGIN, c.REDIS_REST_ORIGIN]),
    )
    .digest("hex");
  if (!approved.includes(fingerprint)) return fail();
  for (const s of [c.SITE_URL, c.PRIVATE_API_ORIGIN, c.REDIS_REST_ORIGIN]) {
    if (!/^https:\/\/[a-z0-9.-]+$/.test(s) || new URL(s).origin !== s)
      return fail();
  }
  if (
    !c.REDIS_REST_ORIGIN.endsWith(".upstash.io") ||
    new Set([
      c.REDIS_REST_TOKEN,
      c.SIGNING_KEY,
      c.LIMIT_KEY,
      c.TURNSTILE_SECRET,
    ]).size !== 4
  )
    return fail();
  return c;
}
export const live = loadConfig(process.env);
