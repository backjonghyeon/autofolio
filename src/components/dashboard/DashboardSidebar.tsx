'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Sparkles, 
  Bookmark, 
  UserCheck, 
  Mail, 
  Workflow, 
  ArrowLeft,
  ShieldCheck
} from 'lucide-react';
import { UserProfile } from '@/lib/types';

interface Props {
  profile: UserProfile;
}

export default function DashboardSidebar({ profile }: Props) {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: '대시보드 홈', icon: LayoutDashboard },
    { href: '/dashboard/recommendations', label: 'AI 추천 정보', icon: Sparkles },
    { href: '/dashboard/saved', label: '저장 정보 (북마크)', icon: Bookmark },
    { href: '/dashboard/profile', label: '프로필 & 관심분야', icon: UserCheck },
    { href: '/dashboard/reports', label: '이메일 리포트', icon: Mail },
    { href: '/dashboard/automation', label: 'n8n 자동화 인프라', icon: Workflow },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 h-screen sticky top-0">
      <div>
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-200">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-900 tracking-tight">AUTO FOLIO</div>
              <div className="text-[10px] text-teal-600 font-bold uppercase">Teal Mode v2.4</div>
            </div>
          </Link>
        </div>

        <nav className="p-4 space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-teal-50 text-teal-700 border border-teal-200/80 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-teal-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 space-y-2">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-200">
          <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
            JH
          </div>
          <div className="truncate flex-1">
            <div className="text-xs font-bold text-slate-800 truncate">{profile.name} 디렉터</div>
            <div className="text-[10px] text-slate-400 truncate">{profile.email}</div>
          </div>
        </div>

        <Link
          href="/admin"
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
          <span>관리자 CMS 콘솔</span>
        </Link>

        <Link
          href="/"
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>공개 포트폴리오로 복귀</span>
        </Link>
      </div>
    </aside>
  );
}
