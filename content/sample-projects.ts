/**
 * SAMPLE PROJECTS: development only.
 *
 * Used by app/projects/page.tsx so the card design can be reviewed with tags and links filled in.
 * They are NEVER rendered in production (the page checks NODE_ENV), so fake entries cannot reach
 * the live site. Real projects live in content/projects.ts.
 *
 * Titles, descriptions and tech come from the portfolio at https://bilal.sbs (Softechsol work).
 * Negative ids keep them from ever colliding with real database ids.
 */
import type { Project } from "./projects";

export const sampleProjects: Project[] = [
  {
    id: -1,
    title: "International CRM & Dialer",
    description: "An integrated CRM and international call dialer platform to streamline outbound and inbound calling workflows, lead management, and call tracking.",
    technologies: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
    sample: true,
  },
  {
    id: -2,
    title: "Civil Engineering Management Platform",
    description: "A role-based management solution for a civil engineering company covering material procurement, cost estimation, quantity take-off, project tracking, and client operations.",
    technologies: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
    sample: true,
  },
  {
    id: -3,
    title: "Mineral Trade Platform",
    description: "A SaaS mobile marketplace where mineral sellers and buyers connect, list products, negotiate, and complete transactions.",
    technologies: ["React Native", "Expo", "NestJS", "Next.js"],
    sample: true,
  },
  {
    id: -4,
    title: "Lexin Law Firm",
    description: "A professional law-firm website presenting practice areas, attorneys, case insights, and client intake flows with an SEO-optimized structure.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    sample: true,
  },
  {
    id: -5,
    title: "Premier Salt",
    description: "An e-commerce and export website with a custom CMS for product catalogs, international orders, content management, and brand storytelling.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    sample: true,
  },
  {
    id: -6,
    title: "Reputation Amber",
    description: "A brand reputation platform with digital monitoring, real-time insights, reporting tools, and reputation management workflows.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    sample: true,
  },
  {
    id: -7,
    title: "Vendor System",
    description: "An enterprise vendor platform supporting onboarding, contract management, approvals, authentication, and real-time analytics.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    sample: true,
  },
];
