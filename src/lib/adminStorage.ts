'use client';

import { SiteConfig, AuditLogItem, VersionSnapshot } from './adminTypes';

export const initialSiteConfig: SiteConfig = {
  version: 2,
  lastPublishedAt: '2026-12-04 14:30',
  lastPublishedBy: '백종현 (bhjbjh1@pusan.ac.kr)',
  theme: {
    primaryColor: '#005BAC',
    primaryName: 'PNU Blue (부산대학교 시그니처)',
    fontFamily: 'Inter',
    borderRadius: 'rounded-2xl',
    headerStyle: 'blur'
  },
  sections: {
    hero: {
      enabled: true,
      badge: '부산대학교 애니메이션 전공 · 캐릭터 디자이너 & AI 비주얼 디렉터 백종현',
      title: '작업물을 보여주는 포트폴리오에서,',
      highlightText: '새로운 기회를 능동적으로 탐색하는',
      subtitle: '부산대학교 애니메이션 전공 역량과 2D·AI 비주얼 제작 경험을 바탕으로, AI 에이전트가 캐릭터 공모전, 모션 그래픽 채용 및 프로젝트 기회를 24시간 능동적으로 탐색합니다.',
      ctaPrimaryText: '내 AI 대시보드 바로가기',
      ctaSecondaryText: '작업물 둘러보기',
      stats: [
        { label: '창작 프로젝트 전시', value: '18+' },
        { label: 'AI 수집 기회 및 공모전', value: '120+' },
        { label: '평균 역량 매칭 적합도', value: '95.0%' },
        { label: '주간 맞춤형 리포트', value: '매주 발송' }
      ]
    },
    about: {
      enabled: true,
      sectionTag: 'Profile & Creator Story',
      title: '창작자 소개',
      subtitle: '2D 애니메이션 감성과 최신 AI 미디어 기술의 융합을 탐구하는 디렉터 백종현입니다.',
      visionTitle: '창작 비전 및 포트폴리오 철학',
      visionDescription: '클립스튜디오, After Effects 기반의 정교한 2D 작화 및 모션 그래픽스 감각에 최신 생성형 AI 파이프라인을 결합하여, 시각적 깊이감과 독창적인 캐릭터 서사를 구현합니다.'
    },
    projects: {
      enabled: true,
      sectionTag: 'Featured Work & Gallery',
      title: '프로젝트 갤러리',
      subtitle: '캐릭터 디자인, 2D 애니메이션, 모션 그래픽 및 AI 미디어 콘텐츠 작업물입니다.'
    },
    skills: {
      enabled: true,
      sectionTag: 'Technical Expertise',
      title: '보유 기술 및 전문 툴킷',
      subtitle: '아이디어를 실제 완성도 높은 미디어로 구체화하는 핵심 테크 스택입니다.'
    },
    agent: {
      enabled: true,
      badge: 'Active Career Exploration Engine',
      title: 'AI 에이전트 서비스 안내',
      subtitle: '기존의 수동적 웹사이트를 벗어나, 창작에만 몰입할 수 있도록 AI 에이전트가 공모전과 기회를 찾아 연결합니다.'
    },
    contact: {
      enabled: true,
      sectionTag: 'Get in Touch',
      title: '프로젝트 및 협업 문의',
      subtitle: '캐릭터 디자인, 애니메이션 및 모션 그래픽 외주/협업 문의를 남겨주시면 빠르게 회신드립니다.',
      email: 'bhjbjh1@pusan.ac.kr'
    }
  },
  menus: [
    { id: 'm-1', label: '소개', href: '#about', enabled: true, order: 1 },
    { id: 'm-2', label: '프로젝트', href: '#projects', enabled: true, order: 2 },
    { id: 'm-3', label: '보유 기술', href: '#skills', enabled: true, order: 3 },
    { id: 'm-4', label: 'AI 에이전트', href: '#agent', enabled: true, order: 4 },
    { id: 'm-5', label: '연락처', href: '#contact', enabled: true, order: 5 },
  ]
};

const STORAGE_KEYS = {
  PUBLISHED_CONFIG: 'autofolio_config_published_v2',
  DRAFT_CONFIG: 'autofolio_config_draft_v2',
  VERSIONS: 'autofolio_config_versions_v2',
  AUDIT_LOGS: 'autofolio_audit_logs_v2',
  ADMIN_SESSION: 'autofolio_admin_session_v2'
};

