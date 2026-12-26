export type ProjectStatus = "completed" | "in-progress";

export interface Project {
  id: string;
  title: string;
  slug: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  status: ProjectStatus;
}
