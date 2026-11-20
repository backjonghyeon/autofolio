'use client';

import { useState, useEffect } from 'react';
import { AdminStorage } from '@/lib/adminStorage';
import { VersionSnapshot } from '@/lib/adminTypes';
import { RotateCcw, CheckCircle2 } from 'lucide-react';

export default function HistoryPage() {
  const [versions, setVersions] = useState<VersionSnapshot[]>([]);
  const [rollbackNotice, setRollbackNotice] = useState(false);

  const loadData = () => {
    setVersions(AdminStorage.getVersions());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRollback = (ver: VersionSnapshot) => {
    if (confirm(`정말로 버전 v${ver.version} (${ver.note}) 상태로 홈페이지를 복원하시겠습니까?`)) {
      AdminStorage.rollbackToVersion(ver.id);
      loadData();
      setRollbackNotice(true);
      setTimeout(() => setRollbackNotice(false), 4000);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="pb-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white">변경 이력 및 이전 버전 복원 (Rollback)</h1>
        <p className="text-xs text-slate-400 mt-1">
          게시 승인될 때마다 자동으로 스냅샷이 보관되며, 클릭 한 번으로 이전 버전으로 안전하게 복원할 수 있습니다.
        </p>
      </div>

      {rollbackNotice && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>선택한 버전으로 사이트 설정이 성공적으로 롤백되었습니다!</span>
        </div>
      )}

      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-slate-800">
          <h2 className="font-bold text-sm text-white">보관된 버전 스냅샷 목록</h2>
        </div>

        <div className="divide-y divide-slate-800 text-xs">
          {versions.length > 0 ? (
            versions.map(ver => (
              <div key={ver.id} className="p-4 flex items-center justify-between hover:bg-slate-900/50">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-400 font-mono font-bold text-[11px]">
                      v{ver.version}
                    </span>
                    <span className="font-bold text-white text-sm">{ver.note}</span>
                  </div>
                  <div className="text-slate-400 text-[11px] mt-1">
                    게시자: {ver.author} | 일시: {ver.timestamp} | 브랜드 컬러: {ver.config.theme.primaryName}
                  </div>
                </div>

                <button
                  onClick={() => handleRollback(ver)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-300 font-bold text-xs flex items-center gap-1.5 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>이 버전으로 복원</span>
                </button>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs">
              아직 추가 게시된 버전 스냅샷이 없습니다. 관리자 상단에서 [게시 승인]을 진행하면 스냅샷이 자동 생성됩니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
