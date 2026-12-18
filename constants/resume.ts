import type { ConstellationName } from "@/components/Constellation";

export const profile = {
  name: "Kevin Wynsor U. Kong",
  role: "Full-Stack Developer",
  summary:
    "Hi, I'm Kev, a full-stack developer who builds SaaS products end to end, from React and Next.js interfaces to APIs, databases and integrations. I'm the sole developer of CartDash and Oishii, and I also work as a programmer at BPI, building and supporting banking systems.",
  email: "kevinwynsor@gmail.com",
  github: "https://github.com/kevinwynsor",
  linkedin: "https://www.linkedin.com/in/kevin-wynsor-kong-048741236/",
};

export const experience = [
  {
    company: "BPI",
    title: "Programmer",
    period: "August 2022 – Present",
    description:
      "I build and maintain COBOL and JCL batch interfaces for banking systems on z/OS, from development and testing through UAT, production deployment, and monitoring, working closely with business stakeholders and IT support teams.",
  },
  {
    company: "Bayanichain",
    title: "Web3 Full Stack Developer (Contractual)",
    period: "February 2023 – November 2025",
    description:
      "I built features across React front ends and Node.js/Azure Functions back ends for blockchain applications, working with Hardhat, Solidity, and internal SDKs alongside engineers, designers, and clients.",
  },
  {
    company: "Freelance",
    title: "Web Developer",
    period: "May 2022 – July 2022",
    description:
      "I delivered client websites with developers and designers, picking up new frameworks as each project required.",
  },
  {
    company: "Symph",
    title: "Full Stack Web Developer Intern",
    period: "January 2022 – May 2022",
    description:
      "I supported full-stack developers by fixing bugs, building pages and features, and connecting apps to Firestore and Google Cloud services.",
  },
];

export type Screenshot = { src: string; label: string; alt: string };

export type CaseStudy = {
  problem: string;
  role: string;
  build: { title: string; text: string }[];
  features: string[];
};

type Project = {
  name: string;
  period: string;
  description: string;
  tags: string[];
  url?: string;
  status?: string; // small badge next to the name
  caseStudy?: CaseStudy;
  screenshots?: Screenshot[]; // 1600x1000, in public/projects
};

