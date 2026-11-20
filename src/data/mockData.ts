import { ProjectItem, OpportunityItem, UserProfile, EmailReportLog } from '@/lib/types';

export const initialProfile: UserProfile = {
  name: '백종현',
  engName: 'Jong Hyeon Back',
  headline: '캐릭터 디자이너 & AI 비주얼 디렉터',
  major: '부산대학교 애니메이션 전공',
  education: '부산대학교 예술대학 애니메이션전공 재학 / 부산대학교 AI융합교육원 SW 디자인 조교',
  experienceYears: 3,
  skills: {
    design: ['Photoshop', '일러스트레이터', '클립스튜디오'],
    video: ['After Effects', '프리미어 프로', '키네마스터 프로'],
    animation: ['2D 디지털 애니메이션', '클립스튜디오 페인트 EX', '모션 그래픽스'],
    ai: ['Midjourney', 'Stable Diffusion', '생성형 비디오 프롬프트', 'OpenAI API']
  },
  targetRoles: ['캐릭터 IP 디자이너', '2D/3D 애니메이터', 'AI 비주얼 콘텐츠 디렉터', '모션 그래픽 아티스트'],
  interestCategories: ['캐릭터 디자인 공모전', '단편 2D/3D 애니메이션 제작', 'AI 융합 미디어 콘텐츠', '콘텐츠 IP 기획'],
  email: 'bhjbjh1@pusan.ac.kr',
  sns: {
    github: 'https://github.com/backjonghyeon',
    behance: 'https://behance.net',
    artstation: 'https://artstation.com',
    instagram: 'https://instagram.com/_100ryong',
    linkedin: 'https://linkedin.com'
  }
};

export const initialProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: '천년의 숲: 수호신 오리지널 캐릭터 IP & 애니메이션',
    category: 'character',
    categoryLabel: '캐릭터 디자인',
    period: '2024.03 - 2024.06',
    role: '세계관 기획, 캐릭터 원화 시트, 클립스튜디오 디지털 드로잉 및 모션 연출',
    tools: ['클립스튜디오', 'Photoshop', 'After Effects'],
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200&auto=format&fit=crop&q=80'
    ],
    summary: '한국 전통 설화 속 동물 요소를 현대적 감성으로 재해석한 캐릭터 4종의 디자인 및 단편 트레일러.',
    process: {
      planning: '부산대학교 애니메이션 실습 과제 및 독립 IP 론칭을 위한 무드보드와 콘셉트 시트 제작',
      design: '클립스튜디오 EX를 활용한 턴어라운드(정면/측면/후면) 및 표정 12종 시트 완성',
      production: 'Photoshop 레이어 분리 및 After Effects 퍼핏 툴을 활용한 2D 컷아웃 모션 애니메이션',
      outcome: '단편 애니메이션 페스티벌 학생 부문 출품 및 온라인 전시 진행'
    },
    metrics: '대학 연합 미디어 아트 페스티벌 우수작 선정'
  },
  {
    id: 'proj-2',
    title: '신세계: 부산대 AI융합교육원 교육 홍보 모션 그래픽',
    category: 'motion',
    categoryLabel: '모션 그래픽',
    period: '2024.07 - 2024.08',
    role: '모션 디자인 조교 총괄, 스토리보드, After Effects 모션 그래픽 제작',
    tools: ['After Effects', '일러스트레이터', '프리미어 프로'],
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80'
    ],
    summary: 'SW·AI 교육 참여 학생들을 위한 직관적인 인포그래픽 및 60초 티저 홍보 영상.',
    process: {
      planning: '교육원 핵심 커리큘럼(AI, SW, 디자인) 분석 및 16씬 스토리보드 작성',
      design: '일러스트레이터 벡터 그래픽 에셋 디자인 및 아이콘 시스템 구축',
      production: 'After Effects 이징 및 스피드 그래프 미세 조정을 통한 감각적인 키프레임 애니메이션',
      outcome: '교육원 공식 채널 게시 및 신입생 수강 신청 홍보 활용'
    },
    metrics: '교육원 홍보 영상 공식 채택'
  },
  {
    id: 'proj-3',
    title: 'ECHO: 생성형 AI & 2D 하이브리드 단편 영상',
    category: 'ai',
    categoryLabel: 'AI 콘텐츠',
    period: '2024.09 - 2024.11',
    role: '총괄 디렉팅, AI 이미지 생성 및 클립스튜디오 리터칭, 프리미어 프로 영상 편집',
    tools: ['Midjourney', '클립스튜디오', '프리미어 프로', 'After Effects'],
    thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&auto=format&fit=crop&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1200&auto=format&fit=crop&q=80'
    ],
    summary: 'AI 생성 이미지의 독창적 질감 위에 수작업 2D 애니메이션을 합성한 감각적인 아트 필름.',
    process: {
      planning: '사운드 트랙 분석 및 비트에 맞춘 비주얼 라이징 시퀀스 기획',
      design: '프롬프트 제어를 통한 일관된 톤앤매너 생성 및 클립스튜디오 프레임 바이 프레임 드로잉',
      production: '프리미어 프로 컷 편집, 색보정 및 키네마스터 프로 모바일 트랜지션 테스트',
      outcome: 'SNS 누적 조회수 5만 회 및 크리에이터 협업 문의 유치'
    },
    metrics: 'Instagram @_100ryong 화제 영상'
  }
];

