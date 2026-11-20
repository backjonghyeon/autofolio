'use client';

import { useState } from 'react';
import { AdminStorage } from '@/lib/adminStorage';
import { StorageService } from '@/lib/storage';
import { Download, Upload, CheckCircle } from 'lucide-react';

export default function BackupPage() {
  const [restoreNotice, setRestoreNotice] = useState(false);

  const handleExportBackup = () => {
    const backupData = {
      exportedAt: new Date().toISOString(),
      siteConfig: AdminStorage.getPublishedConfig(),
      profile: StorageService.getProfile(),
      projects: StorageService.getProjects(),
      opportunities: StorageService.getOpportunities(),
      versions: AdminStorage.getVersions(),
      auditLogs: AdminStorage.getAuditLogs()
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autofolio_backup_backjonghyeon_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.siteConfig) {
          AdminStorage.saveDraftConfig(data.siteConfig);
          AdminStorage.publishChanges('JSON 백업 파일 복원');
        }
        if (data.projects) StorageService.saveProjects(data.projects);
        if (data.profile) StorageService.saveProfile(data.profile);

        setRestoreNotice(true);
        setTimeout(() => setRestoreNotice(false), 4000);
      } catch (err) {
        alert('올바른 백업 JSON 파일 형식이 아닙니다.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="pb-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white">데이터 백업 & 복구</h1>
        <p className="text-xs text-slate-400 mt-1">
          홈페이지 설정, 텍스트, 프로젝트 갤러리 및 데이터 일체를 단일 파일로 백업하거나 복원합니다.
        </p>
      </div>

      {restoreNotice && (
        <div className="p-4 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>백업 데이터가 성공적으로 복구되어 홈페이지에 반영되었습니다!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4">
              <Download className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-sm text-white">전체 데이터 다운로드 (JSON 백업)</h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              현재 사이트의 모든 텍스트, 디자인 설정, 등록된 프로젝트 데이터를 파일로 PC에 보관합니다.
            </p>
          </div>

          <button
            onClick={handleExportBackup}
            className="mt-6 w-full py-2.5 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>백업 파일 내보내기 (.json)</span>
          </button>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center mb-4">
              <Upload className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-sm text-white">백업 파일로 복원 (Restore)</h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              이전에 내려받은 JSON 백업 파일을 업로드하여 사이트를 해당 시점으로 즉각 복구합니다.
            </p>
          </div>

          <label className="mt-6 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer border border-slate-700">
            <Upload className="w-4 h-4" />
            <span>백업 파일 선택 및 복구</span>
            <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
}
