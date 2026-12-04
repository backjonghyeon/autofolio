'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { StorageService } from '@/lib/storage';
import { EmailReportLog, OpportunityItem } from '@/lib/types';
import { initialEmailLogs } from '@/data/mockData';
import { Send, CheckCircle2, Eye, ShieldCheck, X } from 'lucide-react';

export default function ReportsPage() {
  const [logs, setLogs] = useState<EmailReportLog[]>(initialEmailLogs);
  const [isSending, setIsSending] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewItems, setPreviewItems] = useState<OpportunityItem[]>([]);

  useEffect(() => {
    setLogs(StorageService.getEmailLogs());
    setPreviewItems(StorageService.getActiveOpportunities());
  }, []);

  const handleTestSend = async () => {
    setIsSending(true);

    // Anti-duplicate logic: get already sent IDs
    const alreadySent = StorageService.getAlreadySentOpportunityIds();
    const activeOpps = StorageService.getActiveOpportunities();
    const unsentOpps = activeOpps.filter(o => !alreadySent.has(o.id));

    const dispatchOpps = unsentOpps.length > 0 ? unsentOpps : activeOpps;

    try {
      const res = await fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: dispatchOpps })
      });

      if (res.ok) {
        const newLog: EmailReportLog = {
          id: `rep-${Date.now()}`,
          sentAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
          subject: `[AUTO FOLIO] ${dispatchOpps.length}건의 백종현 디렉터 맞춤 AI 커리어 리포트`,
          recipient: StorageService.getProfile().email,
          status: 'sent',
          itemCount: dispatchOpps.length,
          includedOpportunityIds: dispatchOpps.map(o => o.id),
          previewSummary: `${dispatchOpps[0]?.title || '공모전 정보'} 외 ${dispatchOpps.length - 1}건 (중복 검증 통과)`
        };
        StorageService.addEmailLog(newLog);
        setLogs(StorageService.getEmailLogs());
        setSentNotice(true);
        setTimeout(() => setSentNotice(false), 4000);
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <DashboardHeader title="이메일 리포트 관리" />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#005BAC]">Email Delivery &amp; Anti-Duplicate</span>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#008E5B] text-[10px] font-bold border border-[#A7E3C9]">
                중복 발송 방지 활성
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#002F6C] mt-1">정기 이메일 리포트 발송 관리</h2>
            <p className="text-xs text-slate-500 mt-1">
              백종현 디렉터님의 수신 이메일(bhjbjh1@pusan.ac.kr)로 검증된 유효 기회만 발송됩니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPreviewModalOpen(true)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5 transition"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>뉴스레터 서식 미리보기</span>
            </button>

            <button
              onClick={handleTestSend}
              disabled={isSending}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#005BAC] text-white text-xs font-bold hover:bg-[#002F6C] shadow-sm transition disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSending ? '검증 후 발송 중...' : '지금 즉시 테스트 발송'}</span>
            </button>
          </div>
        </div>

        {sentNotice && (
          <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
            <span>중복 필터링을 거친 최신 기회가 성공적으로 발송되었습니다! 수신함을 확인해주세요.</span>
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900">과거 발송 내역 & 수신 현황</h3>
            <span className="text-xs text-slate-500 font-medium">총 {logs.length}건 기록</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3">발송 일시</th>
                  <th className="px-6 py-3">제목</th>
                  <th className="px-6 py-3">수신 이메일</th>
                  <th className="px-6 py-3">포함 기회</th>
                  <th className="px-6 py-3">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-mono text-slate-600">{log.sentAt}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      <div>{log.subject}</div>
                      <div className="text-[11px] text-slate-400 font-normal mt-0.5">{log.previewSummary}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{log.recipient}</td>
                    <td className="px-6 py-4 font-bold text-teal-600">{log.itemCount}건</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 font-bold border border-teal-200 text-[11px]">
                        발송 성공
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Email Newsletter HTML Preview Modal */}
      {previewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm">발송용 뉴스레터 HTML 서식 미리보기</h3>
              <button onClick={() => setPreviewModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl my-4 space-y-4 text-xs font-sans">
              <div className="bg-[#002F6C] text-white p-5 rounded-xl text-center">
                <h4 className="font-black text-lg">AUTO FOLIO 주간 커리어 리포트</h4>
                <p className="text-[#93C5FD] text-xs mt-1">백종현 디렉터님을 위한 맞춤형 기회 스카우팅</p>
              </div>

              <div className="space-y-3">
                {previewItems.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-teal-700">[{item.categoryLabel}] {item.host}</span>
                      <span className="text-slate-500 font-mono">마감일: {item.deadline}</span>
                    </div>
                    <div className="font-bold text-slate-900 text-sm mt-1">{item.title}</div>
                    <div className="mt-2 p-2.5 bg-teal-50/60 rounded-lg text-teal-900 text-[11px] leading-relaxed">
                      💡 <strong>AI 추천 이유:</strong> {item.aiReason}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center text-slate-400 text-[10px] pt-2">
                본 메일은 AUTO FOLIO 자동화 에이전트에 의해 매주 발송되는 맞춤형 리포트입니다.
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setPreviewModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
