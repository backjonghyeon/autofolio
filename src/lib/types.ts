export type CategoryType = 'all' | 'jobs' | 'contests' | 'projects' | 'trends' | 'events';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'animation' | 'character' | 'video' | 'graphic' | 'motion' | 'ai';
  categoryLabel: string;
  period: string;
  role: string;
  tools: string[];
  thumbnail: string;
  galleryImages: string[];
  videoUrl?: string;
  summary: string;
  process: {
    planning: string;
    design: string;
    production: string;
    outcome: string;
  };
  metrics?: string;
}

export interface OpportunityItem {
  id: string;
  title: string;
  host: string;
  category: CategoryType;
  categoryLabel: string;
  thumbnail: string;
  deadline: string;
  sourceUrl: string;
  summary: string;
  matchScore: number;
  aiReason: string;
  tags: string[];
  isBookmarked: boolean;
  discoveredAt: string;
}

export interface UserProfile {
  name: string;
  engName: string;
  headline: string;
  major: string;
  education: string;
  experienceYears: number;
  skills: {
    design: string[];
    video: string[];
    animation: string[];
    ai: string[];
  };
  targetRoles: string[];
  interestCategories: string[];
  email: string;
  sns: {
    github: string;
    behance: string;
    artstation: string;
    instagram: string;
    linkedin: string;
  };
}

export interface EmailReportLog {
  id: string;
  sentAt: string;
  subject: string;
  recipient: string;
  status: 'sent' | 'pending' | 'failed';
  itemCount: number;
  previewSummary: string;
}
