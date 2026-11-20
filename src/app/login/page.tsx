'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, Shield, User, Lock, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AuthService } from '@/lib/auth';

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
      if (res.session.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } else {
      setError(res.message || '로그인에 실패했습니다.');
    }
  };

  const handleQuickLogin = (role: 'admin' | 'user') => {
    AuthService.quickLogin(role);
    if (role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 group mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm shadow-teal-500/20 group-hover:bg-teal-700 transition">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-2xl text-slate-900 tracking-tight">AUTO FOLIO</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          시스템 로그인 & 권한 인증
        </h2>
        <p className="mt-2 text-xs text-slate-500">
          일반 방문자는 공개 포트폴리오를 열람하며, 인증된 사용자 및 관리자만 내부 대시보드에 접근할 수 있습니다.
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
              <label className="block font-bold text-slate-700 mb-1">이메일 계정</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="bhjbjh1@pusan.ac.kr 또는 admin@autofolio.dev"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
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
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 shadow-sm transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>인증 로그인</span>
            </button>
          </form>

          {/* Quick Demo Login Buttons */}
          <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
            <span className="text-[11px] font-bold text-slate-400 block text-center uppercase tracking-wider">
              테스트 & 시연용 1-Click 바로 로그인
            </span>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleQuickLogin('user')}
                className="p-3 rounded-xl border border-teal-200 bg-teal-50/60 hover:bg-teal-100/60 transition text-left"
              >
                <div className="flex items-center gap-1.5 text-teal-800 font-bold text-xs">
                  <User className="w-3.5 h-3.5 text-teal-600" />
                  <span>백종현 (사용자)</span>
                </div>
                <div className="text-[10px] text-teal-600 mt-1">AI 대시보드 바로가기</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="p-3 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 transition text-left"
              >
                <div className="flex items-center gap-1.5 text-white font-bold text-xs">
                  <Shield className="w-3.5 h-3.5 text-teal-400" />
                  <span>최고 관리자</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1">관리자 CMS 바로가기</div>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-slate-500 hover:text-teal-600 font-semibold inline-flex items-center gap-1">
              <span>← 공개 포트폴리오 메인으로 돌아가기</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
