'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Menu, X, ArrowUpRight, ShieldCheck, LogIn, User } from 'lucide-react';
import { MenuItemConfig } from '@/lib/adminTypes';
import { AuthService, AuthSession } from '@/lib/auth';

interface Props {
  menus?: MenuItemConfig[];
}

export default function Navbar({ menus }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(AuthService.getSession());
  }, []);

  const displayMenus = menus && menus.length > 0
    ? menus.filter(m => m.enabled)
    : [
        { id: '1', label: '소개', href: '#about', enabled: true, order: 1 },
        { id: '2', label: '프로젝트', href: '#projects', enabled: true, order: 2 },
        { id: '3', label: '보유 기술', href: '#skills', enabled: true, order: 3 },
        { id: '4', label: 'AI 에이전트', href: '#agent', enabled: true, order: 4 },
        { id: '5', label: '연락처', href: '#contact', enabled: true, order: 5 },
      ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-[#005BAC] flex items-center justify-center text-white shadow-xs shadow-[#005BAC]/20 group-hover:bg-[#002F6C] transition">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg text-[#002F6C] tracking-tight leading-none">
                백종현 <span className="text-[#005BAC] font-bold">AUTO FOLIO</span>
              </span>
              <span className="text-[10px] text-[#008E5B] font-bold tracking-wider uppercase">
                PNU Animation &amp; AI Media
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {displayMenus.map(item => (
              <Link
                key={item.id}
                href={item.href}
                className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-teal-600 transition"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <>
                {AuthService.isAdmin() && (
                  <Link
                    href="/admin"
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-[#002F6C] text-xs font-bold hover:bg-[#F0F6FF] transition flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#008E5B]" />
                    <span>관리자 CMS</span>
                  </Link>
                )}

                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#005BAC] text-white text-xs sm:text-sm font-bold hover:bg-[#002F6C] shadow-xs shadow-[#005BAC]/20 transition group"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>내 AI 대시보드</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#002F6C] text-white text-xs sm:text-sm font-bold hover:bg-[#005BAC] transition"
              >
                <LogIn className="w-3.5 h-3.5 text-[#7DD3FC]" />
                <span>로그인 / 대시보드 접속</span>
              </Link>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          {displayMenus.map(item => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-700"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            {session ? (
              <>
                {AuthService.isAdmin() && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="w-full flex justify-center items-center gap-2 py-2.5 rounded-xl border border-slate-200 text-[#002F6C] font-bold text-xs"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#008E5B]" />
                    <span>관리자 CMS 열기</span>
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex justify-center items-center gap-2 py-2.5 rounded-xl bg-[#005BAC] text-white font-bold text-xs shadow-sm"
                >
                  <User className="w-4 h-4" />
                  <span>내 AI 대시보드 열기</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex justify-center items-center gap-2 py-2.5 rounded-xl bg-[#002F6C] text-white font-bold text-xs shadow-sm"
              >
                <LogIn className="w-4 h-4 text-[#7DD3FC]" />
                <span>로그인 / 대시보드 접속</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
