export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  wip?: boolean;
  videoUrl?: string;
  org?: string;
}

export interface Paper {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  citations?: number;
  abstract: string;
  url: string;
}
