import { OpportunityItem } from '@/lib/types';
import { Bookmark, ExternalLink, Calendar, Building, Sparkles } from 'lucide-react';

interface Props {
  item: OpportunityItem;
  onToggleBookmark: (id: string) => void;
}

export default function OpportunityCard({ item, onToggleBookmark }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-teal-500/40 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
              {item.categoryLabel}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-600" />
              <span>{item.matchScore}% 적합</span>
            </span>
          </div>

          <button
            onClick={() => onToggleBookmark(item.id)}
            className={`p-2 rounded-xl border transition ${
              item.isBookmarked
                ? 'bg-teal-50 border-teal-200 text-teal-600'
                : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
            }`}
            title={item.isBookmarked ? '북마크 해제' : '북마크 저장'}
          >
            <Bookmark className={`w-4 h-4 ${item.isBookmarked ? 'fill-teal-600' : ''}`} />
          </button>
        </div>

        <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
          {item.title}
        </h3>
        <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
          <span className="inline-flex items-center gap-1">
            <Building className="w-3.5 h-3.5" />
            <span>{item.host}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>마감일: {item.deadline}</span>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
          {item.summary}
        </p>

        <div className="mt-4 p-3.5 rounded-xl bg-teal-50/60 border border-teal-200/70 text-xs">
          <div className="font-bold text-teal-900 flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>AI 맞춤 추천 이유</span>
          </div>
          <p className="text-teal-800 leading-relaxed font-medium">
            {item.aiReason}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1">
          {item.tags.map((t, i) => (
            <span key={i} className="px-2 py-0.5 rounded bg-slate-50 text-[11px] font-medium text-slate-500">
              #{t}
            </span>
          ))}
        </div>

        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700 shrink-0"
        >
          <span>원문 공고 확인</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
