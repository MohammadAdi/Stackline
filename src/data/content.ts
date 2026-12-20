import {
  UserSearch,
  ClipboardCheck,
  Handshake,
  CodeXml,
  Server,
  PanelsTopLeft,
  Layers3,
  ShieldCheck,
  Cloud,
  Database,
  Workflow,
} from "lucide-react";
import { site } from "@/config/site";

export const hero = {
  intro:
    "I help companies find technology professionals by starting with the work itself: the team, the systems and the problems the role needs to solve.",
  heading: [
    "Technology hiring",
    "with context.",
    "From someone",
    "who has done the work.",
  ],
  hire: "Talk about a role",
  join: "Join the network",
};
export const services = [
  {
    icon: UserSearch,
    title: "IT Talent Sourcing",
    text: "I look for people whose experience fits the work, the team and the direction of the role.",
  },
  {
    icon: ClipboardCheck,
    title: "Technical Screening",
    text: "I discuss past projects, decisions and trade-offs so the conversation goes beyond a list of keywords.",
  },
  {
    icon: Handshake,
    title: "Recruitment Partnership",
    text: "Bring me in when you need focused support for a technology search or an extra technical perspective.",
  },
];
export const strengths = [
  "11 years in software engineering",
  "Experience across several industries",
  "Practical conversations about real work",
  "Clear communication on both sides",
  "Candidate consent before an introduction",
];
export const clientDeliverables = [
  {
    title: "Start with the role",
    text: "We talk through the team, the systems and the problem the new person needs to help solve.",
  },
  {
    title: "Search with context",
    text: "I look for relevant experience and a genuine interest in the opportunity.",
  },
  {
    title: "Have a technical conversation",
    text: "Candidates can explain what they built, why they made certain decisions and what they want next.",
  },
  {
    title: "Make the introduction",
    text: "I share a candidate’s details only after they agree to speak with your team.",
  },
];
export const roles = [
  ["Software Engineering", CodeXml],
  ["Backend Development", Server],
  ["Frontend Development", PanelsTopLeft],
  ["Fullstack Development", Layers3],
  ["Quality Assurance", ShieldCheck],
  ["Cloud & DevOps", Cloud],
  ["Database Engineering", Database],
  ["Business & System Analysis", Workflow],
] as const;
export const steps = {
  companies: [
    [
      "Share the context",
      "Tell me about the role, your team and the problems the new hire will solve.",
    ],
    [
      "I search with context",
      "I look for people with relevant experience and a genuine interest in the opportunity.",
    ],
    [
      "Have a technical conversation",
      "I discuss past projects, technical decisions and trade-offs with candidates.",
    ],
    [
      "Make an introduction",
      "With permission, I introduce relevant candidates and explain why the role may fit.",
    ],
  ],
  talents: [
    [
      "Join the network",
      "Register for free and tell us what you want from your next role.",
    ],
    [
      "Share your experience",
      "Walk us through your work, the tools you use and the challenges you enjoy.",
    ],
    [
      "Explore relevant opportunities",
      "Review roles that align with your goals, preferred work arrangement and availability.",
    ],
    [
      "Connect with an employer",
      "You decide which introductions to accept before we share your profile.",
    ],
  ],
};
export const content = {
  services: "Where I can help",
  why: "Technical context matters in hiring.",
  perspective:
    "I have spent 11 years building software and working with technical teams. That experience helps me ask better questions about the work, without turning a first conversation into an exam.",
  expertise: "Roles I currently work with",
  focus:
    "My background is strongest in backend and enterprise software, but the conversations are shaped around the role—not a single technology stack.",
  about: ["An engineer’s view", "of technology hiring."],
  founderIntro: `${site.name} is an independent technology talent initiative led by ${site.founder}, a Senior Software Engineer with 11 years of experience in software development, technical leadership, enterprise applications and system integration.`,
  bio: "He has worked across automotive, banking, insurance, mining and manufacturing. His technical background includes C#, .NET, SQL Server and Azure, as well as recruitment automation and CRM systems.",
  connection:
    "That is the perspective behind Stacklane. Each conversation covers the work a team needs to do and what a candidate wants to learn next.",
  industryNote:
    "Experience across automotive, banking, insurance, mining and manufacturing.",
  cta: "Have a technology role to talk through?",
  invite:
    "Send the context you have. We can work out the next step in a confidential conversation.",
  discuss: "Talk about a role",
  register: "Join the network",
  disclosure: `Independently operated by ${site.founder}.`,
  trustNote:
    "Confidential conversation. No obligation. Candidate profiles are shared only with permission.",
  receiveTitle: "A practical way to start",
  receiveIntro:
    "You do not need a perfect job description before reaching out. A short conversation is enough to understand whether I can help.",
  faq: [
    [
      "What kind of roles do you work with?",
      "I currently work with software engineering, backend and frontend development, fullstack development, QA, cloud and DevOps, database engineering, and business or system analysis roles.",
    ],
    [
      "What does a technical conversation cover?",
      "We talk about past work, technical decisions and trade-offs. The scope is agreed with the hiring team so it stays relevant to the role.",
    ],
    [
      "Do you share candidate details without permission?",
      "No. I ask for permission before making an identifiable introduction to a prospective employer.",
    ],
    [
      "Does joining the network guarantee a job?",
      "No. Joining is free and simply creates an opportunity to hear about relevant roles. The decision remains with the candidate and employer.",
    ],
  ],
};
