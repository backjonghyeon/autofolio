'use client';

import { useState } from 'react';
import { OpportunityItem } from '@/lib/types';
import { Bookmark, ExternalLink, Calendar, Building, Sparkles, ChevronDown, ChevronUp, CheckCircle2, AlertCircle } from 'lucide-react';

interface Props {
  item: OpportunityItem;
  onToggleBookmark: (id: string) => void;
}

export default function OpportunityCard({ item, onToggleBookmark }: Props) {
  const [showBreakdown, setShowBreakdown] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-teal-500/40 transition-all flex flex-col justify-between">
      <div>
        {/* Top Badges */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
              {item.categoryLabel}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-600" />
              <span>{item.matchScore}% 적합</span>
            </span>
            {item.verified && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                원문검증완료
              </span>
            )}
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

        {/* Title & Host */}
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

        {/* Summary */}
        <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
          {item.summary}
        </p>

        {/* AI Recommendation Reason */}
        <div className="mt-4 p-3.5 rounded-xl bg-teal-50/60 border border-teal-200/70 text-xs">
          <div className="font-bold text-teal-900 flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>AI 맞춤 추천 이유</span>
          </div>
          <p className="text-teal-800 leading-relaxed font-medium">
            {item.aiReason}
          </p>
        </div>

        {/* Transparent Match Score Breakdown Toggle */}
        <div className="mt-3">
          <button
            onClick={() => setShowBreakdown(!showBreakdown)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-xs font-bold text-slate-700 transition"
          >
            <span>📊 상세 적합도 산출 근거 ({item.matchScore}점 분석표)</span>
            {showBreakdown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showBreakdown && item.matchBreakdown && (
            <div className="mt-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-3">
              <div className="grid grid-cols-2 gap-2 font-medium text-[11px]">
                <div className="p-2 rounded bg-white border border-slate-200">
                  <span className="text-slate-500 block">전공/학력 일치도</span>
                  <span className="font-bold text-teal-700 text-sm">{item.matchBreakdown.majorScore}%</span>
                </div>
                <div className="p-2 rounded bg-white border border-slate-200">
                  <span className="text-slate-500 block">보유 기술/툴 매칭</span>
                  <span className="font-bold text-teal-700 text-sm">{item.matchBreakdown.skillsScore}%</span>
                </div>
                <div className="p-2 rounded bg-white border border-slate-200">
                  <span className="text-slate-500 block">실무/프로젝트 부합도</span>
                  <span className="font-bold text-teal-700 text-sm">{item.matchBreakdown.experienceScore}%</span>
                </div>
                <div className="p-2 rounded bg-white border border-slate-200">
                  <span className="text-slate-500 block">관심 분야/직무 일치도</span>
                  <span className="font-bold text-teal-700 text-sm">{item.matchBreakdown.interestScore}%</span>
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-700 flex items-center gap-1 mb-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>일치하는 핵심 역량:</span>
                </span>
                <div className="flex flex-wrap gap-1">
                  {item.matchBreakdown.matchedSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {item.matchBreakdown.missingSkills.length > 0 && (
                <div>
                  <span className="font-bold text-slate-700 flex items-center gap-1 mb-1">
                    <AlertCircle className="w-3 h-3 text-amber-600" />
                    <span>추가 보완/우대 조건:</span>
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {item.matchBreakdown.missingSkills.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer Meta & Action */}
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
          <span>원문 출처 방문</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
