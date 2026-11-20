'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  FileText, 
  Palette, 
  Menu as MenuIcon, 
  Layers, 
  Clock, 
  ArrowRight,
} from 'lucide-react';
import { AdminStorage } from '@/lib/adminStorage';
import { SiteConfig, AuditLogItem } from '@/lib/adminTypes';

export default function AdminDashboardPage() {
  const [config, setConfig] = useState<SiteConfig>(AdminStorage.getPublishedConfig());
  const [logs, setLogs] = useState<AuditLogItem[]>([]);

  useEffect(() => {
    setConfig(AdminStorage.getPublishedConfig());
    setLogs(AdminStorage.getAuditLogs().slice(0, 5));
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-400">ADMIN CONTROL TOWER</span>
          <h1 className="text-2xl font-extrabold text-white mt-1">백종현 디렉터 전용 CMS 콘솔</h1>
          <p className="text-xs text-slate-400 mt-1">
            코딩 없이 사이트 텍스트, 브랜드 디자인, 메뉴 구성 및 갤러리를 관리하고 1-Click 게시 승인합니다.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs bg-slate-900 border border-slate-800 px-4 py-3 rounded-xl">
          <Clock className="w-4 h-4 text-teal-400" />
          <div>
            <div className="text-slate-400 text-[10px]">최종 배포 버전 (v{config.version})</div>
            <div className="font-bold text-white">{config.lastPublishedAt}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link
          href="/admin/content"
          className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-teal-500/50 transition group"
        >
          <FileText className="w-6 h-6 text-teal-400 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="font-bold text-sm text-white">섹션 & 텍스트 편집</h3>
          <p className="text-[11px] text-slate-400 mt-1">헤드라인, 소개글, 배너 문구 수정</p>
        </Link>

        <Link
          href="/admin/theme"
          className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-teal-500/50 transition group"
        >
          <Palette className="w-6 h-6 text-teal-400 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="font-bold text-sm text-white">디자인 & 테마 설정</h3>
          <p className="text-[11px] text-slate-400 mt-1">브랜드 대표 색상, 글꼴, 모서리 곡률</p>
        </Link>

        <Link
          href="/admin/menu"
          className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-teal-500/50 transition group"
        >
          <MenuIcon className="w-6 h-6 text-teal-400 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="font-bold text-sm text-white">메뉴 & 네비게이션</h3>
          <p className="text-[11px] text-slate-400 mt-1">상단 메뉴 순서 변경 및 섹션 ON/OFF</p>
        </Link>

        <Link
          href="/admin/projects"
          className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-teal-500/50 transition group"
        >
          <Layers className="w-6 h-6 text-teal-400 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="font-bold text-sm text-white">프로젝트 게시판 CMS</h3>
          <p className="text-[11px] text-slate-400 mt-1">작업물 등록, 수정, 삭제 관리</p>
        </Link>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm text-white">최근 관리자 변경 감사 로그 (Audit Trail)</h3>
          <Link href="/admin/history" className="text-xs text-teal-400 hover:underline flex items-center gap-1">
            <span>전체 이력 보기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-800 text-xs">
          {logs.map(log => (
            <div key={log.id} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-bold text-teal-400">[{log.action}]</span>{' '}
                <span className="text-slate-200">{log.details}</span>
              </div>
              <div className="text-slate-500 font-mono text-[11px]">{log.timestamp}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
