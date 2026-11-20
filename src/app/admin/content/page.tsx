'use client';

import { useState, useEffect } from 'react';
import { AdminStorage } from '@/lib/adminStorage';
import { SiteConfig } from '@/lib/adminTypes';
import { Save, CheckCircle } from 'lucide-react';

export default function ContentEditorPage() {
  const [config, setConfig] = useState<SiteConfig>(AdminStorage.getDraftConfig());
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setConfig(AdminStorage.getDraftConfig());
  }, []);

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    AdminStorage.saveDraftConfig(config);
    AdminStorage.addAuditLog('콘텐츠 수정', '메인 헤드라인 및 섹션 문구 임시저장');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white">섹션 & 텍스트 콘텐츠 편집</h1>
          <p className="text-xs text-slate-400 mt-1">
            각 섹션의 문구를 자유롭게 변경한 뒤 [임시저장]을 눌러주세요.
          </p>
        </div>

        {savedNotice && (
          <span className="px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-bold flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>임시저장 완료 (상단 알림바에서 게시 승인 가능)</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSaveDraft} className="space-y-8 text-xs">
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="font-bold text-sm text-teal-400">1. 메인 히어로 (Hero) 섹션</h2>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={config.sections.hero.enabled}
                onChange={e => setConfig({
                  ...config,
                  sections: {
                    ...config.sections,
                    hero: { ...config.sections.hero, enabled: e.target.checked }
                  }
                })}
                className="rounded accent-teal-500"
              />
              <span className="text-slate-300 font-bold">섹션 활성화</span>
            </label>
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">상단 배지 문구</label>
            <input
              type="text"
              value={config.sections.hero.badge}
              onChange={e => setConfig({
                ...config,
                sections: {
                  ...config.sections,
                  hero: { ...config.sections.hero, badge: e.target.value }
                }
              })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 font-bold mb-1">메인 제목 1행</label>
              <input
                type="text"
                value={config.sections.hero.title}
                onChange={e => setConfig({
                  ...config,
                  sections: {
                    ...config.sections,
                    hero: { ...config.sections.hero, title: e.target.value }
                  }
                })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold mb-1">강조 텍스트 (브랜드 컬러 적용)</label>
              <input
                type="text"
                value={config.sections.hero.highlightText}
                onChange={e => setConfig({
                  ...config,
                  sections: {
                    ...config.sections,
                    hero: { ...config.sections.hero, highlightText: e.target.value }
                  }
                })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">본문 설명 문구 (Subtitle)</label>
            <textarea
              rows={3}
              value={config.sections.hero.subtitle}
              onChange={e => setConfig({
                ...config,
                sections: {
                  ...config.sections,
                  hero: { ...config.sections.hero, subtitle: e.target.value }
                }
              })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
            />
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="font-bold text-sm text-teal-400">2. 문의 및 연락처 (Contact) 섹션</h2>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={config.sections.contact.enabled}
                onChange={e => setConfig({
                  ...config,
                  sections: {
                    ...config.sections,
                    contact: { ...config.sections.contact, enabled: e.target.checked }
                  }
                })}
                className="rounded accent-teal-500"
              />
              <span className="text-slate-300 font-bold">섹션 활성화</span>
            </label>
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">수신 이메일 주소</label>
            <input
              type="email"
              value={config.sections.contact.email}
              onChange={e => setConfig({
                ...config,
                sections: {
                  ...config.sections,
                  contact: { ...config.sections.contact, email: e.target.value }
                }
              })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>임시저장 (Save Draft)</span>
          </button>
        </div>
      </form>
    </div>
  );
}
