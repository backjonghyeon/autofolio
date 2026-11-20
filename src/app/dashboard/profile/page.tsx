'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { StorageService } from '@/lib/storage';
import { UserProfile } from '@/lib/types';
import { initialProfile } from '@/data/mockData';
import { Save, CheckCircle2, Plus, Trash2, Mail } from 'lucide-react';

export default function ProfileManagementPage() {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [saved, setSaved] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');

  useEffect(() => {
    setProfile(StorageService.getProfile());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const addKeyword = () => {
    if (!newKeyword.trim()) return;
    setProfile({
      ...profile,
      interestCategories: [...profile.interestCategories, { name: newKeyword.trim(), level: 'high' }]
    });
    setNewKeyword('');
  };

  const removeKeyword = (idx: number) => {
    setProfile({
      ...profile,
      interestCategories: profile.interestCategories.filter((_, i) => i !== idx)
    });
  };

  return (
    <div>
      <DashboardHeader title="프로필 & 관심 분야 설정" />

      <main className="p-6 max-w-4xl mx-auto space-y-6">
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

            {/* Interest Keywords with Priority Weighting */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <label className="block text-xs font-bold text-slate-800">
                AI 스카우팅 타깃 관심 키워드 & 가중치
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newKeyword}
                  onChange={e => setNewKeyword(e.target.value)}
                  placeholder="새 관심 분야 입력 (예: 2D 게임 원화, 굿즈 IP)"
                  className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                />
                <button
                  type="button"
                  onClick={addKeyword}
                  className="px-3 py-1.5 rounded-lg bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>추가</span>
                </button>
              </div>

              <div className="space-y-1.5">
                {profile.interestCategories.map((cat, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs">
                    <span className="font-bold text-slate-800">#{cat.name}</span>
                    <div className="flex items-center gap-2">
                      <select
                        value={cat.level}
                        onChange={e => {
                          const list = [...profile.interestCategories];
                          list[idx].level = e.target.value as any;
                          setProfile({ ...profile, interestCategories: list });
                        }}
                        className="px-2 py-0.5 rounded border border-slate-200 text-[11px] font-bold text-teal-700"
                      >
                        <option value="high">우선 가중치 (High)</option>
                        <option value="medium">일반 가중치 (Medium)</option>
                        <option value="low">낮은 가중치 (Low)</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => removeKeyword(idx)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Dispatch Settings */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <label className="block text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-teal-600" />
                <span>정기 맞춤형 이메일 리포트 설정</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-500 mb-1">발송 주기</label>
                  <select
                    value={profile.emailSettings.frequency}
                    onChange={e => setProfile({
                      ...profile,
                      emailSettings: { ...profile.emailSettings, frequency: e.target.value as any }
                    })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
                  >
                    <option value="weekly">매주 월요일 주간 리포트 (추천)</option>
                    <option value="realtime">매칭 95% 이상 시 즉시 발송</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={profile.emailSettings.preventDuplicates}
                      onChange={e => setProfile({
                        ...profile,
                        emailSettings: { ...profile.emailSettings, preventDuplicates: e.target.checked }
                      })}
                      className="rounded accent-teal-600"
                    />
                    <span className="font-bold text-slate-700">이전에 발송된 정보 중복 발송 방지</span>
                  </label>
                </div>
              </div>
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