export const AdminStorage = {
  getPublishedConfig(): SiteConfig {
    if (typeof window === 'undefined') return initialSiteConfig;
    const data = localStorage.getItem(STORAGE_KEYS.PUBLISHED_CONFIG);
    return data ? JSON.parse(data) : initialSiteConfig;
  },

  getDraftConfig(): SiteConfig {
    if (typeof window === 'undefined') return initialSiteConfig;
    const data = localStorage.getItem(STORAGE_KEYS.DRAFT_CONFIG);
    return data ? JSON.parse(data) : this.getPublishedConfig();
  },

  saveDraftConfig(config: SiteConfig): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.DRAFT_CONFIG, JSON.stringify(config));
  },

  hasUnpublishedChanges(): boolean {
    if (typeof window === 'undefined') return false;
    const published = JSON.stringify(this.getPublishedConfig());
    const draft = JSON.stringify(this.getDraftConfig());
    return published !== draft;
  },

  publishChanges(note: string = '관리자 콘텐츠 업데이트'): void {
    if (typeof window === 'undefined') return;
    const draft = this.getDraftConfig();
    const newVersion = draft.version + 1;
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const actor = this.getCurrentAdmin().name;

    const publishedConfig: SiteConfig = {
      ...draft,
      version: newVersion,
      lastPublishedAt: timestamp,
      lastPublishedBy: actor
    };

    localStorage.setItem(STORAGE_KEYS.PUBLISHED_CONFIG, JSON.stringify(publishedConfig));
    localStorage.setItem(STORAGE_KEYS.DRAFT_CONFIG, JSON.stringify(publishedConfig));

    const snapshot: VersionSnapshot = {
      id: `ver-${Date.now()}`,
      version: newVersion,
      config: publishedConfig,
      note,
      timestamp,
      author: actor
    };
    const versions = this.getVersions();
    localStorage.setItem(STORAGE_KEYS.VERSIONS, JSON.stringify([snapshot, ...versions]));
    this.addAuditLog('게시 승인 (Publish)', `버전 v${newVersion} 게시 완료: ${note}`);
  },

  getVersions(): VersionSnapshot[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.VERSIONS);
    return data ? JSON.parse(data) : [];
  },

  rollbackToVersion(versionId: string): boolean {
    const versions = this.getVersions();
    const target = versions.find(v => v.id === versionId);
    if (!target) return false;

    localStorage.setItem(STORAGE_KEYS.PUBLISHED_CONFIG, JSON.stringify(target.config));
    localStorage.setItem(STORAGE_KEYS.DRAFT_CONFIG, JSON.stringify(target.config));
    this.addAuditLog('버전 복원 (Rollback)', `버전 v${target.version} (${target.note})으로 복원되었습니다.`);
    return true;
  },

  getAuditLogs(): AuditLogItem[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    return data ? JSON.parse(data) : [
      {
        id: 'log-1',
        action: '시스템 초기화',
        actor: '백종현 (관리자)',
        details: 'AUTO FOLIO 부산대학교(PNU) 에디션 초기 설정 완료',
        timestamp: '2026-12-04 14:30'
      }
    ];
  },

  addAuditLog(action: string, details: string): void {
    const logs = this.getAuditLogs();
    const newLog: AuditLogItem = {
      id: `log-${Date.now()}`,
      action,
      actor: this.getCurrentAdmin().name,
      details,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify([newLog, ...logs]));
  },

  getCurrentAdmin() {
    if (typeof window === 'undefined') return { email: 'bhjbjh1@pusan.ac.kr', name: '백종현 (관리자)', role: 'super_admin' };
    const session = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    return session ? JSON.parse(session) : { email: 'bhjbjh1@pusan.ac.kr', name: '백종현 (관리자)', role: 'super_admin' };
  },

  loginAdmin(email: string, role: 'super_admin' | 'editor' = 'super_admin') {
    const admin = { email, name: '백종현 (관리자)', role };
    localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(admin));
    this.addAuditLog('관리자 로그인', `${admin.name} (${email}) 접속`);
  },

  logoutAdmin() {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
  }
};
