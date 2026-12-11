import { projects, type Project } from "@/content/projects";

/** The projects shown on the site. Home ("Recent Work") and /projects use this same list. */
export function getDisplayProjects(): Project[] {
  return projects;
}
