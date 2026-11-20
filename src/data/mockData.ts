import { ProjectItem, OpportunityItem, UserProfile, EmailReportLog, ScoutActivityLog } from '@/lib/types';

export const initialProfile: UserProfile = {
  name: '백종현',
  engName: 'Jong Hyeon Back',
  headline: '캐릭터 디자이너 & AI 비주얼 디렉터',
  major: '부산대학교 애니메이션 전공',
  education: '부산대학교 예술대학 애니메이션전공 (학사 재학) / 부산대학교 AI융합교육원 SW 디자인 조교',
  experienceYears: 3,
  skills: {
    design: ['클립스튜디오 페인트 EX', 'Photoshop', '일러스트레이터', '캐릭터 턴어라운드 원화'],
    video: ['After Effects', '프리미어 프로', '키네마스터 프로', '스피드 그래프 모션'],
    animation: ['2D 디지털 드로잉 애니메이션', '컷아웃 퍼핏 애니메이션', '모션 인포그래픽'],
    ai: ['Midjourney v6', 'Stable Diffusion / ComfyUI', '생성형 비디오 프롬프트', 'OpenAI API']
  },
  targetRoles: ['캐릭터 IP 디자이너', '2D 모션 그래픽 아티스트', '애니메이션 콘셉트 아티스트', 'AI 미디어 콘텐츠 디렉터'],
  interestCategories: [
    { name: '캐릭터 디자인 공모전', level: 'high' },
    { name: '단편 2D 애니메이션 제작', level: 'high' },
    { name: '모션 그래픽 외주 프로젝트', level: 'high' },
    { name: '부산/경남 지역 문화콘텐츠 지원사업', level: 'medium' },
    { name: '생성형 AI 융합 미디어아트', level: 'high' }
  ],
  email: 'bhjbjh1@pusan.ac.kr',
  sns: {
    github: 'https://github.com/backjonghyeon',
    behance: 'https://behance.net',
    artstation: 'https://artstation.com',
    instagram: 'https://instagram.com/_100ryong',
    linkedin: 'https://linkedin.com'
  },
  emailSettings: {
    subscribed: true,
    frequency: 'weekly',
    preventDuplicates: true
  }
};

