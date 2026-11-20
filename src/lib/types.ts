export type CategoryType = 'all' | 'jobs' | 'contests' | 'projects' | 'trends' | 'events';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'animation' | 'character' | 'video' | 'graphic' | 'motion' | 'ai';
  categoryLabel: string;
  period: string;
  teamSize: string;
  role: string;
  tools: string[];
  thumbnail: string;
  galleryImages: string[];
  videoUrl?: string;
  summary: string;
  process: {
    background: string;     // 제작 배경 및 기획 의도
    planning: string;       // 콘셉트 및 무드보드
    design: string;         // 캐릭터 원화 및 시트
    production: string;     // 모션 제작 및 편집
    troubleshooting: string;// 문제 해결 과정 (Troubleshooting)
    outcome: string;        // 최종 성과 및 배운 점
  };
  metrics?: string;
}

export interface MatchScoreBreakdown {
  majorScore: number;       // 전공/학력 부합도 (0-100)
  skillsScore: number;      // 보유 기술 및 툴 매칭 (0-100)
  experienceScore: number;  // 실무/프로젝트 부합도 (0-100)
  interestScore: number;    // 관심 분야 일치도 (0-100)
  matchedSkills: string[];  // 일치한 핵심 역량
  missingSkills: string[];  // 보완/추가 필요 조건
}

export interface OpportunityItem {
  id: string;
  title: string;
  host: string;
  category: CategoryType;
  categoryLabel: string;
  thumbnail: string;
  deadline: string;         // YYYY-MM-DD
  status: 'active' | 'closed'; // 최신 유효성 상태
  sourceUrl: string;        // 검증된 원문 링크
  verified: boolean;        // 원문 검증 여부
  summary: string;
  matchScore: number;       // 종합 적합도 (0-100)
  matchBreakdown: MatchScoreBreakdown; // 산출 근거
  aiReason: string;         // 구체적 추천 이유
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
  interestCategories: {
    name: string;
    level: 'high' | 'medium' | 'low';
  }[];
  email: string;
  sns: {
    github: string;
    behance: string;
    artstation: string;
    instagram: string;
    linkedin: string;
  };
  emailSettings: {
    subscribed: boolean;
    frequency: 'weekly' | 'realtime';
    preventDuplicates: boolean;
  };
}

export interface EmailReportLog {
  id: string;
  sentAt: string;
  subject: string;
  recipient: string;
  status: 'sent' | 'pending' | 'failed';
  failureReason?: string;
  itemCount: number;
  includedOpportunityIds: string[]; // 중복 방지용 발송 아이템 목록
  previewSummary: string;
}

export interface ScoutActivityStep {
  name: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  detail: string;
  durationMs?: number;
}

export interface ScoutActivityLog {
  id: string;
  timestamp: string;
  triggeredBy: string;
  discoveredCount: number;
  steps: ScoutActivityStep[];
}
