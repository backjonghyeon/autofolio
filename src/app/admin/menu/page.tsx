'use client';

import { useState, useEffect } from 'react';
import { AdminStorage } from '@/lib/adminStorage';
import { SiteConfig, MenuItemConfig } from '@/lib/adminTypes';
import { ArrowUp, ArrowDown, Save, CheckCircle } from 'lucide-react';

export default function MenuManagerPage() {
  const [config, setConfig] = useState<SiteConfig>(AdminStorage.getDraftConfig());
  const [menus, setMenus] = useState<MenuItemConfig[]>(config.menus);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const draft = AdminStorage.getDraftConfig();
    setConfig(draft);
    setMenus(draft.menus);
  }, []);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const list = [...menus];
    const temp = list[index - 1];
    list[index - 1] = list[index];
    list[index] = temp;
    setMenus(list);
  };

  const moveDown = (index: number) => {
    if (index === menus.length - 1) return;
    const list = [...menus];
    const temp = list[index + 1];
    list[index + 1] = list[index];
    list[index] = temp;
    setMenus(list);
  };

  const handleSave = () => {
    const updated = { ...config, menus };
    AdminStorage.saveDraftConfig(updated);
    AdminStorage.addAuditLog('메뉴 순서 변경', '네비게이션 메뉴 구성 업데이트');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white">메뉴 & 네비게이션 관리</h1>
          <p className="text-xs text-slate-400 mt-1">상단 네비게이션 바의 링크 순서와 표시 여부를 조작합니다.</p>
        </div>

        {savedNotice && (
          <span className="px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-bold flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>메뉴 설정 임시저장 완료</span>
          </span>
        )}
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
        {menus.map((item, idx) => (
          <div key={item.id} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center font-mono font-bold text-slate-400 text-[10px]">
                {idx + 1}
              </span>
              <div>
                <span className="font-bold text-white">{item.label}</span>
                <span className="text-slate-500 ml-2 font-mono">{item.href}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 mr-4 cursor-pointer text-slate-300 font-bold">
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={e => {
                    const list = menus.map(m => m.id === item.id ? { ...m, enabled: e.target.checked } : m);
                    setMenus(list);
                  }}
                  className="rounded accent-teal-500"
                />
                <span>표시</span>
              </label>

              <button
                type="button"
                onClick={() => moveUp(idx)}
                disabled={idx === 0}
                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-200"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => moveDown(idx)}
                disabled={idx === menus.length - 1}
                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-200"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}

        <div className="pt-4 flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>메뉴 임시저장</span>
          </button>
        </div>
      </div>
    </div>
  );
}
