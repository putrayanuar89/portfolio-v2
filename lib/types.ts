export type Theme = 'pink' | 'yellow' | 'white';

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  motto: string;
  photo?: string;
  location?: string;
  availability?: string;
  email?: string;
  website?: string;
  address?: string;
  bio?: string[];
  highlights?: string[];
  socials?: SocialLink[];
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
}

export interface Education {
  period: string;
  degree: string;
  institution: string;
  description: string;
  highlights: string[];
}

export interface Skill {
  id: string;
  title: string;
  theme: Theme;
  icon: string;
  level: string;
  summary: string;
  description: string;
  tools: string[];
}

export type ToolKind =
  | 'Software'
  | 'Programming Language'
  | 'Hardware'
  | 'Equipment'
  | 'Operating System';

export interface Tool {
  name: string;
  kind: ToolKind;
  group?: string;
  category: string;
  icon: string;
  theme: Theme;
  note: string;
}

export interface Project {
  id: string;
  featured: boolean;
  title: string;
  subtitle?: string;
  theme: Theme;
  badge?: string;
  pill?: string;
  icon: string;
  year: string;
  publishedDate?: string;
  readTime?: string;
  category: string;
  status?: string;
  capabilities: string[];
  summary: string;
  image?: string;
  gallery?: string[];
  architecture: string[];
  stack: string[];
}

export interface Portfolio {
  brand: string;
  profile: Profile;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  tools: Tool[];
  projects: Project[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}
