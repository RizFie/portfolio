export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Bioinformatics & DL' | 'Local Agentic AI' | 'Edge & Computer Vision' | 'Enterprise & NLP';
  status: string;
  timeline: string;
  context: string;
  problem: string;
  architecture: string[];
  keyDecisions: string[];
  metrics: { label: string; value: string; detail?: string }[];
  tags: string[];
  githubUrl?: string;
  extraLinks?: { label: string; url: string }[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageTheme?: 'light' | 'dark';
  isPrivate?: boolean;
  privateReason?: string;
  demoAvailable?: boolean;
  featured: boolean;
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  achievements: string[];
  technologies: string[];
}

export interface LeadershipPhoto {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface LeadershipItem {
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  photos?: LeadershipPhoto[];
  featured?: boolean;
}
