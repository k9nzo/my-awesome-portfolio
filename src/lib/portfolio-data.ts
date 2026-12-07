import projectSnapshot from "./portfolio-projects.json";

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  active: boolean;
  position: number;
}

export const initialProjects: PortfolioProject[] = projectSnapshot;

export function visibleProjects(projects: PortfolioProject[]) {
  return projects.filter(project => project.active).sort((a, b) => a.position - b.position);
}

export function safeProjectLink(link: string) {
  return /^\/(?!\/)/.test(link) || /^https:\/\//i.test(link);
}