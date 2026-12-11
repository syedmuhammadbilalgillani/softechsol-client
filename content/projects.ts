/**
 * PROJECTS: static data.
 *
 * Ids 3-8 were exported from the database on 2026-12-11 (PUBLISHED projects only); ids 9 and up
 * were added by hand (titles, descriptions and tech taken from https://bilal.sbs). The projects module was
 * removed from the admin panel and the API, so this file is now the single source of truth:
 * edit it here and deploy.
 */
export type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
};

export const projects: Project[] = [
  {
    id: 3,
    title: "Comparative Analysis",
    description: "This project evaluates deep learning models for detecting cyber-attacks in IIoT systems, showing DCGAN outperforms CNN and GAN in identifying complex intrusions.",
    technologies: [],
  },
  {
    id: 4,
    title: "Blommehuset",
    description: "Blommehuset is a holiday home in Marielyst, Denmark, offering a relaxing and memorable getaway close to nature and the coast.",
    technologies: [],
  },
  {
    id: 5,
    title: "Cloudrep",
    description: "Cloudrep is a centralized AI dashboard for managing CloudRep agents, calls, chats, and automation workflows.",
    technologies: [],
  },
  {
    id: 7,
    title: "News automation system",
    description: "AI-powered news automation platform with RSS aggregation, automated content generation, multi-project publishing & cron job scheduling",
    technologies: [],
  },
  {
    id: 8,
    title: "Morning Brew",
    description: "Morning Brew Café serves premium specialty coffee and artisanal breakfast in downtown San Francisco. Visit us for the perfect start to your day.",
    technologies: [],
  },
  {
    id: 9,
    title: "International CRM & Dialer",
    description: "An integrated CRM and international call dialer platform to streamline outbound and inbound calling workflows, lead management, and call tracking.",
    technologies: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
  },
  {
    id: 10,
    title: "Civil Engineering Management Platform",
    description: "A role-based management solution for a civil engineering company covering material procurement, cost estimation, quantity take-off, project tracking, and client operations.",
    technologies: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
  },
  {
    id: 11,
    title: "Mineral Trade Platform",
    description: "A SaaS mobile marketplace where mineral sellers and buyers connect, list products, negotiate, and complete transactions.",
    technologies: ["React Native", "Expo", "NestJS", "Next.js"],
  },
  {
    id: 12,
    title: "Lexin Law Firm",
    description: "A professional law-firm website presenting practice areas, attorneys, case insights, and client intake flows with an SEO-optimized structure.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 13,
    title: "Premier Salt",
    description: "An e-commerce and export website with a custom CMS for product catalogs, international orders, content management, and brand storytelling.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 14,
    title: "Reputation Amber",
    description: "A brand reputation platform with digital monitoring, real-time insights, reporting tools, and reputation management workflows.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 15,
    title: "Vendor System",
    description: "An enterprise vendor platform supporting onboarding, contract management, approvals, authentication, and real-time analytics.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];
