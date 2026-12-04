import { ProjectItem, OpportunityItem, UserProfile, EmailReportLog, ScoutActivityLog } from '@/lib/types';

export const initialProfile: UserProfile = {
  name: '백종현',
  engName: 'Jong Hyeon Back',
  headline: '캐릭터 디자이너 & AI 비주얼 디렉터',
  major: '부산대학교 애니메이션 전공',
  education: '부산대학교 예술대학 애니메이션전공 (학사 재학)',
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
    title: '신용보증재단중앙회 신규 캐릭터 디자인 공모전',
    host: '신용보증재단중앙회',
    category: 'contests',
    categoryLabel: '캐릭터 공모전',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    deadline: '2026-12-14',
    status: 'active',
    sourceUrl: 'https://www.wevity.com/?c=find&s=1&gbn=view&ix=112609',
    verified: true,
    summary: '기관의 비전과 소상공인 지원 가치를 담은 신규 대표 캐릭터 디자인(정면·측면·후면 턴어라운드 및 표정·동작 응용 3종), 네이밍·스토리텔링 공모. 총 상금 400만 원(대상 200만 원), 생성형 AI 활용 출품 가능.',
    matchScore: 98,
    matchBreakdown: {
      majorScore: 100,
      skillsScore: 98,
      experienceScore: 96,
      interestScore: 98,
      matchedSkills: ['캐릭터 턴어라운드 원화', '클립스튜디오 EX', 'Photoshop / 일러스트레이터', '생성형 AI 활용'],
      missingSkills: ['원본 편집 파일(.ai, .psd) 패키징 준비']
    },
    aiReason: '출품 규격이 정면·측면·후면 턴어라운드와 표정·동작 3종으로 구성되어 있어, 백종현 디렉터님의 "천년의 숲" 턴어라운드 시트 제작 역량과 가장 직접적으로 맞닿아 있는 현재 접수 중인 공모전입니다.',
    tags: ['캐릭터디자인', '턴어라운드', '총상금400만', 'AI활용가능', '접수중'],
    isBookmarked: true,
    discoveredAt: '2026-12-04'
  },
  {
    id: 'opp-2',
    title: 'AI게임·아트 페스타 2026 WINTER 대학생 디지털아트 공모전 with NC AI',
    host: 'AI게임·아트 페스타 조직위원회 · NC AI',
    category: 'contests',
    categoryLabel: '대학생 공모전',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    deadline: '2026-12-13',
    status: 'active',
    sourceUrl: 'https://www.xstage.co/ko/contest/af26w',
    verified: true,
    summary: '국내외 대학 재·휴학생 대상 디지털아트 공모전(콘셉트 아트, 디지털 일러스트레이션, 3D 렌더링). AI 부문과 비인공지능(Non-AI) 부문 구분 접수, 특선 이상 VARCO 3D 크레딧 및 본상 상금 수여.',
    matchScore: 97,
    matchBreakdown: {
      majorScore: 100,
      skillsScore: 96,
      experienceScore: 95,
      interestScore: 98,
      matchedSkills: ['부산대 재학생 응모자격', '디지털 일러스트', '생성형 AI 하이브리드', '콘셉트 아트'],
      missingSkills: ['A2 세로형(CMYK 200ppi) 인쇄 규격 변환']
    },
    aiReason: '부산대학교 학사 재학생 자격을 충족하며, AI 부문과 순수 드로잉 부문을 모두 소화할 수 있는 디렉터님의 "ECHO" 하이브리드 비주얼 아트 역량이 심사 기준에서 높은 경쟁력을 갖습니다.',
    tags: ['대학생전용', 'NCAI', '디지털아트', 'AI·NonAI부문', '접수중'],
    isBookmarked: true,
    discoveredAt: '2026-12-04'
  },
  {
    id: 'opp-3',
    title: 'VIVID RE:PLAY 6개 IP로 만드는 AI 영상 공모전',
    host: '(주)아캐인 · VIVID',
    category: 'contests',
    categoryLabel: 'AI 영상 공모전',
    thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&auto=format&fit=crop&q=80',
    deadline: '2026-12-13',
    status: 'active',
    sourceUrl: 'https://www.wevity.com/?c=find&s=1&gbn=view&ix=112343',
    verified: true,
    summary: '제공되는 6개 캐릭터/웹툰 IP(리트와 메트, 패트와 매트, 럭키짱 등)와 IP별 미션을 바탕으로 AI를 활용한 30~120초 창작 영상(16:9 HD 이상) 공모. 총 상금 2,000만 원(1등 500만 원).',
    matchScore: 96,
    matchBreakdown: {
      majorScore: 96,
      skillsScore: 97,
      experienceScore: 94,
      interestScore: 97,
      matchedSkills: ['생성형 비디오 프롬프트', '캐릭터 IP 해석력', '프리미어 프로 편집', '연출 스토리보드'],
      missingSkills: ['VIVID 플랫폼 내 IP별 제작 가이드 확인']
    },
    aiReason: '원작 및 캐릭터 이해도(30점)와 연출·창의성(30점) 비중이 60%에 달해, 애니메이션 전공 기반의 스토리보드 연출력과 생성형 AI 영상 워크플로우를 결합하기에 최적입니다.',
    tags: ['AI영상', '캐릭터IP', '총상금2천만', '1등500만', '접수중'],
    isBookmarked: false,
    discoveredAt: '2026-12-04'
  },
  {
    id: 'opp-4',
    title: '상상초월 무비대작전 - 제1회 RAYPLE AI 콘텐츠 공모전',
    host: '(주)님에이아이 (레이플 RAYPLE)',
    category: 'contests',
    categoryLabel: 'AI 애니메이션',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    deadline: '2026-12-15',
    status: 'active',
    sourceUrl: 'https://rayple.ai/contest',
    verified: true,
    summary: '사극·액션·코미디 등 이야기가 담긴 AI 영상 콘텐츠(실사풍·애니메이션풍 제한 없음) 공모. 전체 러닝타임 50% 이상 생성형 AI 활용, 온라인 상영관 정식 상영 및 흥행 수익 보상 연계.',
    matchScore: 95,
    matchBreakdown: {
      majorScore: 96,
      skillsScore: 95,
      experienceScore: 93,
      interestScore: 96,
      matchedSkills: ['애니메이션풍 AI 영상', 'Midjourney / ComfyUI', 'After Effects 합성', '서사 기획'],
      missingSkills: ['장르(사극·액션·코미디 중 1개) 요소 결합']
    },
    aiReason: '애니메이션풍 출품을 공식 지원하고 타 공모전 출품작 중복 지원도 가능하여, 기존 AI·2D 하이브리드 영상 파이프라인을 확장 출품하기 유리합니다.',
    tags: ['AI애니메이션', 'RAYPLE', '1등100만', '온라인상영', '접수중'],
    isBookmarked: false,
    discoveredAt: '2026-12-04'
  },
  {
    id: 'opp-5',
    title: '한국벤처투자 스타트업에 날개를 대국민 AI 영상 공모전',
    host: '한국벤처투자 (KVIC)',
    category: 'contests',
    categoryLabel: '공공 AI 영상',
    thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&auto=format&fit=crop&q=80',
    deadline: '2026-12-29',
    status: 'active',
    sourceUrl: 'https://www.kvic.or.kr/notice/kvic-notice/other-notice?pageNo=1&searchType=all&searchWord=&id=5251',
    verified: true,
    summary: '생성형 AI로 제작한 1분 내외 세로형(9:16, 1080×1920 이상) 영상으로 모태펀드·벤처투자 및 지역성장 가치를 전달하는 대국민 공모전. 총 상금 500만 원(대상 100만 원).',
    matchScore: 94,
    matchBreakdown: {
      majorScore: 92,
      skillsScore: 96,
      experienceScore: 93,
      interestScore: 95,
      matchedSkills: ['9:16 숏폼 모션 제작', 'After Effects / 프리미어', '생성형 AI 비디오', '인포그래픽 시각화'],
      missingSkills: ['한국벤처투자 CI 및 AI 활용 문구 3초 이상 삽입']
    },
    aiReason: '세로형 1분 숏폼 모션 및 타이포그래피 연출 역량과 생성형 AI 영상 제작 능력을 결합해 공공기관 공모전 수상 실적을 쌓을 수 있는 좋은 기회입니다.',
    tags: ['한국벤처투자', 'AI영상', '9:16숏폼', '총상금500만', '접수중'],
    isBookmarked: false,
    discoveredAt: '2026-12-04'
  },
  {
    id: 'opp-6',
    title: 'WCF 부산관광 콘텐츠 공모전 (Dear Busan)',
    host: '부산광역시',
    category: 'events',
    categoryLabel: '부산 지역 공모',
    thumbnail: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=600&auto=format&fit=crop&q=80',
    deadline: '2027-01-31',
    status: 'active',
    sourceUrl: 'https://www.wevity.com/?c=find&s=1&gbn=view&ix=112597',
    verified: true,
    summary: '부산의 미식·야간관광·해양레저·축제 등을 주제로 제작한 부산관광 영상 콘텐츠를 인스타그램(@wcfbusan) 태그와 함께 출품하는 부산광역시 공식 공모전. 대상 200만 원 및 5성급 호텔 숙박권.',
    matchScore: 93,
    matchBreakdown: {
      majorScore: 92,
      skillsScore: 93,
      experienceScore: 92,
      interestScore: 96,
      matchedSkills: ['부산 지역 거점', '릴스/숏폼 영상 편집', '모션 타이틀 연출', 'Instagram 콘텐츠 감각'],
      missingSkills: ['지정 태그(@wcfbusan, #dearbusan #busantravel) 업로드']
    },
    aiReason: '부산 지역 기반 창작자이자 릴스 5만 뷰를 달성한 SNS 영상 감각을 활용해, 모션 그래픽이나 캐릭터 합성을 접목한 차별화된 부산 관광 콘텐츠로 출품하기 좋습니다.',
    tags: ['부산광역시', '부산지역', '영상콘텐츠', '대상200만', '접수중'],
    isBookmarked: false,
    discoveredAt: '2026-12-04'
  },
  {
    id: 'opp-7',
    title: '7th Da-Ho Award Asian International Short Film Competition',
    host: 'Da-Ho Construction Co., Ltd.',
    category: 'events',
    categoryLabel: '국제 단편영화제',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80',
    deadline: '2027-01-15',
    status: 'active',
    sourceUrl: 'https://bhuntr.com/en/competitions/gvh92bf81bpb8pirvd',
    verified: true,
    summary: '아시아 창작자 대상 3~10분 국제 단편영화/영상 공모전 (주제: 사랑의 계승 Legacy of Love). 대상(1편) 상금 USD 5,000 수여.',
    matchScore: 92,
    matchBreakdown: {
      majorScore: 96,
      skillsScore: 91,
      experienceScore: 90,
      interestScore: 91,
      matchedSkills: ['단편 서사 연출', '애니메이션/영상 마스터링', '스토리보드 기획'],
      missingSkills: ['영문 자막 및 3~10분 러닝타임 마스터본']
    },
    aiReason: '2027년 1월까지 충분한 준비 기간이 남아 있어, 졸업/단편 애니메이션 및 AI 하이브리드 단편 작품을 국제 무대에 출품해 글로벌 포트폴리오 공신력을 높일 수 있습니다.',
    tags: ['국제단편공모', '대상USD5000', '3-10분단편', '접수중'],
    isBookmarked: false,
    discoveredAt: '2026-12-04'
  }
];

