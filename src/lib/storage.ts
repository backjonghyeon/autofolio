'use client';

import { UserProfile, ProjectItem, OpportunityItem, EmailReportLog, ScoutActivityLog } from './types';
import { initialProfile, initialProjects, initialOpportunities, initialEmailLogs, initialScoutLogs } from '@/data/mockData';

const KEYS = {
  PROFILE: 'autofolio_profile_v3',
  PROJECTS: 'autofolio_projects_v3',
  OPPORTUNITIES: 'autofolio_opportunities_v3',
  EMAIL_LOGS: 'autofolio_email_logs_v3',
  SCOUT_LOGS: 'autofolio_scout_logs_v3',
  LAST_SCOUTED: 'autofolio_last_scouted_v3'
};

function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function normalizeOpportunityStatus(items: OpportunityItem[]): OpportunityItem[] {
  const today = getTodayIsoDate();
  return items.map(item => ({
    ...item,
    status: item.deadline && item.deadline >= today ? 'active' : 'closed'
  }));
}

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
    if (typeof window === 'undefined') return normalizeOpportunityStatus(initialOpportunities);
    const data = localStorage.getItem(KEYS.OPPORTUNITIES);
    const list: OpportunityItem[] = data ? JSON.parse(data) : initialOpportunities;
    return normalizeOpportunityStatus(list);
  },
  getActiveOpportunities(): OpportunityItem[] {
    return this.getOpportunities().filter(item => item.status === 'active');
  },
  saveOpportunities(opps: OpportunityItem[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.OPPORTUNITIES, JSON.stringify(normalizeOpportunityStatus(opps)));
  },
  mergeScoutedOpportunities(incoming: OpportunityItem[]): OpportunityItem[] {
    const existing = this.getOpportunities().filter(o => o.status === 'active');
    const existingKeys = new Set(existing.map(o => o.title.trim().toLowerCase()));
    const fresh = normalizeOpportunityStatus(incoming).filter(
      item => item.status === 'active' && !existingKeys.has(item.title.trim().toLowerCase())
    );
    const merged = [...fresh, ...existing];
    this.saveOpportunities(merged);
    return merged;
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
  // 중복 발송 방지: 이미 발송된 opportunity id 목록 조회
  getAlreadySentOpportunityIds(): Set<string> {
    const logs = this.getEmailLogs();
    const ids = new Set<string>();
    logs.forEach(log => {
      if (log.includedOpportunityIds) {
        log.includedOpportunityIds.forEach(id => ids.add(id));
      }
    });
    return ids;
  },

  getScoutLogs(): ScoutActivityLog[] {
    if (typeof window === 'undefined') return initialScoutLogs;
    const data = localStorage.getItem(KEYS.SCOUT_LOGS);
    return data ? JSON.parse(data) : initialScoutLogs;
  },
  addScoutLog(log: ScoutActivityLog): void {
    const list = this.getScoutLogs();
    localStorage.setItem(KEYS.SCOUT_LOGS, JSON.stringify([log, ...list]));
  },

  getLastScoutedTime(): string {
    if (typeof window === 'undefined') return '2026-12-04 14:20';
    return localStorage.getItem(KEYS.LAST_SCOUTED) || '2026-12-04 14:20';
  },
  setLastScoutedTime(time: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.LAST_SCOUTED, time);
  },

  // 실시간 동적 통계 집계 계산 (메인 페이지 Hero 연동)
  getLiveStatistics() {
    const projects = this.getProjects();
    const opps = this.getActiveOpportunities();
    const emailLogs = this.getEmailLogs();

    const avgMatch = opps.length > 0
      ? Math.round(opps.reduce((sum, item) => sum + item.matchScore, 0) / opps.length * 10) / 10
      : 95.0;

    return {
      projectCount: projects.length,
      activeOpportunityCount: opps.length,
      averageMatchScore: avgMatch,
      emailSentCount: emailLogs.filter(l => l.status === 'sent').length
    };
  }
};