export const projects: Project[] = [
  {
    name: "CartDash",
    period: "October 2026 – Present",
    url: "https://cart-dash.vercel.app/",
    status: "Prototype",
    caseStudy: {
      problem: "Small online sellers need their own store and ease of checkout without complicated steps.",
      role: "Sole developer: product design, front end, back end, database and deployment.",
      build: [
        {
          title: "Multi-tenancy",
          text: "All stores share one database. Each store's records carry its ID, and dashboard actions only reach the signed-in owner's store.",
        },
        {
          title: "Preventing overselling",
          text: "Stock is checked and reduced in one database step, before the order is saved. If two buyers want the last item, only one gets it. If saving the order fails, the stock is returned.",
        },
        {
          title: "Storefront customization",
          text: "Sellers pick a layout and two colors. The app works out the rest of the palette to keep text readable, and each layout loads only when a store uses it.",
        },
      ],
      features: ["Storefronts", "Design editor", "Checkout", "Order tracking", "Promo codes"],
    },
    screenshots: [
      { src: "/projects/cartdash-storefront.webp", label: "Storefront", alt: "a sample home goods store with categories, search and featured products" },
      { src: "/projects/cartdash-design-editor.webp", label: "Design editor", alt: "layout choices beside a live preview of the store" },
      { src: "/projects/cartdash-sales-log.webp", label: "Sales log", alt: "orders with shipping, status and tracking numbers" },
    ],
    description:
      "A multi-tenant e-commerce platform that lets sellers create, customize, and manage their own online stores. Designed and developed independently, with Google authentication, checkout safeguards against overselling, configurable shipping rates, order tracking, and 11 storefront layouts with a live design editor. Currently an ongoing prototype.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Supabase", "Vercel"],
  },
  {
    name: "Oishii",
    period: "January 2026 – Present",
    url: "https://oishii-inventory-system.vercel.app/",
    status: "Prototype",
    caseStudy: {
      problem: "Tracking stock and sales in Excel was tedious, and it was easy to lose track of what was on hand.",
      role: "Sole developer: product design, front end, back end, database and deployment.",
      build: [
        {
          title: "AI assistant",
          text: "Gemini turns a message like \"2 pepero sold for 45 each to kevin through gcash\" into structured fields. The app rechecks each one against real products, sellers and stock, and asks for anything missing. Nothing is saved until the user confirms.",
        },
        {
          title: "Accurate profit",
          text: "Each sale stores its cost at that moment, so later restocks don't change past profit.",
        },
        {
          title: "Data separation",
          text: "A shared database layer adds the business filter to every standard query, so one business never sees another's records.",
        },
      ],
      features: ["Sales", "Restocks", "Expiry tracking", "Reports", "AI assistant"],
    },
    screenshots: [
      { src: "/projects/oishii-today.webp", label: "Today's sales", alt: "the day's sales, transactions and profit, with a list of items sold" },
      { src: "/projects/oishii-charts.webp", label: "Charts", alt: "two products compared by pieces sold per month" },
      { src: "/projects/oishii-products.webp", label: "Products", alt: "stock on hand with expiry dates, prices and markup" },
    ],
    description:
      "A multi-business inventory and sales management platform covering restocking, expiry tracking, profit reporting, and subscription plans. Also integrated and equipped with an AI assistant that converts plain-language messages into structured sales entries. Designed and developed independently, currently an ongoing prototype.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Supabase", "Gemini API"],
  },
  {
    name: "E-Commerce Site for Aplaya",
    period: "July 2026 – Dec 2026",
    description:
      "A custom e-commerce site for a jewelry business that streamlines purchases and order management.",
    tags: ["Next.js", "Supabase", "Discord", "Gmail", "Google Sheets"],
  },
  {
    name: "Wagging Tails Database",
    period: "May 2024 – June 2024",
    description:
      "A paginated dog photo gallery powered by a public API.",
    tags: ["ReactJS", "Public API"],
  },
  {
    name: "LC Masonary Home Website",
    period: "May 2022 – June 2022",
    description: "A website for a masonry business with a built-in inquiry email form.",
    tags: ["ReactJS", "Chakra UI"],
  },
  {
    name: "Missing and Found Persons System",
    period: "April 2021 – December 2021",
    description:
      "Back-end for a PNP service management app built on ITIL practices. Awarded Best in Capstone.",
    tags: ["PHP", "Laravel", "ITIL", "Agile"],
  },
  {
    name: "Sales and Inventory System for Baked by Julia",
    period: "October 2021 – December 2021",
    description:
      "A team-built sales and inventory web app; I connected the front end to Firestore.",
    tags: ["ReactJS", "Firebase", "MUI"],
  },
  {
    name: "Inventory System for Keto Kita PH",
    period: "August 2020 – March 2021",
    description:
      "Led the project and built the MySQL back end, rendered through EJS.",
    tags: ["Node.js", "MySQL", "EJS"],
  },
  {
    name: "PocketSaver",
    period: "September 2020 – December 2020",
    description:
      "Built the back end, including user authentication and CRUD.",
    tags: ["Node.js", "EJS", "MySQL"],
  },
];

export type Story = { constellation: ConstellationName; nickname: string; text: string };

