export interface ThemeConfig {
  primaryColor: string;
  primaryName: string;
  fontFamily: 'Inter' | 'Pretendard' | 'Poppins' | 'Roboto';
  borderRadius: 'rounded-lg' | 'rounded-xl' | 'rounded-2xl';
  headerStyle: 'blur' | 'solid' | 'transparent';
}

export interface SectionContentConfig {
  hero: {
    enabled: boolean;
    badge: string;
    title: string;
    highlightText: string;
    subtitle: string;
    ctaPrimaryText: string;
    ctaSecondaryText: string;
    stats: { label: string; value: string }[];
  };
  about: {
    enabled: boolean;
    sectionTag: string;
    title: string;
    subtitle: string;
    visionTitle: string;
    visionDescription: string;
  };
  projects: {
    enabled: boolean;
    sectionTag: string;
    title: string;
    subtitle: string;
  };
  skills: {
    enabled: boolean;
    sectionTag: string;
    title: string;
    subtitle: string;
  };
  agent: {
    enabled: boolean;
    badge: string;
    title: string;
    subtitle: string;
  };
  contact: {
    enabled: boolean;
    sectionTag: string;
    title: string;
    subtitle: string;
    email: string;
  };
}

export interface MenuItemConfig {
  id: string;
  label: string;
  href: string;
  enabled: boolean;
  order: number;
}

export interface SiteConfig {
  version: number;
  lastPublishedAt: string;
  lastPublishedBy: string;
  theme: ThemeConfig;
  sections: SectionContentConfig;
  menus: MenuItemConfig[];
}

export interface AuditLogItem {
  id: string;
  action: string;
  actor: string;
  details: string;
  timestamp: string;
}

export interface VersionSnapshot {
  id: string;
  version: number;
  config: SiteConfig;
  note: string;
  timestamp: string;
  author: string;
}