export const initialProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: '천년의 숲: 수호신 오리지널 캐릭터 IP & 애니메이션',
    category: 'character',
    categoryLabel: '캐릭터 디자인',
    period: '2024.03 - 2024.06',
    teamSize: '3인 팀 프로젝트 (역할 비중: 65%)',
    role: '오리지널 세계관 기획, 캐릭터 4종 턴어라운드 원화, 클립스튜디오 작화 및 컷아웃 모션 총괄',
    tools: ['클립스튜디오 EX', 'Photoshop', 'After Effects'],
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200&auto=format&fit=crop&q=80'
    ],
    summary: '한국 전통 설화 속 동물 정령을 현대적 캐릭터 디자인으로 재해석한 오리지널 IP 4종 및 2D 파일럿 트레일러.',
    process: {
      background: '한국적 설화 모티프가 글로벌 애니메이션 시장에서도 통할 수 있는 독창적인 캐릭터 브랜드를 구축하고자 기획되었습니다.',
      planning: '호랑이, 해태, 구미호, 두루미를 모티프로 50여 종의 콘셉트 러프 스케치 및 무드보드를 수립하였습니다.',
      design: '클립스튜디오 EX를 활용하여 정면, 측면, 후면 턴어라운드 시트와 감정 표정 16종 바리에이션을 엄격한 비율로 제도했습니다.',
      production: 'Photoshop에서 관절 부위별 레이어를 세밀하게 슬라이싱한 뒤, After Effects 퍼핏 툴과 듀익(Duik) 리깅을 통해 역동적인 컷아웃 애니메이션을 연출했습니다.',
      troubleshooting: '고해상도 비트맵 레이어 확대 시 외곽선 안티앨리어싱이 깨지는 현상이 발생하여, 원화 선화를 벡터 레이어로 변환 후 SVG 임포트 파이프라인을 구축해 4K 디스플레이에서도 칼날 같은 선명도를 유지하도록 해결했습니다.',
      outcome: '대학 연합 미디어 아트 페스티벌 캐릭터 부문 우수작 선정 및 오프라인 전시회 굿즈 4종 완판을 달성했습니다.'
    },
    metrics: '대학 연합 미디어 아트 페스티벌 우수상 / 캐릭터 굿즈 펀딩 달성'
  },
  {
    id: 'proj-2',
    title: '신세계: 부산대 AI융합교육원 교육 홍보 모션 인포그래픽',
    category: 'motion',
    categoryLabel: '모션 그래픽',
    period: '2024.07 - 2024.08',
    teamSize: '개인 단독 프로젝트 (100%)',
    role: '기획, 일러스트레이터 벡터 에셋 디자인, After Effects 키프레임 애니메이션, 사운드 믹싱',
    tools: ['After Effects', '일러스트레이터', '프리미어 프로'],
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80'
    ],
    summary: '부산대학교 학생들의 SW·AI 융합 교육 참여를 독려하기 위해 제작된 60초 감각적 타이포그래피 모션 영상.',
    process: {
      background: '추상적이고 어렵게 느껴지는 인공지능/소프트웨어 교육 커리큘럼을 비전공자 학생들도 쉽게 이해하고 흥미를 느끼도록 시각화하는 것이 목표였습니다.',
      planning: '교육원의 3대 핵심 가치(혁신, 융합, 성장)를 도출하고 16씬 타임라인 스토리보드를 작성했습니다.',
      design: '일러스트레이터에서 기하학적 도형과 아이콘 시스템을 100% 벡터로 설계하여 모션 변형(Morphing)에 최적화했습니다.',
      production: 'After Effects 스피드 그래프 이징(Easing)을 극한으로 조율하여 타이포그래피가 리듬감 있게 튀어 오르는 바운스 및 트랜지션을 구현했습니다.',
      troubleshooting: '모바일 세로형 쇼츠(9:16)와 데스크톱 가로형(16:9)에서 텍스트 시인성이 달라지는 문제를 해결하기 위해, After Effects 반응형 디자인 레이아웃 가이드를 사전 설계하여 원 소스 멀티 유즈를 실현했습니다.',
      outcome: '부산대학교 AI융합교육원 공식 유튜브 및 학내 디지털 사이니지에 정식 송출되어 수강 신청률 전년 대비 38% 상승을 견인했습니다.'
    },
    metrics: '교육원 공식 홍보 영상 채택 / 수강 신청 유입률 38% 상승'
  },
  {
    id: 'proj-3',
    title: 'ECHO: 생성형 AI & 2D 수작업 하이브리드 비주얼 아트',
    category: 'ai',
    categoryLabel: 'AI 콘텐츠',
    period: '2024.09 - 2024.11',
    teamSize: '개인 단독 프로젝트 (100%)',
    role: 'Midjourney/ComfyUI 프롬프트 엔지니어링, 클립스튜디오 2D 리터칭, 프리미어 프로 영상 편집',
    tools: ['Midjourney v6', '클립스튜디오', '프리미어 프로', '키네마스터 프로'],
    thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&auto=format&fit=crop&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1200&auto=format&fit=crop&q=80'
    ],
    summary: '생성형 AI의 몽환적인 텍스처 배경 위에 수작업 2D 캐릭터 드로잉을 합성한 감각적인 하이브리드 단편 아트 필름.',
    process: {
      background: 'AI를 단순한 이미지 생성이 아닌, 창작자의 수작업 작화와 공존시키는 차세대 미디어아트 파이프라인을 실험하고자 제작했습니다.',
      planning: '시간과 기억의 파편을 상징하는 시각 시퀀스를 콘티로 구체화했습니다.',
      design: 'Midjourney 일관성 시드 제어로 배경 비주얼을 생성하고, 주요 캐릭터는 클립스튜디오에서 프레임 바이 프레임으로 드로잉했습니다.',
      production: '프리미어 프로에서 루미트리 컬러 그레이딩으로 실사와 애니메이션의 톤을 일치시키고 모바일 컷 편집 리듬을 테스트했습니다.',
      troubleshooting: 'AI 배경의 복잡한 노이즈와 2D 평면 캐릭터 사이의 이질감을 극복하기 위해, 블러 뎁스 맵(Depth Map)을 추출하여 포커스 심도 효과와 빛 번짐(Bloom) 쉐이더를 적용해 자연스러운 공간감을 연출했습니다.',
      outcome: 'SNS(Instagram @_100ryong) 릴스 업로드 3일 만에 조회수 5만 회를 돌파하며 창작자 협업 러브콜을 받았습니다.'
    },
    metrics: 'Instagram 누적 조회수 5만 회 돌파 / 글로벌 크리에이터 협업 유치'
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
    deadline: '2025-04-30',
    status: 'active',
    sourceUrl: 'https://www.kocca.kr',
    verified: true,
    summary: '웹툰, 애니메이션 및 굿즈 사업화가 가능한 만 34세 이하 청년 창작 캐릭터 IP 발굴 공모전. 총 상금 5,000만원 및 1:1 전담 멘토링 지원.',
    matchScore: 98,
    matchBreakdown: {
      majorScore: 100,
      skillsScore: 97,
      experienceScore: 96,
      interestScore: 99,
      matchedSkills: ['클립스튜디오 턴어라운드 원화', '캐릭터 IP 기획', 'Photoshop 제도', '세계관 설정'],
      missingSkills: ['3D 피규어 모델링 에셋 (우대사항)']
    },
    aiReason: '백종현 디렉터님의 부산대학교 애니메이션 전공 및 클립스튜디오 기반 "천년의 숲" 4종 턴어라운드 원화 포트폴리오가 출품 규격 요건과 98% 정확히 일치하여 수상이 가장 유력합니다.',
    tags: ['콘진원', '캐릭터IP', '상금 5천만원', '멘토링지원', '검증완료'],
    isBookmarked: true,
    discoveredAt: '2025-01-15'
  },
  {
    id: 'opp-2',
    title: '2025 BIPA 청년 크리에이터 2D 애니메이션 제작 지원사업',
    host: '부산정보산업진흥원 (BIPA)',
    category: 'contests',
    categoryLabel: '지원 사업',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    deadline: '2025-03-25',
    status: 'active',
    sourceUrl: 'https://www.busanit.or.kr',
    verified: true,
    summary: '부산 지역 대학생 및 청년 창작자의 독립 애니메이션 단편 제작 지원금 편당 최대 2,500만원 지원 및 부산국제애니메이션 영화제 특별 상영 연계.',
    matchScore: 99,
    matchBreakdown: {
      majorScore: 100,
      skillsScore: 98,
      experienceScore: 99,
      interestScore: 100,
      matchedSkills: ['부산 소재 대학 애니메이션 전공', '2D 컷아웃 애니메이션', 'After Effects', '기획서 작성'],
      missingSkills: ['사운드 외주 마스터링 파트너십']
    },
    aiReason: '부산대학교 재학생 조건과 애니메이션 전공 요건을 100% 충족하며, 부산대 AI융합교육원 조교로서의 공공 프로젝트 신뢰도가 서류 심사에서 강력한 가산점을 부여받습니다.',
    tags: ['부산정보산업진흥원', '제작지원 2500만', '부산소재', '영화제상영', '검증완료'],
    isBookmarked: true,
    discoveredAt: '2025-01-14'
  },
  {
    id: 'opp-3',
    title: '애니메이션 스튜디오 2D 모션/이펙트 아티스트 채용',
    host: '로커스(LOCUS) / 레드슈즈 프로덕션',
    category: 'jobs',
    categoryLabel: '스튜디오 채용',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
    deadline: '2025-05-31',
    status: 'active',
    sourceUrl: 'https://www.wanted.co.kr',
    verified: true,
    summary: '국내 최고 수준의 극장판 애니메이션 및 시네마틱 컷의 2D 이펙트와 모션 그래픽스 합성(Compositing)을 담당할 인재 채용.',
    matchScore: 95,
    matchBreakdown: {
      majorScore: 95,
      skillsScore: 96,
      experienceScore: 93,
      interestScore: 96,
      matchedSkills: ['After Effects', '프리미어 프로', '2D 모션 타이밍', '클립스튜디오 작화 감각'],
      missingSkills: ['Nuke 합성 경험 (입사 후 교육 지원)']
    },
    aiReason: 'After Effects 스피드 그래프 조율 숙련도와 클립스튜디오 작화 능력이 필수 요건 4개 중 4개를 만족하여, 신입/주니어 포지션 서류 통과 가능성이 매우 높습니다.',
    tags: ['정규직', '서울/원격혼합', 'After Effects', '극장판애니', '검증완료'],
    isBookmarked: false,
    discoveredAt: '2025-01-12'
  },
  {
    id: 'opp-4',
    title: '2025 BIAF 부천국제애니메이션페스티벌 학생 경쟁 부문 출품',
    host: 'BIAF 조직위원회',
    category: 'events',
    categoryLabel: '영화제 출품',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80',
    deadline: '2025-06-30',
    status: 'active',
    sourceUrl: 'https://biaf.or.kr',
    verified: true,
    summary: '아카데미 공식 지정 아시아 대표 애니메이션 영화제. 국내외 대학생 및 대학원생 졸업작품·단편 창작 애니메이션 출품 공모.',
    matchScore: 94,
    matchBreakdown: {
      majorScore: 100,
      skillsScore: 94,
      experienceScore: 92,
      interestScore: 95,
      matchedSkills: ['단편 2D 애니메이션', '오리지널 서사', '사운드 믹싱', 'HD/4K 마스터본'],
      missingSkills: ['영문 자막(SDR) 파일 준비 필요']
    },
    aiReason: '졸업 작품 및 독립 창작 애니메이션을 아카데미 공인 국제 영화제에 공식 등재함으로써 향후 스튜디오 취업 및 글로벌 포트폴리오 공신력을 비약적으로 높일 수 있습니다.',
    tags: ['BIAF', '국제영화제', '학생경쟁', '아카데미인증', '검증완료'],
    isBookmarked: false,
    discoveredAt: '2025-01-10'
  }
];

