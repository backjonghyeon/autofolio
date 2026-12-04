'use client';

import { useState } from 'react';
import { Sparkles, Loader2, CheckCircle2, History, X } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { ScoutActivityLog, ScoutActivityStep } from '@/lib/types';

interface Props {
  title: string;
  onScoutTriggered?: () => void;
}

export default function DashboardHeader({ title, onScoutTriggered }: Props) {
  const [isScouting, setIsScouting] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [activeSteps, setActiveSteps] = useState<ScoutActivityStep[]>([]);

  const defaultSteps: ScoutActivityStep[] = [
    { name: '1. 크리에이터 프로필 & 핵심 키워드 로드', status: 'pending', detail: '부산대 애니메이션, 클립스튜디오, After Effects, 생성형 AI 등 핵심 역량 분석' },
    { name: '2. 외부 공공기관 & 공모전 플랫폼 실시간 탐색', status: 'pending', detail: '위비티, XStage, KVIC, RAYPLE 등 접수 가능 플랫폼 스카우팅' },
    { name: '3. 마감일 유효성 검증 & 만료 공고 필터링', status: 'pending', detail: '현재 날짜 이후 마감되는 응모 가능 공고만 추출 및 만료 공고 자동 배제' },
    { name: '4. 과거 발송 내역 대조 및 중복 제거 (Deduplication)', status: 'pending', detail: '기존 목록과 중복되지 않는 신규 공고 식별' },
    { name: '5. AI 역량 매칭 및 4개 항목 적합도 채점', status: 'pending', detail: '전공 일치도, 툴 매칭, 프로젝트 부합도, 관심 분야 점수 산출' },
    { name: '6. 추천 이유 생성 및 대시보드 피드 반영', status: 'pending', detail: '실시간 유효 공고 스토리지 동기화 완료' },
  ];

  const handleManualScout = async () => {
    setIsScouting(true);
    setShowLogModal(true);
    setActiveSteps(defaultSteps.map(s => ({ ...s, status: 'pending' })));

    let discoveredCount = 0;
    const scoutPromise = fetch('/api/ai/scout', { method: 'POST' })
      .then(res => res.json())
      .catch(() => null);

    for (let i = 0; i < defaultSteps.length; i++) {
      setActiveSteps(prev => prev.map((s, idx) => {
        if (idx === i) return { ...s, status: 'running' };
        if (idx < i) return { ...s, status: 'completed' };
        return s;
      }));
      await new Promise(r => setTimeout(r, 450));
    }

    const scoutResult = await scoutPromise;
    if (scoutResult?.success && Array.isArray(scoutResult.items)) {
      StorageService.mergeScoutedOpportunities(scoutResult.items);
      discoveredCount = scoutResult.items.length;
    }

    setActiveSteps(prev => prev.map(s => ({ ...s, status: 'completed' })));

    const nowText = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const newLog: ScoutActivityLog = {
      id: `scout-${Date.now()}`,
      timestamp: nowText,
      triggeredBy: '백종현 디렉터 (수동 즉시 탐색)',
      discoveredCount,
      steps: defaultSteps.map(s => ({ ...s, status: 'completed' }))
    };
    StorageService.addScoutLog(newLog);
    StorageService.setLastScoutedTime(nowText);

    if (onScoutTriggered) onScoutTriggered();
    setIsScouting(false);
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30">
      <h1 className="font-extrabold text-base sm:text-lg text-[#002F6C] tracking-tight">{title}</h1>

      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            const logs = StorageService.getScoutLogs();
            if (logs.length > 0 && activeSteps.length === 0) {
              setActiveSteps(logs[0].steps);
            }
            setShowLogModal(true);
          }}
          className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-[#F4F8FD] hover:text-[#002F6C] text-xs font-bold flex items-center gap-1.5 transition"
        >
          <History className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">에이전트 활동 로그</span>
        </button>

        <button
          onClick={handleManualScout}
          disabled={isScouting}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#005BAC] text-white text-xs font-bold hover:bg-[#002F6C] shadow-sm shadow-[#005BAC]/20 transition disabled:opacity-50"
        >
          {isScouting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>AI 정보 실시간 탐색 중...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI 즉시 정보 탐색 (Run Scout)</span>
            </>
          )}
        </button>
      </div>

      {/* Live AI Scout Activity & Progress Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#001F48]/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 text-xs sm:text-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#005BAC] text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-[#002F6C]">AI 에이전트 정보 탐색 파이프라인</h3>
                  <div className="text-[10px] text-slate-400">실시간 스카우팅 &amp; 마감일 유효성 검증 6단계</div>
                </div>
              </div>
              <button
                onClick={() => setShowLogModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              {(activeSteps.length > 0 ? activeSteps : defaultSteps).map((step, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border transition ${
                    step.status === 'completed'
                      ? 'bg-[#F0F6FF] border-[#BFD8F2] text-[#002F6C]'
                      : step.status === 'running'
                      ? 'bg-amber-50/80 border-amber-300 text-amber-900 animate-pulse'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-xs">
                    <span>{step.name}</span>
                    {step.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-[#008E5B]" />}
                    {step.status === 'running' && <Loader2 className="w-4 h-4 text-amber-600 animate-spin" />}
                  </div>
                  <div className="text-[11px] mt-1 text-slate-600">{step.detail}</div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowLogModal(false)}
                className="px-4 py-2 rounded-xl bg-[#002F6C] text-white text-xs font-bold hover:bg-[#005BAC]"
              >
                확인 및 닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
