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
};
const name = { key: "name", label: "Full Name" };
const phone = { key: "phone", label: "WhatsApp Number", type: "tel" };
export const fields: Record<Audience, Field[]> = {
  business: [
    name,
    { key: "company", label: "Company Name" },
    { key: "email", label: "Work Email", type: "email" },
    phone,
    { key: "position", label: "Job Position Required", wide: true },
    { key: "count", label: "Number of Talents Required", type: "number" },
    {
      key: "engagement",
      label: "Engagement Type",
      options: choices.engagement,
    },
    {
      key: "details",
      label: "Additional Requirements",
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
    { key: "stack", label: "Primary Technology Stack" },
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
    title: "Business Inquiry",
    intro:
      "Share the essentials. We can clarify the rest in a confidential conversation.",
    action: "Send Inquiry",
  },
  talent: {
    title: "Join Our Talent Network",
    intro:
      "Joining is free. Registration takes a few minutes and does not guarantee employment. We share your information with prospective employers only with your permission.",
    action: "Register",
  },
  preview:
    "Preview mode. Use fictional details only. Nothing is sent or saved.",
  checked: "Validation complete. No information was sent or saved.",
  consent:
    "I agree to the use of my information for recruitment as described in the",
  error:
    "We couldn’t confirm receipt. Please check your connection and try again.",
  size: "Please shorten your entries. The total exceeds 16 KB.",
  limit: "Too many attempts. Please wait before trying again.",
  duplicate:
    "A matching submission is already pending or was recently processed.",
  received: "The receiving service accepted your details.",
};
