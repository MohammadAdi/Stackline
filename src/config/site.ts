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
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
if (email && !/^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(email))
  throw Error("Invalid public contact email");
if (
  linkedin &&
  !/^https:\/\/(www\.)?linkedin\.com\/(in|company)\/[\w%-]+\/?$/i.test(linkedin)
)
  throw Error("Invalid public LinkedIn URL");
export const site = {
  name: "Stacklane",
  title: "Boutique Tech Talent Partner",
  description:
    "Stacklane helps companies find tech professionals through personal sourcing, initial screening and introductions led by an experienced software engineer.",
  founder: "Mohammad Adi Fadilah",
  role: "Founder & Independent Tech Talent Partner",
  portrait: "/images/founder.webp",
  email,
  linkedin,
  url: origin,
};
export type Audience = "business" | "talent";
