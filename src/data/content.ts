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
  heading: "Tech hiring,",
  emphasis: "made personal.",
  intro:
    "We get to know your team and what you're looking for before introducing you to candidates.",
  hire: "Let's talk",
  join: "Join our network",
};
export const services = [
  {
    icon: UserSearch,
    title: "IT Talent Sourcing",
    text: "We find technology professionals whose experience fits the work your team needs to do.",
  },
  {
    icon: ClipboardCheck,
    title: "Technical Screening",
    text: "We ask candidates about systems they've built, problems they've solved and the decisions behind their work.",
  },
  {
    icon: Handshake,
    title: "Recruitment Partnership",
    text: "We help recruitment agencies, IT outsourcing providers and hiring teams source and screen candidates.",
  },
];
export const clientDeliverables = [
  {
    title: "Relevant candidates",
    text: "We look for people who have handled the kinds of problems your new hire will face.",
  },
  {
    title: "Technical insight",
    text: "Conversations about past projects help us identify a candidate's strengths and questions worth exploring in your interview.",
  },
  {
    title: "Personal introductions",
    text: "We explain why the role may suit each candidate and confirm they want to meet your team before introducing you.",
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
      "Tell us what your team is working on and where you need help.",
    ],
    [
      "Find candidates",
      "We look for people with relevant experience and ask what they want from their next role.",
    ],
    [
      "Discuss past work",
      "We ask candidates about the technical decisions most relevant to your role.",
    ],
    [
      "Meet the candidate",
      "With the candidate's permission, we introduce you so you can discuss the role together.",
    ],
  ],
  talents: [
    [
      hero.join,
      "Register for free and tell us what you want from your next role.",
    ],
    [
      "Share your experience",
      "Walk us through your work, the tools you use and the challenges you enjoy.",
    ],
    [
      "Explore opportunities",
      "Consider how each role fits your goals, availability and preferred way of working.",
    ],
    [
      "Connect with an employer",
      "You decide which introductions to accept before we share your profile.",
    ],
  ],
};
export const content = {
  services: "Our services",
  why: "An engineer's perspective on hiring",
  perspective: `${site.name} is led by a software engineer with 11 years of industry experience. That background shapes the questions we ask about how candidates work.`,
  example:
    "For example, when a backend developer describes a service they built, we might ask how they traced a production issue, why they chose that fix and what they'd do differently today.",
  expertise: "Roles we cover",
  focus:
    "We recruit across these roles. Our founder's deepest technical experience is in backend engineering and enterprise software. We agree with you on what we can assess directly for each role.",
  process: "How we work",
  about: "Meet the founder",
  founderIntro: `${site.founder} founded ${site.name} and runs it independently. In 11 years as a software engineer, he has led technical teams, built enterprise applications and integrated systems across automotive, banking, insurance, mining and manufacturing.`,
  bio: "His work includes recruitment automation and CRM systems built with C#, .NET, SQL Server and Azure.",
  cta: "Have a technology role to talk through?",
  invite:
    "Send the context you have. We can work out the next step in a confidential conversation.",
  discuss: "Talk about a role",
  disclosure: `Independently operated by ${site.founder}.`,
  receiveTitle: "What you can expect",
  faq: [
    [
      "How do we get started?",
      "Tell us about your team and the work you need help with. We can discuss the role even if you're still writing the job description.",
    ],
    [
      "What does technical screening involve?",
      "We agree on the skills to explore with the hiring team. Candidates then walk us through a project, their own contribution and the trade-offs they considered.",
    ],
    [
      "Do you share candidate profiles without permission?",
      "No. We ask for your permission before sharing your profile with each prospective employer.",
    ],
    [
      "Is joining the talent network free?",
      "Yes. Joining is free, and you choose whether to receive notifications about future opportunities.",
    ],
    [
      "Does joining guarantee employment?",
      "No. You decide which introductions to accept, and each employer makes its own hiring decisions.",
    ],
  ],
};
