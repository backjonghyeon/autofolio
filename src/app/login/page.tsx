'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Lock, AlertCircle } from 'lucide-react';
import { AuthService, ADMIN_EMAIL } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const res = AuthService.login(email, password);
    if (res.success && res.session) {
      router.push('/dashboard');
    } else {
      setError(res.message || '로그인에 실패했습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 group mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#005BAC] flex items-center justify-center text-white shadow-sm shadow-[#005BAC]/20 group-hover:bg-[#002F6C] transition">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-2xl text-[#002F6C] tracking-tight">AUTO FOLIO</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-[#002F6C]">
          관리자 전용 로그인 & 권한 인증
        </h2>
        <p className="mt-2 text-xs text-slate-500">
          일반 방문자는 공개 포트폴리오를 열람하며, 지정된 관리자 계정({ADMIN_EMAIL})만 대시보드 및 사이트 수정 권한을 가집니다.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-2xl sm:px-10">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">관리자 이메일 계정</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={ADMIN_EMAIL}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#005BAC] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">비밀번호</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="비밀번호를 입력하세요"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#005BAC] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#005BAC] text-white font-bold text-xs hover:bg-[#002F6C] shadow-sm transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>관리자 인증 로그인</span>
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="p-3 rounded-xl bg-[#F0F6FF] border border-[#005BAC]/20 text-[11px] text-[#002F6C] flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#008E5B] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">단일 관리자 보안 정책 적용</div>
                <div className="text-slate-600 mt-0.5">
                  오직 <span className="font-semibold text-[#005BAC]">{ADMIN_EMAIL}</span> 계정만 관리자 CMS 및 프로젝트 편집 권한이 부여됩니다.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-slate-500 hover:text-[#005BAC] font-semibold inline-flex items-center gap-1">
              <span>← 공개 포트폴리오 메인으로 돌아가기</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
