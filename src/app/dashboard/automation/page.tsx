import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { Workflow, Database, CheckCircle2 } from 'lucide-react';

export default function AutomationPage() {
  return (
    <div>
      <DashboardHeader title="n8n 자동화 & 인프라 설정" />

      <main className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#005BAC] text-white flex items-center justify-center font-bold">
              <Workflow className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-slate-900">n8n 스케줄러 & 웹훅 구성</h2>
              <p className="text-xs text-slate-500">주간 자동 크롤링과 데이터 분석 파이프라인의 핵심 엔드포인트입니다.</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
            <div>
              <span className="font-bold text-slate-700">웹훅 수신 엔드포인트 (Webhook URL)</span>
              <div className="mt-1 p-2 bg-white rounded border border-slate-200 font-mono text-[#005BAC] select-all">
                https://autofolio-one.vercel.app/api/webhooks/n8n
              </div>
            </div>
            <div>
              <span className="font-bold text-slate-700">실행 주기 (Cron Schedule)</span>
              <div className="mt-1 font-mono text-slate-600">
                매주 월요일 오전 09:00 (KST) : <code>0 0 * * 1</code>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-slate-900">데이터 영속화 및 클라우드 동기화</h2>
              <p className="text-xs text-slate-500">프로필, 프로젝트, 수집 기회 및 발송 이력이 안전하게 보관됩니다.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#006B44] bg-[#ECFDF5] px-3 py-2 rounded-xl border border-[#A7E3C9]">
            <CheckCircle2 className="w-4 h-4 text-[#008E5B]" />
            <span>로컬 스토리지 자동 백업 및 클라우드 실시간 동기화 모드가 정상 활성화되어 있습니다.</span>
          </div>
        </div>
      </main>
    </div>
  );
}
