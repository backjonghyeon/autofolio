'use client';

import { useState, useEffect } from 'react';
import { AdminStorage } from '@/lib/adminStorage';
import { SiteConfig, ThemeConfig } from '@/lib/adminTypes';
import { CheckCircle, Save } from 'lucide-react';

const COLOR_PRESETS = [
  { name: 'PNU Blue (부산대학교 시그니처)', color: '#005BAC' },
  { name: 'PNU Navy (부산대학교 남색)', color: '#002F6C' },
  { name: 'PNU Green (부산대학교 녹색)', color: '#008E5B' },
  { name: 'Sky Cyan (모던 테크)', color: '#0284c7' },
  { name: 'Indigo (신뢰와 깊이)', color: '#4f46e5' },
  { name: 'Violet (크리에이티브)', color: '#7c3aed' },
];

export default function ThemeCustomizerPage() {
  const [config, setConfig] = useState<SiteConfig>(AdminStorage.getDraftConfig());
  const [theme, setTheme] = useState<ThemeConfig>(config.theme);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const draft = AdminStorage.getDraftConfig();
    setConfig(draft);
    setTheme(draft.theme);
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = { ...config, theme };
    AdminStorage.saveDraftConfig(updated);
    AdminStorage.addAuditLog('테마 변경', `브랜드 컬러를 ${theme.primaryName} (${theme.primaryColor})로 변경`);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white">디자인 & 테마 설정</h1>
          <p className="text-xs text-slate-400 mt-1">
            원클릭으로 사이트 전체의 대표 색상, 글꼴 및 카드 모서리 곡률을 변경합니다.
          </p>
        </div>

        {savedNotice && (
          <span className="px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-bold flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>테마 임시저장 완료</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="font-bold text-sm text-white">1. 브랜드 대표 색상 (Primary Brand Color)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {COLOR_PRESETS.map(preset => (
              <button
                type="button"
                key={preset.color}
                onClick={() => setTheme({ ...theme, primaryColor: preset.color, primaryName: preset.name })}
                className={`p-3 rounded-xl border flex items-center gap-3 transition ${
                  theme.primaryColor === preset.color
                    ? 'border-white bg-slate-900 shadow-md'
                    : 'border-slate-800 bg-slate-950 hover:bg-slate-900'
                }`}
              >
                <div className="w-5 h-5 rounded-full shrink-0 shadow-xs" style={{ backgroundColor: preset.color }} />
                <div className="text-left">
                  <div className="font-bold text-white">{preset.name}</div>
                  <div className="text-[10px] text-slate-500 font-mono">{preset.color}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center gap-3">
            <label className="text-slate-400 font-bold">직접 HEX 코드 입력:</label>
            <input
              type="text"
              value={theme.primaryColor}
              onChange={e => setTheme({ ...theme, primaryColor: e.target.value, primaryName: '커스텀 색상' })}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-mono text-xs w-32"
            />
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="font-bold text-sm text-white">2. 글꼴 및 카드 모서리 곡률</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 font-bold mb-1">기본 폰트 패밀리</label>
              <select
                value={theme.fontFamily}
                onChange={e => setTheme({ ...theme, fontFamily: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              >
                <option value="Inter">Inter (깔끔한 글로벌 SaaS 표준)</option>
                <option value="Pretendard">Pretendard (한글 최적화 폰트)</option>
                <option value="Poppins">Poppins (모던 기하학 폰트)</option>
                <option value="Roboto">Roboto (구글 표준 산세리프)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1">카드 테두리 둥글기 (Border Radius)</label>
              <select
                value={theme.borderRadius}
                onChange={e => setTheme({ ...theme, borderRadius: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              >
                <option value="rounded-lg">약간 둥글게 (Rounded-lg, 8px)</option>
                <option value="rounded-xl">보통 둥글게 (Rounded-xl, 12px)</option>
                <option value="rounded-2xl">매우 둥글게 (Rounded-2xl, 16px - Teal 스타일)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-800">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>테마 임시저장</span>
          </button>
        </div>
      </form>
    </div>
  );
}
