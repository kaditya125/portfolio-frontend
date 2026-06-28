export interface BackendProject {
  _id: string;
  name: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Project {
  id: number | string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl?: string;
  repoUrl?: string;
  isOriginal?: boolean;
  features?: string[]; // Added for Detailed View highlights
  createdAt?: string;
}

export interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number; // 0 to 100
  category: 'frontend' | 'backend' | 'tools';
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}