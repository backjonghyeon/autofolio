'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { StorageService } from '@/lib/storage';
import { UserProfile } from '@/lib/types';
import { initialProfile } from '@/data/mockData';
import { AuthService, AuthSession } from '@/lib/auth';
import { ShieldAlert, LogIn, ArrowLeft } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentSession = AuthService.getSession();
    setSession(currentSession);
    setProfile(StorageService.getProfile());
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs font-bold text-slate-500">
        인증 상태 확인 중...
      </div>
    );
  }

  // General visitor guard: If not authenticated, require login!
  if (!session) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#F0F6FF] text-[#005BAC] flex items-center justify-center mx-auto mb-4 border border-[#BFD8F2]">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#002F6C]">회원 전용 대시보드 접근 제한</h2>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            AI 추천 정보 및 개인 커리어 대시보드는 <strong>백종현 디렉터(bhjbjh1@pusan.ac.kr)</strong> 계정으로 로그인해야 접근할 수 있습니다.
          </p>

          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="/login"
              className="w-full py-2.5 rounded-xl bg-[#005BAC] text-white font-bold text-xs hover:bg-[#002F6C] transition flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-4 h-4" />
              <span>로그인 페이지로 이동</span>
            </Link>
            <Link
              href="/"
              className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-[#F4F8FD] transition flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>공개 포트폴리오 메인으로</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-white">
      <DashboardSidebar profile={profile} />
      <div className="flex-1 flex flex-col min-w-0">
        {children}
      </div>
    </div>
  );
}