/** Shown in the side space next to each section, on wide screens only. */
export const stories = {
  about: {
    constellation: "The Duo",
    nickname: "where it started",
    text: "Fresh out of our software engineering course, a friend and I built an inventory system for another friend's business. React and Firebase were new to us, so it was challenging and fun.",
  },
  projects: {
    constellation: "The Stockroom",
    nickname: "goodbye Excel",
    text: "Oishii started because tracking stock in Excel was bland and easy to lose track of, so I built an app for it.",
  },
  cobol: {
    constellation: "The Car",
    nickname: "or walking",
    text: "Switching between React and COBOL is like learning to drive a car, then going back to walking.",
  },
  env: {
    constellation: "The Warning",
    nickname: "check your .env",
    text: "My worst production scare? Deploying with the wrong environment variables.",
  },
  contact: {
    constellation: "The Shuttlecock",
    nickname: "off the clock",
    text: "Away from work, I play badminton or go on a long walk.",
  },
} satisfies Record<string, Story>;

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "PHP"] },
  {
    group: "Frontend",
    items: ["ReactJS", "Next.js", "Vue.js", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Ant Design", "Chakra UI", "MUI"],
  },
  {
    group: "Backend and APIs",
    items: ["Node.js", "NestJS", "Laravel", "Azure Functions", "GraphQL", "REST APIs", "Prisma", "Axios"],
  },
  {
    group: "Cloud and databases",
    items: ["PostgreSQL", "Supabase", "Vercel", "Microsoft Azure", "Google Cloud Platform", "Firebase", "Firestore", "MongoDB", "MySQL"],
  },
  {
    group: "Developer tools",
    items: ["Visual Studio Code", "Eclipse", "Git", "GitHub", "XAMPP", "MongoDB Compass", "Microsoft Office"],
  },
  { group: "Methodologies", items: ["Agile"] },
  { group: "Mainframe", items: ["COBOL", "JCL", "z/OS"] },
  { group: "Batch scheduling and migration", items: ["Zeke Scheduler", "Zena"] },
  { group: "File transfer", items: ["GoAnywhere", "Connect:Direct"] },
  { group: "Blockchain", items: ["Solidity", "Hardhat", "MetaMask"] },
];

export const education = {
  school: "University of Santo Tomas",
  period: "2018 – 2022",
  degree: "Bachelor of Science in Information Systems, Specialized in Service Management",
};

export const awards = [
  "Dean’s Lister for three consecutive semesters, A.Y. 2020–2022, University of Santo Tomas",
  "Best in Capstone, Service Management batch, for the Missing and Found Persons System",
];

export const languages = [
  "English (Professionally Fluent)",
  "Filipino (Professionally Fluent)",
  "Mandarin (Beginner)",
  "Philippine Hokkien (Beginner)",
];

export type Milestone = { month: string; date: string; title: string; text: string };

/** Cards on the /journey page, oldest first. `month` ("YYYY-MM") places the card, `date` is what visitors read. */
export const milestones: Milestone[] = [
  {
    month: "2018-06",
    date: "2018",
    title: "Started at University of Santo Tomas",
    text: "BS Information Systems, specialized in Service Management.",
  },
  {
    month: "2020-08",
    date: "August 2020",
    title: "Inventory System for Keto Kita PH",
    text: "Led the project and built the back end with Node.js, MySQL and EJS.",
  },
  {
    month: "2021-04",
    date: "April 2021",
    title: "Missing and Found Persons System",
    text: "Laravel back end for a PNP service management app. Awarded Best in Capstone.",
  },
  {
    month: "2021-10",
    date: "October 2021",
    title: "Baked by Julia",
    text: "A team-built sales and inventory web app with React, Firebase and MUI.",
  },
  {
    month: "2022-01",
    date: "January 2022",
    title: "Full Stack Web Developer Intern, Symph",
    text: "Built pages and features, and connected apps to Firestore and Google Cloud.",
  },
  {
    month: "2022-05",
    date: "May 2022",
    title: "Freelance Web Developer",
    text: "Delivered client websites with other developers and designers.",
  },
  {
    month: "2022-06",
    date: "2022",
    title: "Graduated from UST",
    text: "Dean’s Lister for three consecutive semesters, A.Y. 2020–2022.",
  },
  {
    month: "2022-08",
    date: "August 2022",
    title: "Programmer, BPI",
    text: "COBOL and JCL batch interfaces for banking systems, from development to production.",
  },
  {
    month: "2023-02",
    date: "February 2023",
    title: "Web3 Full Stack Developer, Bayanichain",
    text: "React front ends and Node.js/Azure Functions back ends for blockchain applications.",
  },
  {
    month: "2025-11",
    date: "November 2025",
    title: "Bayanichain contract ended",
    text: "Nearly three years of contract full-stack work.",
  },
  {
    month: "2026-01",
    date: "January 2026",
    title: "Started building Oishii",
    text: "Inventory and sales platform with an AI assistant.",
  },
  {
    month: "2026-07",
    date: "July 2026",
    title: "E-commerce site for Aplaya",
    text: "Custom jewelry store connected to Discord, Gmail and Google Sheets.",
  },
  {
    month: "2026-10",
    date: "October 2026",
    title: "Started building CartDash",
    text: "Multi-tenant e-commerce platform with 11 storefront layouts and a live design editor.",
  },
];
