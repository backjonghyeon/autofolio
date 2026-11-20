import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { SectionContentConfig, ThemeConfig } from '@/lib/adminTypes';

interface Props {
  content?: SectionContentConfig['hero'];
  theme?: ThemeConfig;
}

export default function Hero({ content, theme }: Props) {
  const badge = content?.badge || '부산대학교 애니메이션 & AI융합교육원 SW 디자인 조교 백종현';
  const title = content?.title || '작업물을 보여주는 포트폴리오에서,';
  const highlight = content?.highlightText || '새로운 기회를 능동적으로 탐색하는';
  const subtitle = content?.subtitle || '백종현 디렉터의 캐릭터 원화, 2D 애니메이션, After Effects 모션 그래픽 역량을 학습한 AI 에이전트가 채용 공고, 공모전 및 외주 프로젝트를 24시간 능동적으로 탐색합니다.';
  const primaryColor = theme?.primaryColor || '#0d9488';

  return (
    <section className="relative overflow-hidden pt-14 pb-20 lg:pt-24 lg:pb-32 bg-gradient-to-b from-white via-teal-50/25 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/90 text-teal-800 text-xs sm:text-sm font-semibold mb-8 shadow-xs">
          <Sparkles className="w-4 h-4 text-teal-600 animate-pulse" />
          <span>{badge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-[1.18]">
          {title} <br />
          <span style={{ color: primaryColor }} className="underline decoration-teal-300/80 underline-offset-8">
            {highlight}
          </span> 플랫폼으로
        </h1>

        <p className="mt-6 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/dashboard"
            style={{ backgroundColor: primaryColor }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold hover:opacity-90 shadow-md shadow-teal-600/25 transition group text-sm sm:text-base"
          >
            <span>내 AI 대시보드 바로가기</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 shadow-sm transition text-sm sm:text-base"
          >
            <span>작업물 둘러보기</span>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-slate-900">18+</div>
            <div className="text-xs text-slate-500 mt-1 font-medium">창작 프로젝트 전시</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-teal-600">120+</div>
            <div className="text-xs text-slate-500 mt-1 font-medium">AI 수집 채용·공모전</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-slate-900">97.4%</div>
            <div className="text-xs text-slate-500 mt-1 font-medium">평균 역량 매칭 적합도</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-teal-600">주 1회</div>
            <div className="text-xs text-slate-500 mt-1 font-medium">맞춤형 이메일 자동 리포트</div>
          </div>
        </div>
      </div>
    </section>
  );
}
