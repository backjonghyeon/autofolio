'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { StorageService } from '@/lib/storage';
import { EmailReportLog } from '@/lib/types';
import { initialEmailLogs } from '@/data/mockData';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ReportsPage() {
  const [logs, setLogs] = useState<EmailReportLog[]>(initialEmailLogs);
  const [isSending, setIsSending] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    setLogs(StorageService.getEmailLogs());
  }, []);

  const handleTestSend = async () => {
    setIsSending(true);
    try {
      const res = await fetch('/api/email/send', { method: 'POST' });
      if (res.ok) {
        const newLog: EmailReportLog = {
          id: `rep-${Date.now()}`,
          sentAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
          subject: '[AUTO FOLIO] 즉시 발송된 맞춤형 AI 커리어 리포트',
          recipient: StorageService.getProfile().email,
          status: 'sent',
          itemCount: 4,
          previewSummary: '백종현 디렉터님의 즉시 요청에 의해 수집된 최신 캐릭터 공모전 4건이 발송되었습니다.'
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
            <span className="text-xs font-bold text-teal-600">Email Delivery Engine</span>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">정기 이메일 발송 관리</h2>
            <p className="text-xs text-slate-500 mt-1">
              백종현 디렉터님의 이메일(bhjbjh1@pusan.ac.kr)로 주간 리포트가 자동 전송됩니다.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleTestSend}
              disabled={isSending}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 shadow-sm transition disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSending ? '전송 중...' : '지금 즉시 테스트 리포트 발송'}</span>
            </button>
          </div>
        </div>

        {sentNotice && (
          <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
            <span>이메일 리포트가 성공적으로 발송되었습니다! 수신함을 확인해주세요.</span>
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-bold text-base text-slate-900">과거 발송 내역</h3>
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
                    <td className="px-6 py-4 font-bold text-slate-900">{log.subject}</td>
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
    </div>
  );
}
