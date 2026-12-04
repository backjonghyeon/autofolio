'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SectionContentConfig, ThemeConfig } from '@/lib/adminTypes';
import { StorageService } from '@/lib/storage';

interface Props {
  content?: SectionContentConfig['hero'];
  theme?: ThemeConfig;
}

function BrandMark({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="heroBrandGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#008E5B" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#heroBrandGrad)" fillOpacity="0.9" />
      <rect x="2" y="2" width="60" height="60" rx="18" stroke="white" strokeOpacity="0.35" strokeWidth="1.5" />
      <path
        d="M16 25.5a4 4 0 0 1 4-4h8.2l3.6 3.6H44a4 4 0 0 1 4 4v12.4a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V25.5Z"
        fill="white"
      />
      <path
        d="M32 30.5l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8 1.8-4.2Z"
        fill="#005BAC"
      />
    </svg>
  );
}

export default function Hero({ content }: Props) {
  const [stats, setStats] = useState({
    projectCount: 2,
    activeOpportunityCount: 7,
    averageMatchScore: 95.0,
    emailSentCount: 1
  });

  useEffect(() => {
    setStats(StorageService.getLiveStatistics());
  }, []);

  const siteName = content?.title || 'AUTO FOLIO';
  const badge = content?.badge || '백종현 · 캐릭터 디자이너 & AI 비주얼 디렉터';
  const highlight = content?.highlightText || '포트폴리오가 스스로 기회를 찾아옵니다';
  const subtitle = content?.subtitle || '부산대학교 애니메이션 전공의 캐릭터 원화와 2D·AI 비주얼 작업물을 AI 에이전트가 공모전, 채용, 외주 프로젝트와 연결하는 커리어 플랫폼입니다.';

  const statItems = [
    { label: '등록 창작 프로젝트', value: `${stats.projectCount}개`, color: 'text-white' },
    { label: '현재 응모 가능 공고', value: `${stats.activeOpportunityCount}건`, color: 'text-[#7DD3FC]' },
    { label: '평균 역량 매칭 적합도', value: `${stats.averageMatchScore}%`, color: 'text-white' },
    { label: '정기 리포트 발송', value: `${stats.emailSentCount}회`, color: 'text-[#6EE7B7]' }
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center bg-[#001F48] text-white"
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#001F48] via-[#002F6C] to-[#00478A]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      />
      <div className="absolute -top-48 -left-32 w-[680px] h-[680px] rounded-full bg-[#005BAC]/50 blur-[120px]" />
      <div className="absolute -bottom-56 -right-24 w-[620px] h-[620px] rounded-full bg-[#008E5B]/30 blur-[120px]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/40 to-transparent" />

      <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center py-16 lg:py-0">
        {/* Left: brand & copy */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-5">
            <BrandMark className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_10px_30px_rgba(56,189,248,0.35)]" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur text-[#BAE6FD] text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-[#6EE7B7]" />
              <span>{badge}</span>
            </div>
          </div>

          <h1 className="mt-10 text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none">
            <span className="bg-gradient-to-r from-white via-white to-[#7DD3FC] bg-clip-text text-transparent">
              {siteName}
            </span>
          </h1>

          <p className="mt-6 text-2xl sm:text-3xl font-bold tracking-tight text-[#7DD3FC]">
            {highlight}
          </p>

          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            {subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white text-[#002F6C] font-bold text-sm sm:text-base shadow-lg shadow-black/20 hover:bg-[#E6F0FA] transition group"
            >
              <span>내 AI 대시보드 바로가기</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-white/25 bg-white/5 text-white font-bold text-sm sm:text-base hover:bg-white/10 transition"
            >
              <span>작업물 둘러보기</span>
            </Link>
          </div>
        </div>

        {/* Right: live stats panel */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-xl p-6 sm:p-8 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#6EE7B7]">
                <CheckCircle2 className="w-4 h-4" />
                <span>실시간 데이터 연동</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase">AI Agent Live</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {statItems.map((item) => (
                <div key={item.label} className="rounded-2xl bg-white/[0.08] border border-white/10 p-5">
                  <div className={`text-3xl sm:text-4xl font-black ${item.color}`}>{item.value}</div>
                  <div className="text-xs text-slate-300 mt-2 font-medium">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
