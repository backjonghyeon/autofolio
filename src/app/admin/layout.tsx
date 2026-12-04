'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Sliders, 
  FileText, 
  Palette, 
  Menu as MenuIcon, 
  Layers, 
  History, 
  Database, 
  Eye, 
  CheckCircle, 
  AlertCircle,
  ExternalLink,
  ShieldAlert,
  LogIn
} from 'lucide-react';
import { AdminStorage } from '@/lib/adminStorage';
import { SiteConfig } from '@/lib/adminTypes';
import { AuthService, AuthSession, ADMIN_EMAIL } from '@/lib/auth';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [publishNote, setPublishNote] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [draftConfig, setDraftConfig] = useState<SiteConfig | null>(null);

  const checkStatus = () => {
    setHasUnsaved(AdminStorage.hasUnpublishedChanges());
    setDraftConfig(AdminStorage.getDraftConfig());
  };

  useEffect(() => {
    const s = AuthService.getSession();
    setSession(s);
    setIsLoading(false);
    checkStatus();
    const interval = setInterval(checkStatus, 1500);
    return () => clearInterval(interval);
  }, [pathname]);

  const handlePublish = () => {
    AdminStorage.publishChanges(publishNote || '백종현 디렉터 사이트 콘텐츠 업데이트');
    setIsPublishModalOpen(false);
    setPublishNote('');
    setHasUnsaved(false);
    alert('홈페이지에 변경사항이 성공적으로 게시되었습니다!');
  };

  const handleLogout = () => {
    AuthService.logout();
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-xs font-bold text-slate-400">
        관리자 권한 확인 중...
      </div>
    );
  }

  // Admin Security Guard: Only bhjbjh1@pusan.ac.kr admin account can access CMS
  if (!session || session.role !== 'admin' || session.email.trim().toLowerCase() !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen bg-[#F5F8FC] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4 border border-red-200">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#002F6C]">관리자 권한 필요 (Access Denied)</h2>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            이 화면은 홈페이지 콘텐츠 및 테마를 관리하는 최고 관리자 전용 제어 콘솔입니다. 오직 <strong>{ADMIN_EMAIL}</strong> 관리자 계정으로 로그인해야 접근할 수 있습니다.
          </p>

          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="/login"
              className="w-full py-2.5 rounded-xl bg-[#005BAC] text-white font-bold text-xs hover:bg-[#002F6C] transition flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-4 h-4" />
              <span>관리자 계정으로 로그인</span>
            </Link>
            <Link
              href="/"
              className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition"
            >
              <span>공개 포트폴리오 메인으로</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: '/admin', label: '관리자 홈', icon: Sliders },
    { href: '/admin/content', label: '섹션 & 텍스트 편집', icon: FileText },
    { href: '/admin/theme', label: '디자인 & 테마 설정', icon: Palette },
    { href: '/admin/menu', label: '메뉴 & 네비게이션', icon: MenuIcon },
    { href: '/admin/projects', label: '프로젝트 게시판 CMS', icon: Layers },
    { href: '/admin/history', label: '변경 이력 & 버전 복원', icon: History },
    { href: '/admin/backup', label: '데이터 백업 & 복구', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {hasUnsaved && (
        <div className="bg-amber-500 text-slate-950 px-6 py-2.5 text-xs font-bold flex items-center justify-between sticky top-0 z-50 shadow-md">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 animate-bounce" />
            <span>수정 중인 미게시 변경사항(Draft)이 있습니다. [게시 승인]을 눌러야 실제 홈페이지에 반영됩니다.</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPreviewOpen(true)}
              className="px-3 py-1 bg-slate-950 text-white rounded-lg hover:bg-slate-800 transition flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>미리보기</span>
            </button>
            <button
              onClick={() => setIsPublishModalOpen(true)}
              className="px-3 py-1 bg-white text-slate-950 rounded-lg hover:bg-slate-100 font-extrabold shadow-sm transition flex items-center gap-1.5"
            >
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>게시 승인 (Publish)</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 flex min-h-0">
        <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0">
          <div>
            <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500 text-slate-950 font-black flex items-center justify-center text-sm">
                  CMS
                </div>
                <div>
                  <div className="font-extrabold text-sm tracking-tight text-white">AUTO FOLIO Admin</div>
                  <div className="text-[10px] text-teal-400 font-bold uppercase">Control Panel v2.0</div>
                </div>
              </div>
            </div>

            <nav className="p-4 space-y-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                      active
                        ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30'
                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-teal-400' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t border-slate-800 space-y-2">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-center justify-between">
              <div>
                <div className="text-slate-400 text-[10px]">인증된 관리자</div>
                <div className="font-bold text-white mt-0.5">{session.name}</div>
              </div>
              <button
                onClick={handleLogout}
                className="text-[10px] text-slate-500 hover:text-red-400"
              >
                로그아웃
              </button>
            </div>

            <Link
              href="/"
              target="_blank"
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-300 transition border border-slate-800"
            >
              <span>실제 홈페이지 새창 열기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </aside>

        <main className="flex-1 bg-slate-900 min-w-0 overflow-y-auto">
          {children}
        </main>
      </div>

      {isPublishModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-slate-950 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span>홈페이지 게시 승인 (Publish)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              수정한 모든 텍스트, 디자인 설정 및 메뉴가 <strong>실제 운영 중인 홈페이지</strong>에 즉시 반영됩니다.
            </p>

            <div className="mt-4">
              <label className="block text-xs font-bold text-slate-300 mb-1">변경 요약 메모</label>
              <input
                type="text"
                value={publishNote}
                onChange={e => setPublishNote(e.target.value)}
                placeholder="예: 캐릭터 원화 소개 문구 및 테마 색상 변경"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="mt-6 flex justify-end gap-2 text-xs font-bold">
              <button
                onClick={() => setIsPublishModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                취소
              </button>
              <button
                onClick={handlePublish}
                className="px-5 py-2 rounded-xl bg-teal-500 text-slate-950 hover:bg-teal-400 font-black"
              >
                최종 게시 승인
              </button>
            </div>
          </div>
        </div>
      )}

      {isPreviewOpen && draftConfig && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-950">
          <div className="h-14 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between text-xs font-bold">
            <div className="flex items-center gap-2 text-amber-400">
              <Eye className="w-4 h-4" />
              <span>미게시 임시저장(Draft) 상태 실시간 미리보기 모드</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setIsPreviewOpen(false);
                  setIsPublishModalOpen(true);
                }}
                className="px-4 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-black hover:bg-teal-400"
              >
                이대로 게시 승인하기
              </button>
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                미리보기 닫기
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-white text-slate-900 p-8">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold text-center">
                아래 화면은 관리자 페이지에서 수정한 내용이 반영된 사전 시뮬레이션입니다.
              </div>

              {draftConfig.sections.hero.enabled && (
                <div className="text-center py-12 border-b border-slate-200">
                  <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
                    {draftConfig.sections.hero.badge}
                  </span>
                  <h1 className="text-4xl font-extrabold text-slate-900 mt-6">
                    {draftConfig.sections.hero.title} <br />
                    <span style={{ color: draftConfig.theme.primaryColor }}>
                      {draftConfig.sections.hero.highlightText}
                    </span>
                  </h1>
                  <p className="mt-4 text-slate-600 max-w-xl mx-auto text-sm">
                    {draftConfig.sections.hero.subtitle}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