export const initialOpportunities: OpportunityItem[] = [
  {
    id: 'opp-1',
    title: '2025 대한민국 청년 창작 캐릭터 IP 공모전',
    host: '한국콘텐츠진흥원 (KOCCA)',
    category: 'contests',
    categoryLabel: '공모전',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    deadline: '2025-01-20',
    sourceUrl: 'https://kocca.kr',
    summary: '차세대 애니메이션 및 굿즈 사업화가 가능한 창작 캐릭터 IP 발굴 공모전. 총 상금 3,000만원 및 멘토링 지원.',
    matchScore: 98,
    aiReason: '백종현 디렉터님의 클립스튜디오 기반 캐릭터 턴어라운드 원화 및 천년의 숲 프로젝트 역량과 98% 일치하여 최우선 출품을 추천합니다.',
    tags: ['캐릭터 IP', '클립스튜디오', '상금 3천만원', '콘진원'],
    isBookmarked: true,
    discoveredAt: '2024-11-20'
  },
  {
    id: 'opp-2',
    title: '애니메이션 스튜디오 2D 모션/이펙트 아티스트 채용',
    host: '스튜디오 뿌리 / 로커스',
    category: 'jobs',
    categoryLabel: '채용 정보',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
    deadline: '2024-12-31',
    sourceUrl: 'https://example.com/jobs/anim',
    summary: '글로벌 게임 시네마틱 및 2D 애니메이션 컷 제작, After Effects 모션 그래픽스 담당자 채용.',
    matchScore: 95,
    aiReason: '부산대 애니메이션 전공 배경 및 After Effects, 프리미어 프로 영상 편집 숙련도가 필수 자격 요건과 정확히 부합합니다.',
    tags: ['애니메이션', 'After Effects', '정규직/인턴', '스튜디오'],
    isBookmarked: false,
    discoveredAt: '2024-11-19'
  },
  {
    id: 'opp-3',
    title: 'AI 융합 교육 콘텐츠 인터랙티브 영상 디자인 외주',
    host: '에듀테크 이노베이션 랩',
    category: 'projects',
    categoryLabel: '프로젝트',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    deadline: '2024-12-15',
    sourceUrl: 'https://example.com/project/edu',
    summary: '초·중·고 SW 및 AI 교육용 숏폼 모션 그래픽 및 인터랙티브 영상 5편 제작. 프리미어/애프터이펙트 제작.',
    matchScore: 97,
    aiReason: '부산대학교 AI융합교육원 SW 디자인 조교 활동 이력과 직접 연계되어 클라이언트 신뢰도가 가장 높게 평가됩니다.',
    tags: ['외주 계약', 'SW디자인', '모션그래픽', '부산/원격'],
    isBookmarked: true,
    discoveredAt: '2024-11-18'
  },
  {
    id: 'opp-4',
    title: '2025 BIAF 부천국제애니메이션페스티벌 단편 경쟁 출품',
    host: 'BIAF 조직위원회',
    category: 'events',
    categoryLabel: '교육·행사',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80',
    deadline: '2025-06-30',
    sourceUrl: 'https://biaf.or.kr',
    summary: '아카데미 공식 지정 아시아 대표 애니메이션 영화제 학생 및 단편 부문 출품 접수.',
    matchScore: 93,
    aiReason: '창작 단편 애니메이션 작품을 글로벌 영화제에 출품하여 커리어 레퍼런스를 극대화할 수 있는 기회입니다.',
    tags: ['국제영화제', '단편애니메이션', '학생경쟁', '아카데미'],
    isBookmarked: false,
    discoveredAt: '2024-11-17'
  }
];

export const initialEmailLogs: EmailReportLog[] = [
  {
    id: 'rep-1',
    sentAt: '2024-11-18 09:00',
    subject: '[AUTO FOLIO] 11월 3주차 백종현 디렉터님 맞춤 AI 커리어 리포트 (추천 4건)',
    recipient: 'bhjbjh1@pusan.ac.kr',
    status: 'sent',
    itemCount: 4,
    previewSummary: '청년 창작 캐릭터 IP 공모전(상금 3천만), 2D 모션 아티스트 채용 및 AI 융합 교육 영상 프로젝트가 포함되었습니다.'
  }
];
