'use client';

import { UserProfile, ProjectItem, OpportunityItem, EmailReportLog } from './types';
import { initialProfile, initialProjects, initialOpportunities, initialEmailLogs } from '@/data/mockData';

const KEYS = {
  PROFILE: 'autofolio_profile_v1',
  PROJECTS: 'autofolio_projects_v1',
  OPPORTUNITIES: 'autofolio_opportunities_v1',
  EMAIL_LOGS: 'autofolio_email_logs_v1',
  LAST_SCOUTED: 'autofolio_last_scouted_v1'
};

export const StorageService = {
  getProfile(): UserProfile {
    if (typeof window === 'undefined') return initialProfile;
    const data = localStorage.getItem(KEYS.PROFILE);
    return data ? JSON.parse(data) : initialProfile;
  },
  saveProfile(profile: UserProfile): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  },

  getProjects(): ProjectItem[] {
    if (typeof window === 'undefined') return initialProjects;
    const data = localStorage.getItem(KEYS.PROJECTS);
    return data ? JSON.parse(data) : initialProjects;
  },
  saveProjects(projects: ProjectItem[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  },
  addProject(project: ProjectItem): void {
    const list = this.getProjects();
    this.saveProjects([project, ...list]);
  },
  updateProject(project: ProjectItem): void {
    const list = this.getProjects().map(p => p.id === project.id ? project : p);
    this.saveProjects(list);
  },
  deleteProject(id: string): void {
    const list = this.getProjects().filter(p => p.id !== id);
    this.saveProjects(list);
  },

  getOpportunities(): OpportunityItem[] {
    if (typeof window === 'undefined') return initialOpportunities;
    const data = localStorage.getItem(KEYS.OPPORTUNITIES);
    return data ? JSON.parse(data) : initialOpportunities;
  },
  saveOpportunities(opps: OpportunityItem[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.OPPORTUNITIES, JSON.stringify(opps));
  },
  toggleBookmark(id: string): OpportunityItem[] {
    const list = this.getOpportunities().map(item => {
      if (item.id === id) {
        return { ...item, isBookmarked: !item.isBookmarked };
      }
      return item;
    });
    this.saveOpportunities(list);
    return list;
  },

  getEmailLogs(): EmailReportLog[] {
    if (typeof window === 'undefined') return initialEmailLogs;
    const data = localStorage.getItem(KEYS.EMAIL_LOGS);
    return data ? JSON.parse(data) : initialEmailLogs;
  },
  addEmailLog(log: EmailReportLog): void {
    const list = this.getEmailLogs();
    localStorage.setItem(KEYS.EMAIL_LOGS, JSON.stringify([log, ...list]));
  },

  getLastScoutedTime(): string {
    if (typeof window === 'undefined') return '2024-11-20 15:00';
    return localStorage.getItem(KEYS.LAST_SCOUTED) || '2024-11-20 15:00';
  },
  setLastScoutedTime(time: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.LAST_SCOUTED, time);
  }
};
