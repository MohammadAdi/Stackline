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
    "We help businesses build stronger technology teams through carefully selected talent, technical expertise, and meaningful professional connections.",
  heading: [
    "Connecting Great",
    "Tech Talent",
    "with the",
    "Right Opportunities.",
  ],
  hire: "Discuss Hiring Needs",
  join: "Join Talent Network",
};
export const services = [
  {
    icon: UserSearch,
    title: "IT Talent Sourcing",
    text: "Discover technology professionals whose experience, skills, and career goals align with your business needs.",
  },
  {
    icon: ClipboardCheck,
    title: "Technical Screening",
    text: "Gain a clearer understanding of candidates through practical technical discussions led by an experienced software engineer.",
  },
  {
    icon: Handshake,
    title: "Recruitment Partnership",
    text: "Extend your recruitment capabilities through flexible collaboration and targeted technology talent sourcing.",
  },
];
export const strengths = [
  "Firsthand engineering experience",
  "Practical technical assessment",
  "Carefully selected candidates",
  "Transparent communication",
  "Long-term professional relationships",
];
export const clientDeliverables = [
  {
    title: "Requirement alignment",
    text: "Clarify the role, team context and technical problems before sourcing begins.",
  },
  {
    title: "Curated shortlist",
    text: "Meet relevant professionals selected for experience, goals and practical fit.",
  },
  {
    title: "Technical conversation",
    text: "Explore project decisions, trade-offs and working style through an engineering lens.",
  },
  {
    title: "Permission-led introduction",
    text: "Candidate profiles are shared only when the professional agrees to an introduction.",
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
      "Share Your Requirements",
      "Tell us about the role, your team and the problems the new hire will solve.",
    ],
    [
      "Talent Sourcing",
      "We look for people with relevant experience and an interest in your opportunity.",
    ],
    [
      "Technical Screening",
      "An engineer discusses past projects, technical decisions and trade-offs with candidates.",
    ],
    [
      "Candidate Introduction",
      "With permission, we introduce shortlisted candidates and explain why they could fit.",
    ],
  ],
  talents: [
    [
      "Join Our Network",
      "Register for free and tell us what you want from your next role.",
    ],
    [
      "Share Your Experience",
      "Walk us through your work, the tools you use and the challenges you enjoy.",
    ],
    [
      "Explore Relevant Opportunities",
      "Review roles that align with your goals, preferred work arrangement and availability.",
    ],
    [
      "Connect with Employers",
      "You decide which introductions to accept before we share your profile.",
    ],
  ],
};
export const content = {
  services: "The Right Talent Makes the Difference.",
  why: "Technology Recruitment with an Engineering Perspective.",
  perspective:
    "Our founder draws on 10+ years in software engineering to explore how candidates make decisions, solve problems and work with a team.",
  expertise: "Technology Roles We Connect.",
  focus:
    "We source talent across these disciplines and agree on the scope of technical screening with each hiring team.",
  about: ["Built on Technology.", "Driven by People."],
  founderIntro: `${site.name} is an independent technology talent initiative operated by ${site.founder}, a Senior Backend Developer with over 10 years of experience in software development.`,
  bio: "His background includes technical leadership, enterprise application development and system integration. He has worked on recruitment automation and CRM systems using technologies including C#, .NET, SQL Server and Azure.",
  connection:
    "That experience shapes each introduction. Each conversation covers the problems a team needs to solve and what the candidate wants to learn next.",
  cta: "Let’s Build Stronger Technology Teams Together.",
  invite:
    "Whether you’re looking for technology professionals or exploring your next career opportunity, we’d love to connect.",
  discuss: "Discuss Your Hiring Needs",
  register: "Join Our Talent Network",
  disclosure: `Independently operated by ${site.founder}.`,
  trustNote:
    "Confidential conversation. No obligation. Candidate profiles are shared only with permission.",
  receiveTitle: "A Clearer Path from Requirement to Introduction.",
  receiveIntro:
    "Every engagement starts with context. We take time to understand the role, then make focused introductions that respect both sides of the conversation.",
  faq: [
    [
      "What types of roles can you support?",
      "We currently focus on technology roles across software engineering, backend and frontend development, fullstack development, QA, cloud and DevOps, database engineering, and business or system analysis.",
    ],
    [
      "How does technical screening work?",
      "An experienced software engineer holds a practical discussion with the candidate about past work, technical decisions and trade-offs. The scope is agreed with each hiring team.",
    ],
    [
      "Are candidate profiles shared without permission?",
      "No. We ask for the candidate’s permission before making an identifiable introduction to a prospective employer.",
    ],
    [
      "Does joining the talent network guarantee employment?",
      "No. Joining is free and creates an opportunity to be considered for relevant roles. Employment decisions remain with the candidate and employer.",
    ],
  ],
};
