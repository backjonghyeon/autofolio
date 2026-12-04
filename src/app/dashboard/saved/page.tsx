'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import OpportunityCard from '@/components/dashboard/OpportunityCard';
import { StorageService } from '@/lib/storage';
import { OpportunityItem } from '@/lib/types';
import { Bookmark, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SavedPage() {
  const [items, setItems] = useState<OpportunityItem[]>([]);

  useEffect(() => {
    const all = StorageService.getOpportunities();
    setItems(all.filter(i => i.isBookmarked));
  }, []);

  const handleToggleBookmark = (id: string) => {
    const updated = StorageService.toggleBookmark(id);
    setItems(updated.filter(i => i.isBookmarked));
  };

  return (
    <div>
      <DashboardHeader title="저장된 기회 (북마크)" />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs sm:text-sm text-slate-500">
            총 <span className="font-bold text-[#005BAC]">{items.length}개</span>의 관심 공모전 및 기회가 북마크되어 있습니다.
          </p>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
              <OpportunityCard
                key={item.id}
                item={item}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center">
            <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-900 text-base">아직 저장된 기회가 없습니다</h3>
            <p className="text-slate-500 text-xs mt-1 mb-6">추천 피드에서 관심 있는 공모전이나 채용 공고를 북마크해보세요.</p>
            <Link
              href="/dashboard/recommendations"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#005BAC] text-white text-xs font-bold hover:bg-[#002F6C]"
            >
              <span>AI 추천 정보 둘러보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
