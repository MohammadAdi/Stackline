// Scope these checks to deployment builds. Runtime approval remains server-side.
const env = process.env;
const mode = env.SUBMISSION_MODE || "preview";
const previewMode = mode === "preview" || mode === "production";
const privateKeys = [
  "PRIVATE_API_ORIGIN",
  "REDIS_REST_ORIGIN",
  "REDIS_REST_TOKEN",
  "SIGNING_KEY",
  "LIMIT_KEY",
  "TURNSTILE_SECRET",
];

if (privateKeys.some((key) => env["NEXT_PUBLIC_" + key])) {
  throw new Error("Remove private integration settings from public variables.");
}

if (!previewMode && mode !== "live") {
  throw new Error("SUBMISSION_MODE must be preview, production, or live.");
}

if (previewMode && privateKeys.some((key) => env[key])) {
  throw new Error("Remove live integration settings from this preview build.");
}

if (mode === "live" && env.VERCEL_ENV !== "production") {
  throw new Error("Live submission is only allowed in Vercel Production.");
}