export const initialEmailLogs: EmailReportLog[] = [
  {
    id: 'rep-1',
    sentAt: '2026-12-04 09:00',
    subject: '[AUTO FOLIO] 12월 1주차 백종현 디렉터님 맞춤 AI 커리어 리포트 (접수중 7건)',
    recipient: 'bhjbjh1@pusan.ac.kr',
    status: 'sent',
    itemCount: 7,
    includedOpportunityIds: ['opp-1', 'opp-2', 'opp-3', 'opp-4', 'opp-5', 'opp-6', 'opp-7'],
    previewSummary: '신용보증재단중앙회 캐릭터 공모전(D-10), NC AI 대학생 디지털아트 공모전(D-9), VIVID AI 영상 공모전(D-9) 등 현재 응모 가능한 7건이 포함되었습니다.'
  }
];

export const initialScoutLogs: ScoutActivityLog[] = [
  {
    id: 'scout-init',
    timestamp: '2026-12-04 14:20',
    triggeredBy: '백종현 디렉터 (최신 공고 자동 갱신)',
    discoveredCount: 7,
    steps: [
      { name: '사용자 프로필 & 핵심 키워드 로드', status: 'completed', detail: '부산대 애니메이션, 클립스튜디오, After Effects, 생성형 AI 등 핵심 역량 분석 완료', durationMs: 120 },
      { name: '외부 공모전 & 문화콘텐츠 플랫폼 탐색', status: 'completed', detail: '위비티, XStage, KVIC, RAYPLE 등 실시간 모집 공고 스카우팅', durationMs: 450 },
      { name: '마감일 유효성 & 원문 URL 검증', status: 'completed', detail: '2026-12-04 이후 마감 공고 7건 유효 판정 (만료된 과거 공고 자동 배제)', durationMs: 280 },
      { name: '과거 발송 내역 대조 및 중복 제거', status: 'completed', detail: '신규 유효 공고 7건 식별', durationMs: 90 },
      { name: 'AI 역량 매칭 점수 & 추천 사유 산출', status: 'completed', detail: '전공, 스택, 경력 4개 항목 적합도 평가 (평균 95.0% 일치)', durationMs: 680 },
      { name: '데이터베이스 저장 & 피드 반영', status: 'completed', detail: '로컬/클라우드 스토리지 동기화 완료', durationMs: 110 }
    ]
  }
];
