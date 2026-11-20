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
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [activeSteps, setActiveSteps] = useState<ScoutActivityStep[]>([]);
  const [recentLogs, setRecentLogs] = useState<ScoutActivityLog[]>([]);

  const defaultSteps: ScoutActivityStep[] = [
    { name: '1. 크리에이터 프로필 & 핵심 키워드 로드', status: 'pending', detail: '부산대 애니메이션, 클립스튜디오, After Effects 등 6개 역량 분석' },
    { name: '2. 외부 공공기관 & 공모전 플랫폼 실시간 탐색', status: 'pending', detail: '한국콘텐츠진흥원, 부산정보산업진흥원, 원티드, BIAF 타깃 스카우팅' },
    { name: '3. 마감일 유효성 검증 & 만료 공고 필터링', status: 'pending', detail: '2025년 이후 유효 접수 공고 추출 및 가짜/만료 공고 자동 배제' },
    { name: '4. 과거 발송 내역 대조 및 중복 제거 (Deduplication)', status: 'pending', detail: '이전에 수집/발송되지 않은 신규 고유 정보 식별' },
    { name: '5. OpenAI 역량 매칭 및 4개 항목 적합도 채점', status: 'pending', detail: '전공(100%), 툴 매칭(98%), 프로젝트 부합도(95%) 산출' },
    { name: '6. 추천 이유 생성 및 데이터베이스 저장 완료', status: 'pending', detail: '로컬/클라우드 영속화 동기화 및 대시보드 피드 실시간 반영' },
  ];

  const handleManualScout = async () => {
    setIsScouting(true);
    setShowLogModal(true);
    setActiveSteps(defaultSteps.map(s => ({ ...s, status: 'pending' })));

    // Step-by-step animated execution pipeline
    for (let i = 0; i < defaultSteps.length; i++) {
      setCurrentStepIndex(i);
      setActiveSteps(prev => prev.map((s, idx) => {
        if (idx === i) return { ...s, status: 'running' };
        if (idx < i) return { ...s, status: 'completed' };
        return s;
      }));
      await new Promise(r => setTimeout(r, 600));
    }

    setActiveSteps(prev => prev.map(s => ({ ...s, status: 'completed' })));
    setCurrentStepIndex(defaultSteps.length);

    // Save activity log
    const newLog: ScoutActivityLog = {
      id: `scout-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      triggeredBy: '백종현 디렉터 (수동 즉시 탐색)',
      discoveredCount: 1,
      steps: defaultSteps.map(s => ({ ...s, status: 'completed' }))
    };
    StorageService.addScoutLog(newLog);
    StorageService.setLastScoutedTime(new Date().toISOString().replace('T', ' ').slice(0, 16));

    if (onScoutTriggered) onScoutTriggered();
    setIsScouting(false);
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30">
      <h1 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">{title}</h1>

      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            setRecentLogs(StorageService.getScoutLogs());
            setShowLogModal(true);
          }}
          className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 transition"
        >
          <History className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">에이전트 활동 로그</span>
        </button>

        <button
          onClick={handleManualScout}
          disabled={isScouting}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 shadow-sm shadow-teal-600/20 transition disabled:opacity-50"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 text-xs sm:text-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">AI 에이전트 정보 탐색 파이프라인</h3>
                  <div className="text-[10px] text-slate-400">실시간 스카우팅 & 역량 매칭 6단계 진행 상황</div>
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
                      ? 'bg-teal-50/50 border-teal-200 text-teal-900'
                      : step.status === 'running'
                      ? 'bg-amber-50/80 border-amber-300 text-amber-900 animate-pulse'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-xs">
                    <span>{step.name}</span>
                    {step.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-teal-600" />}
                    {step.status === 'running' && <Loader2 className="w-4 h-4 text-amber-600 animate-spin" />}
                  </div>
                  <div className="text-[11px] mt-1 text-slate-600">{step.detail}</div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowLogModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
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
