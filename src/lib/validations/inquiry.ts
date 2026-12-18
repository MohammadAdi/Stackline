import { z } from "zod";

export const MAX_BYTES = 16 * 1024;
export const consentVersion = "1.0";
export const choices = {
  engagement: [
    "Permanent",
    "Fixed-term contract",
    "Freelance",
    "Open to discussion",
  ],
  arrangement: ["On-site", "Hybrid", "Remote", "Flexible"],
  availability: [
    "Immediately",
    "Within two weeks",
    "Within one month",
    "Within two months",
    "More than two months",
    "Open to discussion",
  ],
} as const;
const plain = (max: number, min = 1) =>
  z
    .string()
    .normalize("NFKC")
    .trim()
    .min(min, "This field is required.")
    .max(max)
    .refine(
      (v) =>
        !/[<>\p{Cc}\p{Cf}]/u.test(v.replace(/\r?\n/g, "")) &&
        !/^\s*[=+@-]/mu.test(v),
      "Use plain text without markup or formula prefixes.",
    );
const line = (max: number) =>
  plain(max).refine((v) => !v.includes("\n"), "Use one line.");
const phone = z
  .string()
  .trim()
  .max(28)
  .regex(/^\+?[\d][\d ().-]*$/, "Enter a valid phone number.")
  .transform((s) => s.replace(/[ ().-]/g, ""))
  .pipe(z.string().regex(/^\+?\d{7,15}$/, "Use 7 to 15 digits."));
const url = (hosts: string[], profile = false) =>
  z
    .string()
    .trim()
    .max(1024)
    .refine(
      (s) => {
        if (!/^https:\/\/[^\s\\<>]+$/i.test(s)) return false;
        try {
          const u = new URL(s);
          return (
            !u.username &&
            !u.password &&
            !u.port &&
            hosts.includes(u.hostname) &&
            (profile
              ? /^\/in\/[^/]+\/?$/.test(u.pathname)
              : u.pathname.length > 1)
          );
        } catch {
          return false;
        }
      },
      profile
        ? "Enter an HTTPS LinkedIn profile URL."
        : "Use an HTTPS Google Drive, Google Docs, OneDrive or Dropbox link.",
    );
const common = {
  name: line(100),
  position: line(120),
  phone,
  email: z
    .string()
    .trim()
    .max(254)
    .email("Enter a valid email address.")
    .refine((v) => !/^[=+@-]/.test(v), "Enter a valid email address.")
    .toLowerCase(),
};
export const schemas = {
  business: z.strictObject({
    ...common,
    company: line(160),
    count: z.string().regex(/^[1-9]\d{0,3}$/, "Enter a number from 1 to 9999."),
    engagement: z.enum(choices.engagement),
    details: plain(2400, 0),
  }),
  talent: z.strictObject({
    ...common,
    years: z
      .string()
      .regex(
        /^(?:(?:\d|[1-7]\d)(?:\.\d)?|80(?:\.0)?)$/,
        "Use 0 to 80 years, such as 1.5.",
      ),
    stack: line(240),
    arrangement: z.enum(choices.arrangement),
    availability: z.enum(choices.availability),
    salary: z
      .string()
      .trim()
      .regex(
        /^(?:[1-9]\d{0,9})?$/,
        "Enter a monthly amount from 1 to 9,999,999,999 IDR, without separators.",
      ),
    linkedin: url(
      ["linkedin.com", "www.linkedin.com", "id.linkedin.com"],
      true,
    ),
    cv: z.union([
      z.literal(""),
      url([
        "drive.google.com",
        "docs.google.com",
        "onedrive.live.com",
        "www.dropbox.com",
        "dropbox.com",
      ]),
    ]),
    consent: z.boolean().refine((v) => v, "Consent is required to register."),
    opportunities: z.boolean(),
    marketing: z.boolean(),
  }),
};
export type Inquiry = z.infer<(typeof schemas)[keyof typeof schemas]>;
