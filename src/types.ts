export type SkillCategory =
  | "all"
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "ai_tech"
  | "tools"
  | "testing"
  | "other";

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  category: SkillCategory;
  description?: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & Agentic" | "Full Stack" | "Backend" | "AI Automation";
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  keyFeatures: string[];
  architectureOverview?: string;
  demoType?: "chat" | "auth" | "task" | "api" | "automation" | "portfolio";
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  status: string;
  description: string;
  focusAreas: string[];
}

export interface ExperienceItem {
  role: string;
  period: string;
  type: string;
  summary: string;
  activities: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "agent";
  text: string;
  timestamp: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}
