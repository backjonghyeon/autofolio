'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import OpportunityCard from '@/components/dashboard/OpportunityCard';
import { StorageService } from '@/lib/storage';
import { UserProfile, OpportunityItem } from '@/lib/types';
import { initialProfile, initialOpportunities } from '@/data/mockData';
import { Sparkles, Trophy, Briefcase, Mail, ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(initialOpportunities);
  const [lastScouted, setLastScouted] = useState('2026-12-04 14:20');

  const loadData = () => {
    setProfile(StorageService.getProfile());
    setOpportunities(StorageService.getActiveOpportunities());
    setLastScouted(StorageService.getLastScoutedTime());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleBookmark = (id: string) => {
    StorageService.toggleBookmark(id);
    setOpportunities(StorageService.getActiveOpportunities());
  };

  const highMatchItems = opportunities.filter(o => o.matchScore >= 94).slice(0, 3);
  const contestsCount = opportunities.filter(o => o.category === 'contests').length;
  const eventsAndJobsCount = opportunities.filter(o => o.category === 'events' || o.category === 'jobs' || o.category === 'projects').length;
  const avgMatchScore = opportunities.length > 0
    ? Math.round(opportunities.reduce((sum, item) => sum + item.matchScore, 0) / opportunities.length * 10) / 10
    : 0;

  return (
    <div className="bg-white min-h-screen">
      <DashboardHeader title="대시보드 개요" onScoutTriggered={loadData} />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#008E5B]">AI Career Agent Active</span>
            <h2 className="text-2xl font-bold text-[#002F6C] mt-1">
              반갑습니다, {profile.name} 디렉터님!
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              부산대학교 애니메이션 전공 및 캐릭터·AI 비주얼 역량에 최적화된, 현재 응모 가능한{' '}
              <span className="font-bold text-[#005BAC]">{opportunities.length}건</span>의 기회가 수집되어 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-[#F4F8FD] px-3 py-2 rounded-xl border border-[#BFD8F2]">
            <Clock className="w-4 h-4 text-[#005BAC]" />
            <span>최근 AI 탐색: {lastScouted}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">신규 수집 정보 (접수중)</span>
              <Sparkles className="w-4 h-4 text-[#005BAC]" />
            </div>
            <div className="text-2xl font-extrabold text-[#002F6C]">{opportunities.length}건</div>
            <div className="text-[11px] text-[#008E5B] font-bold mt-1">마감 전 유효 공고 100%</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">캐릭터·AI 공모전</span>
              <Trophy className="w-4 h-4 text-[#005BAC]" />
            </div>
            <div className="text-2xl font-extrabold text-[#002F6C]">{contestsCount}건</div>
            <div className="text-[11px] text-slate-500 mt-1">캐릭터 IP 및 AI 영상 중심</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">지역·국제·특별 공모</span>
              <Briefcase className="w-4 h-4 text-[#002F6C]" />
            </div>
            <div className="text-2xl font-extrabold text-[#002F6C]">{eventsAndJobsCount}건</div>
            <div className="text-[11px] text-[#005BAC] font-bold mt-1">평균 적합도 {avgMatchScore}%</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">이메일 리포트</span>
              <Mail className="w-4 h-4 text-[#008E5B]" />
            </div>
            <div className="text-2xl font-extrabold text-[#002F6C]">정상 활성</div>
            <div className="text-[11px] text-slate-500 mt-1">매주 월요일 09:00 발송</div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-lg text-[#002F6C]">최고 적합도 응모 가능 기회 TOP 3</h3>
              <p className="text-xs text-slate-500">백종현 디렉터님의 역량과 94% 이상 일치하며 현재 접수 중인 공고입니다.</p>
            </div>
            <Link
              href="/dashboard/recommendations"
              className="text-xs font-bold text-[#005BAC] hover:text-[#002F6C] flex items-center gap-1"
            >
              <span>전체 목록 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highMatchItems.map(item => (
              <OpportunityCard
                key={item.id}
                item={item}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
