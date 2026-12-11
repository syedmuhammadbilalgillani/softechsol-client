import { projects, type Project } from "@/content/projects";
import { sampleProjects } from "@/content/sample-projects";

/**
 * The projects shown on the site: Home ("Recent Work") and /projects use this same list.
 * Sample projects are added in development only, so fake entries can never reach production.
 */
export function getDisplayProjects(): Project[] {
  return process.env.NODE_ENV === "production"
    ? projects
    : [...projects, ...sampleProjects];
}
