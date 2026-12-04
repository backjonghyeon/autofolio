'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionContentConfig, ThemeConfig } from '@/lib/adminTypes';
import { StorageService } from '@/lib/storage';

interface Props {
  content?: SectionContentConfig['hero'];
  theme?: ThemeConfig;
}

export default function Hero({ content, theme }: Props) {
  const [stats, setStats] = useState({
    projectCount: 2,
    activeOpportunityCount: 7,
    averageMatchScore: 95.0,
    emailSentCount: 1
  });

  useEffect(() => {
    setStats(StorageService.getLiveStatistics());
  }, []);

  const badge = content?.badge || '부산대학교 애니메이션 전공 · 캐릭터 디자이너 & AI 비주얼 디렉터 백종현';
  const title = content?.title || '작업물을 보여주는 포트폴리오에서,';
  const highlight = content?.highlightText || '새로운 기회를 능동적으로 탐색하는';
  const subtitle = content?.subtitle || '백종현 디렉터의 캐릭터 원화, 2D 애니메이션, After Effects 모션 그래픽 역량을 학습한 AI 에이전트가 채용 공고, 공모전 및 외주 프로젝트를 24시간 능동적으로 탐색합니다.';
  const primaryColor = theme?.primaryColor || '#005BAC';

  return (
    <section className="relative overflow-hidden pt-14 pb-20 lg:pt-24 lg:pb-28 bg-gradient-to-b from-white via-[#F4F8FD] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#BFD8F2] text-[#002F6C] text-xs sm:text-sm font-semibold mb-8 shadow-xs">
          <Sparkles className="w-4 h-4 text-[#008E5B] animate-pulse" />
          <span>{badge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#002F6C] tracking-tight max-w-4xl mx-auto leading-[1.18]">
          {title} <br />
          <span style={{ color: primaryColor }} className="underline decoration-[#005BAC]/30 underline-offset-8">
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold hover:opacity-90 shadow-md shadow-[#005BAC]/20 transition group text-sm sm:text-base"
          >
            <span>내 AI 대시보드 바로가기</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-[#002F6C]/20 text-[#002F6C] font-bold hover:bg-[#F4F8FD] shadow-sm transition text-sm sm:text-base"
          >
            <span>작업물 둘러보기</span>
          </Link>
        </div>

        {/* Real Live Synced Stats */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#008E5B] mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#008E5B]" />
            <span>실시간 데이터베이스 집계 연동 (Live Data Verified)</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-[#002F6C]">{stats.projectCount}개</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">등록 창작 프로젝트</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-[#005BAC]">{stats.activeOpportunityCount}건</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">현재 응모 가능 공고</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-[#002F6C]">{stats.averageMatchScore}%</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">평균 역량 매칭 적합도</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-[#008E5B]">{stats.emailSentCount}회</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">정기 리포트 발송 이력</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