export const initialEmailLogs: EmailReportLog[] = [
  {
    id: 'rep-1',
    sentAt: '2025-01-13 09:00',
    subject: '[AUTO FOLIO] 1월 3주차 백종현 디렉터님 맞춤 AI 커리어 리포트 (추천 4건)',
    recipient: 'bhjbjh1@pusan.ac.kr',
    status: 'sent',
    itemCount: 4,
    includedOpportunityIds: ['opp-1', 'opp-2', 'opp-3', 'opp-4'],
    previewSummary: '청년 창작 캐릭터 IP 공모전(상금 5천만), BIPA 애니 제작지원(2500만), 로커스 2D 모션 채용 정보가 포함되었습니다.'
  }
];

export const initialScoutLogs: ScoutActivityLog[] = [
  {
    id: 'scout-init',
    timestamp: '2025-01-15 14:30',
    triggeredBy: '백종현 디렉터 (수동 즉시 탐색)',
    discoveredCount: 4,
    steps: [
      { name: '사용자 프로필 & 핵심 키워드 로드', status: 'completed', detail: '부산대 애니메이션, 클립스튜디오, After Effects 등 6개 역량 분석 완료', durationMs: 120 },
      { name: '외부 공공기관 & 채용 플랫폼 크롤링', status: 'completed', detail: '콘진원, BIPA, 원티드 등 4개 타깃 플랫폼 스카우팅', durationMs: 450 },
      { name: '마감일 유효성 & 원문 URL 검증', status: 'completed', detail: '2025년 마감 공고 4건 유효 판정 (만료 공고 2건 자동 배제)', durationMs: 280 },
      { name: '과거 발송 내역 대조 및 중복 제거', status: 'completed', detail: '신규 고유 공고 4건 식별', durationMs: 90 },
      { name: 'OpenAI 역량 매칭 점수 & 추천 사유 산출', status: 'completed', detail: '전공, 스택, 경력 4개 항목 적합도 평가 (평균 96.5% 일치)', durationMs: 680 },
      { name: '데이터베이스 저장 & 피드 반영', status: 'completed', detail: '로컬/클라우드 스토리지 동기화 완료', durationMs: 110 }
    ]
  }
];
