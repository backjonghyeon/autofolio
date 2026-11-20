import { Bot, Search, BrainCircuit, Mail, Zap, CheckCircle2 } from 'lucide-react';

export default function AgentSection() {
  const steps = [
    {
      step: '01',
      title: '크리에이터 역량 학습',
      desc: '부산대 애니메이션 전공, After Effects 및 클립스튜디오 스택과 관심 키워드를 분석 타깃으로 설정합니다.',
      icon: <BrainCircuit className="w-6 h-6 text-teal-600" />
    },
    {
      step: '02',
      title: '외부 플랫폼 실시간 스카우팅',
      desc: '한국콘텐츠진흥원 공모전, 애니메이션 영화제, 모션 그래픽 채용 공고를 24시간 능동 수집합니다.',
      icon: <Search className="w-6 h-6 text-teal-600" />
    },
    {
      step: '03',
      title: 'OpenAI 적합도 평가 & 추천 사유',
      desc: '수집된 공고의 자격 요건과 백종현 디렉터의 작업물을 대조하여 정확한 추천 이유와 매칭 점수를 도출합니다.',
      icon: <Bot className="w-6 h-6 text-teal-600" />
    },
    {
      step: '04',
      title: '주간 맞춤형 리포트 발송',
      desc: '스케줄러를 통해 중복 없는 개인화된 커리어 요약 리포트를 등록된 이메일(bhjbjh1@pusan.ac.kr)로 전송합니다.',
      icon: <Mail className="w-6 h-6 text-teal-600" />
    }
  ];

  return (
    <section id="agent" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/60 border border-teal-500/30 text-teal-300 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Active Career Exploration Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            AI 에이전트 서비스 안내
          </h2>
          <p className="mt-4 text-slate-400 text-xs sm:text-base leading-relaxed">
            단순한 포트폴리오를 넘어, 백종현 디렉터가 창작에만 몰입할 수 있도록 AI 에이전트가 최적의 커리어 기회를 능동적으로 찾아 전달합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 relative flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center">
                    {s.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-700 font-mono">{s.step}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center gap-1.5 text-xs text-teal-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>스마트 자동화 연동</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
