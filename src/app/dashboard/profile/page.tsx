'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { StorageService } from '@/lib/storage';
import { UserProfile } from '@/lib/types';
import { initialProfile } from '@/data/mockData';
import { Save, CheckCircle2 } from 'lucide-react';

export default function ProfileManagementPage() {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile(StorageService.getProfile());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <DashboardHeader title="프로필 & 관심 분야 설정" />

      <main className="p-6 max-w-4xl mx-auto">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="mb-6 pb-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">AI 에이전트 학습 프로필</h2>
              <p className="text-xs text-slate-500 mt-1">
                전공, 경력, 보유 기술 및 희망 직무를 바탕으로 AI가 최적의 기회를 스카우팅합니다.
              </p>
            </div>
            {saved && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>저장 완료</span>
              </span>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-6 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">성명</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={e => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">영문 성명</label>
                <input
                  type="text"
                  value={profile.engName}
                  onChange={e => setProfile({ ...profile, engName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">한 줄 헤드라인</label>
              <input
                type="text"
                value={profile.headline}
                onChange={e => setProfile({ ...profile, headline: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">전공</label>
                <input
                  type="text"
                  value={profile.major}
                  onChange={e => setProfile({ ...profile, major: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">학력 및 소속</label>
                <input
                  type="text"
                  value={profile.education}
                  onChange={e => setProfile({ ...profile, education: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">희망 직무 (쉼표 구분)</label>
              <input
                type="text"
                value={profile.targetRoles.join(', ')}
                onChange={e => setProfile({ ...profile, targetRoles: e.target.value.split(',').map(s => s.trim()) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">AI 탐색 관심 키워드 (쉼표 구분)</label>
              <input
                type="text"
                value={profile.interestCategories.join(', ')}
                onChange={e => setProfile({ ...profile, interestCategories: e.target.value.split(',').map(s => s.trim()) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 text-xs shadow-sm transition"
              >
                <Save className="w-4 h-4" />
                <span>프로필 변경사항 저장</span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
