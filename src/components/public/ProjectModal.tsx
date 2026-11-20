import { ProjectItem } from '@/lib/types';
import { X, Calendar, User, Wrench, CheckCircle2 } from 'lucide-react';

interface Props {
  project: ProjectItem;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-slate-200 sticky top-0 bg-white z-10">
          <div>
            <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{project.categoryLabel}</span>
            <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
            <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 font-medium block">제작 기간</span>
              <span className="text-slate-800 font-semibold mt-0.5 block">{project.period}</span>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">담당 역할</span>
              <span className="text-slate-800 font-semibold mt-0.5 block">{project.role}</span>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">사용 툴</span>
              <span className="text-slate-800 font-semibold mt-0.5 block">{project.tools.join(', ')}</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">프로젝트 개요</h4>
            <p className="text-slate-600 text-sm leading-relaxed">{project.summary}</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3">상세 제작 과정 (Production Process)</h4>
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-bold text-teal-600">1. 기획 및 콘셉트</span>
                <p className="text-xs text-slate-600 mt-1">{project.process.planning}</p>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-bold text-teal-600">2. 디자인 및 에셋 제작</span>
                <p className="text-xs text-slate-600 mt-1">{project.process.design}</p>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-bold text-teal-600">3. 본 제작 및 모션 연출</span>
                <p className="text-xs text-slate-600 mt-1">{project.process.production}</p>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-bold text-teal-600">4. 최종 결과 및 성과</span>
                <p className="text-xs text-slate-600 mt-1">{project.process.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
