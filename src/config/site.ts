const deploymentHost =
  (process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  process.env.VERCEL_URL;
const origin =
  process.env.SITE_URL ||
  (deploymentHost ? "https://" + deploymentHost : undefined);
if (origin && !/^https:\/\/[a-z0-9.-]+$/i.test(origin))
  throw Error("Invalid public origin");
const linkedin = process.env.NEXT_PUBLIC_LINKEDIN_URL || "";
if (
  linkedin &&
  !/^https:\/\/(www\.)?linkedin\.com\/(in|company)\/[\w%-]+\/?$/i.test(linkedin)
)
  throw Error("Invalid public LinkedIn URL");
export const site = {
  name: "Stacklane",
  title: "Technology Talent Partner",
  description:
    "Technology talent sourcing and practical technical conversations, led by a software engineer.",
  founder: "Mohammad Adi Fadilah",
  role: "Founder & Senior Software Engineer",
  responseNote:
    process.env.NEXT_PUBLIC_RESPONSE_NOTE ||
    "Confidential conversations welcome.",
  portrait: "/images/founder.webp",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  linkedin,
  url: origin,
};
export type Audience = "business" | "talent";
