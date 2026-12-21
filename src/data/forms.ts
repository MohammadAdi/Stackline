import { choices } from "@/lib/validations/inquiry";
import type { Audience } from "@/config/site";
type Field = {
  key: string;
  label: string;
  type?: string;
  options?: readonly string[];
  optional?: boolean;
  wide?: boolean;
  placeholder?: string;
  hint?: string;
};
const name = { key: "name", label: "Full Name" };
const phone = { key: "phone", label: "WhatsApp Number", type: "tel" };
export const fields: Record<Audience, Field[]> = {
  business: [
    name,
    { key: "company", label: "Company Name" },
    { key: "email", label: "Work Email", type: "email" },
    phone,
    { key: "position", label: "Position to fill", wide: true },
    { key: "count", label: "Number of hires", type: "number" },
    {
      key: "engagement",
      label: "Engagement Type",
      options: choices.engagement,
    },
    {
      key: "details",
      label: "Additional details",
      type: "textarea",
      optional: true,
      wide: true,
    },
  ],
  talent: [
    name,
    { key: "email", label: "Email", type: "email" },
    phone,
    { key: "position", label: "Current Position" },
    { key: "years", label: "Years of Experience", type: "number" },
    {
      key: "stack",
      label: "Key skills and tools",
      hint: "Process mapping, Figma, SQL or test automation",
    },
    {
      key: "arrangement",
      label: "Preferred Work Arrangement",
      options: choices.arrangement,
    },
    {
      key: "salary",
      label: "Expected Salary · IDR/month",
      optional: true,
      placeholder: "Digits only",
    },
    {
      key: "availability",
      label: "Availability",
      options: choices.availability,
    },
    { key: "linkedin", label: "LinkedIn URL", type: "url" },
    { key: "cv", label: "CV URL", type: "url", optional: true, wide: true },
  ],
};
export const formCopy = {
  business: {
    title: "Who are you looking for?",
    intro: "Tell me about the role and the work your new hire will take on.",
    action: "Send Inquiry",
  },
  talent: {
    title: "Join the Talent Network",
    intro:
      "Joining is free and does not guarantee a job. I’ll ask for your permission before sharing your profile with each prospective employer.",
    action: "Register",
  },
  preview:
    "Preview mode. Use fictional details only. Nothing is sent or saved.",
  checked: "Validation complete. No information was sent or saved.",
  consent:
    "I agree to the use of my information for recruitment as described in the",
  error:
    "Receipt couldn’t be confirmed. Please check your connection and try again.",
  size: "Please shorten your entries. The total exceeds 16 KB.",
  limit: "Too many attempts. Please wait before trying again.",
  duplicate:
    "A matching submission is already pending or was recently processed.",
  received: "The receiving service accepted your details.",
};
