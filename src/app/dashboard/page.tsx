'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import OpportunityCard from '@/components/dashboard/OpportunityCard';
import { StorageService } from '@/lib/storage';
import { UserProfile, OpportunityItem, EmailReportLog } from '@/lib/types';
import { initialProfile, initialOpportunities, initialEmailLogs } from '@/data/mockData';
import { Sparkles, Trophy, Briefcase, Mail, ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(initialOpportunities);
  const [emailLogs, setEmailLogs] = useState<EmailReportLog[]>(initialEmailLogs);
  const [lastScouted, setLastScouted] = useState('');

  const loadData = () => {
    setProfile(StorageService.getProfile());
    setOpportunities(StorageService.getOpportunities());
    setEmailLogs(StorageService.getEmailLogs());
    setLastScouted(StorageService.getLastScoutedTime());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleBookmark = (id: string) => {
    const updated = StorageService.toggleBookmark(id);
    setOpportunities(updated);
  };

  const highMatchItems = opportunities.filter(o => o.matchScore >= 94).slice(0, 3);

  return (
    <div>
      <DashboardHeader title="대시보드 개요" onScoutTriggered={loadData} />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-teal-600">AI Career Agent Active</span>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">
              반갑습니다, {profile.name} 디렉터님!
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              부산대 애니메이션 및 AI 교육원 조교 역량에 최적화된 <span className="font-bold text-teal-600">{opportunities.length}건</span>의 기회가 수집되어 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/80">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>최근 AI 탐색: {lastScouted}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">신규 수집 정보</span>
              <Sparkles className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900">{opportunities.length}건</div>
            <div className="text-[11px] text-teal-600 font-bold mt-1">이번 주 +4건 신규 발견</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">추천 공모전</span>
              <Trophy className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              {opportunities.filter(o => o.category === 'contests').length}건
            </div>
            <div className="text-[11px] text-slate-500 mt-1">캐릭터 IP 및 애니 중심</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">채용 & 프로젝트</span>
              <Briefcase className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              {opportunities.filter(o => o.category === 'jobs' || o.category === 'projects').length}건
            </div>
            <div className="text-[11px] text-teal-600 font-bold mt-1">평균 적합도 96.5%</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">이메일 리포트</span>
              <Mail className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900">정상 활성</div>
            <div className="text-[11px] text-slate-500 mt-1">매주 월요일 09:00 발송</div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900">최고 적합도 추천 기회 TOP 3</h3>
              <p className="text-xs text-slate-500">백종현 디렉터님의 역량과 95% 이상 일치하는 기회입니다.</p>
            </div>
            <Link
              href="/dashboard/recommendations"
              className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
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
