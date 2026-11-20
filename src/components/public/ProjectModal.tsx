import { ProjectItem } from '@/lib/types';
import { X, Calendar, User, Wrench, CheckCircle2, AlertTriangle, Layers, Trophy } from 'lucide-react';

interface Props {
  project: ProjectItem;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden my-8 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 sticky top-0 bg-white z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{project.categoryLabel}</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs text-slate-500 font-medium">{project.teamSize}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mt-0.5">{project.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm">
          {/* Main Visual */}
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
            <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
          </div>

          {/* Quick Meta Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 font-medium block">제작 기간</span>
              <span className="text-slate-800 font-bold mt-0.5 block">{project.period}</span>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">담당 역할 & 기여도</span>
              <span className="text-slate-800 font-bold mt-0.5 block">{project.role}</span>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">사용 툴셋</span>
              <span className="text-slate-800 font-bold mt-0.5 block">{project.tools.join(', ')}</span>
            </div>
          </div>

          {/* Background & Summary */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">1. 제작 배경 및 기획 의도</h4>
            <p className="text-slate-600 leading-relaxed bg-slate-50/70 p-3.5 rounded-xl border border-slate-200/80">
              {project.process.background}
            </p>
          </div>

          {/* Detailed Production Process */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3">2. 상세 제작 과정 (Production Pipeline)</h4>
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-bold text-teal-700">A. 콘셉트 수립 및 무드보드</span>
                <p className="text-slate-600 mt-1">{project.process.planning}</p>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-bold text-teal-700">B. 캐릭터 원화 및 턴어라운드 제도</span>
                <p className="text-slate-600 mt-1">{project.process.design}</p>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-bold text-teal-700">C. 컷아웃 모션 애니메이션 & 합성</span>
                <p className="text-slate-600 mt-1">{project.process.production}</p>
              </div>
            </div>
          </div>

          {/* Troubleshooting Highlight Box */}
          <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs">
            <div className="font-bold text-amber-900 flex items-center gap-1.5 mb-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>기술적 난제 및 문제 해결 과정 (Troubleshooting)</span>
            </div>
            <p className="text-amber-950 leading-relaxed">
              {project.process.troubleshooting}
            </p>
          </div>

          {/* Outcome & Metrics */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-teal-600" />
              <span>3. 최종 성과 및 배운 점</span>
            </h4>
            <p className="text-slate-600 leading-relaxed mb-2">
              {project.process.outcome}
            </p>
            {project.metrics && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                <span>공식 성과: {project.metrics}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
