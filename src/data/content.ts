import {
  UserSearch,
  ClipboardCheck,
  Handshake,
  CodeXml,
  Workflow,
  ShieldCheck,
  Database,
} from "lucide-react";
import { site } from "@/config/site";

export const hero = {
  heading: "Tech hiring,",
  emphasis: "made personal.",
  intro: `${site.name} helps companies find technology professionals whose experience fits the work ahead. I speak with hiring teams and candidates personally to understand what each side is looking for.`,
  hire: "Find Candidates",
  join: "Join the Talent Network",
  credibility:
    "Led by a software engineer with 10+ years of experience across industries, including mining, manufacturing and financial services.",
};

export const services = [
  {
    icon: UserSearch,
    title: "Candidate sourcing",
    text: "I look for people who have worked on challenges like yours and ask what they want from their next role.",
  },
  {
    icon: ClipboardCheck,
    title: "Initial screening",
    text: "I ask about a specific project, the decisions the candidate made and the parts they were responsible for.",
  },
  {
    icon: Handshake,
    title: "Candidate introductions",
    text: "With the candidate’s permission, I share a short summary of relevant experience and questions worth exploring in an interview.",
  },
];

export const introduction = [
  ["Position", "Business Analyst"],
  ["Experience", "5 years in manufacturing and enterprise applications"],
  [
    "Relevant work",
    "Mapped purchasing approvals across three sites and worked with operations and engineering teams to test the new workflow.",
  ],
  [
    "Why this may fit",
    "Your team needs someone who can translate a manual approval process into software requirements.",
  ],
  [
    "Worth exploring",
    "How did the candidate resolve conflicting requirements between sites?",
  ],
] as const;

export const roles = [
  [
    "Software engineering",
    CodeXml,
    "Frontend, backend, full-stack and mobile developers",
  ],
  [
    "Product and analysis",
    Workflow,
    "Product managers, product owners, business analysts and systems analysts",
  ],
  [
    "Quality and design",
    ShieldCheck,
    "QA engineers, test automation specialists and product designers",
  ],
  [
    "Data and infrastructure",
    Database,
    "Data analysts, data engineers, cloud engineers, DevOps engineers and application support specialists",
  ],
] as const;

export const steps = {
  companies: [
    [
      "Share your hiring needs",
      "Tell me about the work, your team, budget and preferred working arrangements.",
    ],
    [
      "Search and screening",
      "I contact relevant professionals and discuss their experience, interests and availability.",
    ],
    [
      "Review your shortlist",
      "See why each person may fit and what to explore in an interview.",
    ],
    [
      "Interview and follow up",
      "I help coordinate conversations and feedback. Your team makes the hiring decision.",
    ],
  ],
  talents: [
    [
      "Introduce yourself",
      "Share your experience and the kind of work you’d like to do next.",
    ],
    [
      "Set your preferences",
      "Tell me what matters to you, from working arrangements to career goals.",
    ],
    [
      "Consider an opportunity",
      "Review the available details and ask questions before deciding whether to continue.",
    ],
    [
      "Choose your introductions",
      "I ask for your permission before sharing your profile with each prospective employer.",
    ],
  ],
};

export const content = {
  preview:
    "Preview only. Use fictional details. Forms don’t send or save data.",
  services: "What will your next hire actually do?",
  serviceIntro:
    "Two candidates can have the same job title and very different responsibilities. I start by asking what the person will own, how your team works and what they’ll need to handle in the first few months.",
  example:
    "A business analyst in mining might map equipment maintenance workflows. In banking, the same title might involve tracing how a transaction moves through several systems. Which experience would help your team most?",
  receiveTitle: "What a candidate introduction looks like",
  sampleLabel: "Fictional example",
  expertise: "Who are you looking for?",
  focus:
    "These are examples of roles I can help you explore. I’ll confirm the scope of each search and which skills your team will need to assess directly.",
  process: "How It Works",
  scope: "The scope and fees are agreed before an active search begins.",
  talentHeading: "What would make your next move worthwhile?",
  talentIntro:
    "Maybe you’re ready for a change. Maybe you’re just curious. Tell me what you enjoy doing, what you’d like to learn and how you prefer to work.",
  talentChoice:
    "Joining is free. You can decline an introduction at any time. Joining does not guarantee a job.",
  about: "Meet Adi",
  bio: [
    "Hi, I’m Adi. I’ve spent over a decade building software, integrating business systems and leading development teams.",
    "My work has taken me across mining, manufacturing, banking, insurance, automotive, telecommunications and recruitment technology. I’ve also worked on enterprise software, recruitment automation and CRM platforms.",
    "That experience shapes the questions I ask. What did someone own? Who did they work with? What kind of team would help them do their best work?",
    `I started ${site.name} to bring those conversations into tech hiring. I personally handle each search and introduction.`,
  ],
  partnerHeading: "Need help with a candidate search?",
  partnerIntro:
    "I work with recruiters, agencies and hiring teams on sourcing and initial screening. Let’s agree on responsibilities, confidentiality and fees before starting.",
  partnerAction: "Explore a Partnership",
  cta: "What’s next for you?",
  invite: "Tell me who you’re hoping to hire or what you’d like to do next.",
  disclosure: `Independently operated by ${site.founder}.`,
  faq: [
    {
      question: `Who runs ${site.name}?`,
      answer: `I’m ${site.founder}. I run ${site.name} independently under my own name. ${site.name} is not currently a registered company.`,
    },
    {
      question: `Does ${site.name} provide IT outsourcing?`,
      answer:
        "I currently help with sourcing, initial screening and introductions. Employment contracts, payroll and employee management stay with the hiring company or its chosen provider.",
    },
    {
      question: "How are candidates screened?",
      answer:
        "I review relevant experience and discuss a past project within the scope agreed with the hiring team. The employer handles formal assessments and makes the hiring decision.",
    },
    {
      question: "What will a search cost and how long will it take?",
      answer:
        "Fees and timing depend on the role and the scope of the search. I discuss both with you before work starts. I can’t guarantee a hiring date.",
    },
    {
      question: "Can I join while employed?",
      answer:
        "Yes. You decide whether to explore an opportunity or stay in your current role.",
    },
    {
      question: "Does joining cost anything or guarantee a job?",
      answer: "Joining the network is free. It doesn’t guarantee a job.",
    },
    {
      question: "Who can see my profile?",
      answer:
        "I ask for separate permission before sharing your profile with each prospective employer. You can opt in to future job notifications separately.",
      privacy: true,
    },
  ],
};
