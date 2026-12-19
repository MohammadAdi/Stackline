// Scope these checks to deployment builds. Runtime approval remains server-side.
const env = process.env;
const mode = env.SUBMISSION_MODE || "preview";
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

if (mode !== "preview" && mode !== "live") {
  throw new Error("SUBMISSION_MODE must be either preview or live.");
}

if (mode === "preview" && privateKeys.some((key) => env[key])) {
  throw new Error("Remove live integration settings from this preview build.");
}

if (mode === "live" && env.VERCEL_ENV !== "production") {
  throw new Error("Live submission is only allowed in Vercel Production.");
}
