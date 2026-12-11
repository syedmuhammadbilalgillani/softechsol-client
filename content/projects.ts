/**
 * PROJECTS: static data.
 *
 * Exported from the database on 2026-12-11 (PUBLISHED projects only). The projects module was
 * removed from the admin panel and the API, so this file is now the single source of truth:
 * edit it here and deploy.
 */
export type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  /** Development-only sample entries (content/sample-projects.ts). Never set on real projects. */
  sample?: boolean;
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
];
