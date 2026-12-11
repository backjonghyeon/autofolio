import { Bot, Search, BrainCircuit, Mail, Zap, CheckCircle2, Database, Network, ShieldCheck, Gauge } from 'lucide-react';

export default function AgentSection() {
  const steps = [
    {
      step: '01',
      title: '크리에이터 역량 프로필링',
      desc: '부산대학교 애니메이션 전공 커리큘럼, 클립스튜디오·After Effects·프리미어 프로 등 보유 툴 스택, 캐릭터 IP·2D 애니메이션·모션 그래픽 등 관심 키워드를 하나의 구조화된 역량 프로필로 정리합니다. 이 프로필이 이후 모든 매칭의 기준점(Baseline)이 됩니다.',
      detail: ['정규화된 역량 태그 추출', '선호 분야 가중치(우선순위) 설정', '지역·활동 기간 등 제약 조건 등록'],
      icon: <BrainCircuit className="w-6 h-6 text-[#005BAC]" />
    },
    {
      step: '02',
      title: '외부 기회 데이터 수집 (스카우팅)',
      desc: '한국콘텐츠진흥원, 위비티(Wevity), 국내외 애니메이션 영화제, 모션 그래픽 및 캐릭터 공모전, 지역 문화콘텐츠 지원사업 공고를 주기적으로 탐색합니다. 공고 원문을 가져와 제목, 주최 기관, 접수 기간, 시상 규모, 응모 자격을 항목별로 분해해 저장합니다.',
      detail: ['공고 출처별 크롤링 주기 관리', '중복 공고 자동 병합', '마감 임박 공고 우선 정렬'],
      icon: <Search className="w-6 h-6 text-[#002F6C]" />
    },
    {
      step: '03',
      title: 'AI 적합도 평가 및 추천 사유 생성',
      desc: '수집된 공고의 자격 요건과 제출물 조건을 역량 프로필과 대조해 적합도 점수(매칭 스코어)를 산출합니다. 단순 키워드 일치가 아니라 공고 본문의 의미를 해석하는 대규모 언어 모델(LLM) 기반 분석을 거치며, 점수마다 “왜 추천되었는지”를 근거 문장과 함께 제시합니다.',
      detail: ['의미 기반 유사도 분석(임베딩 검색)', '자격 요건 충족 여부 체크리스트', '추천 사유 및 보완 포인트 자동 작성'],
      icon: <Bot className="w-6 h-6 text-[#005BAC]" />
    },
    {
      step: '04',
      title: '주간 맞춤 리포트 발송',
      desc: '예약된 스케줄러가 매주 정해진 시각에 실행되어, 이전 발송분과 겹치지 않는 신규 기회만 모은 커리어 요약 리포트를 등록된 이메일(bhjbjh1@pusan.ac.kr)로 발송합니다. 중복 발송 방지와 수신 설정 변경을 지원합니다.',
      detail: ['중복 제거(Deduplication) 적용', '수신 주기 및 구독 상태 관리', '발송 이력 기록 및 감사 로그 보관'],
      icon: <Mail className="w-6 h-6 text-[#008E5B]" />
    }
  ];

  const principles = [
    {
      icon: <Database className="w-5 h-5 text-[#005BAC]" />,
      title: '데이터 파이프라인 구조',
      desc: '수집 → 정제 → 구조화 → 벡터 저장 → 검색 → 평가 → 리포트 생성의 단계로 나뉘며, 각 단계의 결과가 다음 단계의 입력으로 자동 전달됩니다.'
    },
    {
      icon: <Network className="w-5 h-5 text-[#002F6C]" />,
      title: '의미 기반 매칭 (임베딩 검색)',
      desc: '텍스트를 수치 벡터로 변환해 “캐릭터 IP”와 “원작 기반 캐릭터 상품화”처럼 표현은 달라도 의미가 가까운 항목을 찾아냅니다. 공고 문구가 달라도 놓치지 않는 것이 핵심입니다.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#008E5B]" />,
      title: '검증 및 환각(Hallucination) 방지',
      desc: '모델이 생성한 추천 사유는 실제 공고 원문의 문장과 대조해 근거가 없는 내용을 걸러냅니다. 마감일, 접수 자격처럼 오류가 치명적인 정보는 원문 링크를 함께 제공합니다.'
    },
    {
      icon: <Gauge className="w-5 h-5 text-[#005BAC]" />,
      title: '자동화 운영 및 모니터링',
      desc: '수집 성공률, 발송 완료율, 평가 지연 시간을 대시보드에서 상시 확인할 수 있습니다. 오류가 발생하면 재시도(Retry) 정책에 따라 자동 복구를 시도합니다.'
    }
  ];

  const glossary = [
    { term: '에이전트 (AI Agent)', desc: '목표를 받으면 스스로 계획을 세우고, 도구(검색·데이터 조회·발송)를 호출해 결과를 완성하는 자율형 AI 프로그램입니다.' },
    { term: '대규모 언어 모델 (LLM)', desc: '방대한 텍스트를 학습해 문장을 이해하고 생성하는 인공지능 모델로, 공고 해석과 추천 사유 작성의 기반이 됩니다.' },
    { term: '임베딩 (벡터 표현)', desc: '단어와 문장의 의미를 수백~수천 차원의 숫자 배열로 바꾼 것으로, 의미가 비슷한 내용끼리 가깝게 배치됩니다.' },
    { term: '프롬프트 엔지니어링', desc: '모델에게 역할, 맥락, 출력 형식을 구체적으로 지시해 원하는 품질의 결과를 안정적으로 얻는 설계 기법입니다.' },
    { term: '워크플로 자동화', desc: '수집, 평가, 발송 같은 반복 업무를 정해진 조건과 순서에 따라 사람의 개입 없이 실행하도록 연결한 작업 흐름입니다.' },
    { term: '웹훅 (Webhook)', desc: '외부 서비스에서 특정 이벤트가 발생하면 시스템으로 즉시 알림을 전달하는 방식으로, 공고 갱신과 발송 결과 연동에 쓰입니다.' }
  ];

  return (
    <section id="agent" className="py-20 bg-[#F4F8FD] border-t border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#BFD8F2] text-[#005BAC] text-xs font-semibold mb-4 shadow-xs">
            <Zap className="w-3.5 h-3.5 text-[#008E5B]" />
            <span>능동형 커리어 탐색 엔진</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002F6C]">
            AI 에이전트 서비스 안내
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            단순한 포트폴리오에 머무르지 않고, 백종현 디렉터가 창작에 온전히 집중할 수 있도록 AI 에이전트가 응모 가능한 최적의 기회를 능동적으로 찾아 정리해 전달합니다. 역량 분석, 기회 수집, 적합도 평가, 리포트 발송까지 전 과정을 자동화합니다.
          </p>
        </div>

        {/* 작동 단계 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-7 flex flex-col justify-between shadow-xs hover:border-[#005BAC]/40 transition">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#F4F8FD] border border-[#BFD8F2] flex items-center justify-center">
                    {s.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-200 font-mono">{s.step}</span>
                </div>
                <h3 className="text-lg font-bold text-[#002F6C] mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.detail.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#005BAC]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs text-[#008E5B] font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>스마트 자동화 연동 완료</span>
              </div>
            </div>
          ))}
        </div>

        {/* 핵심 원리 */}
        <div className="mt-14">
          <h3 className="text-xl sm:text-2xl font-bold text-[#002F6C] mb-6">에이전트 핵심 작동 원리</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p) => (
              <div key={p.title} className="bg-white border border-slate-200 rounded-2xl p-6 flex gap-4 shadow-xs">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F4F8FD] border border-[#BFD8F2] flex items-center justify-center">
                  {p.icon}
                </div>
                <div>
                  <h4 className="font-bold text-[#002F6C] mb-1.5">{p.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 용어 안내 */}
        <div className="mt-14 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <h3 className="text-lg font-bold text-[#002F6C] mb-1">주요 용어 안내</h3>
          <p className="text-xs text-slate-500 mb-6">서비스 이해에 도움이 되도록 AI 관련 핵심 개념을 정리했습니다.</p>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {glossary.map((g) => (
              <div key={g.term} className="border-l-2 border-[#005BAC]/30 pl-4">
                <dt className="text-sm font-bold text-[#005BAC]">{g.term}</dt>
                <dd className="mt-1 text-sm text-slate-600 leading-relaxed">{g.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
