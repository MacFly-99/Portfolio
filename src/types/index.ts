export type ProjectStatus = "completed" | "in-progress";

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  longDescription?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  status: ProjectStatus;
}
