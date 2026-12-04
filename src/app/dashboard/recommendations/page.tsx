'use client';

import { useState, useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import OpportunityCard from '@/components/dashboard/OpportunityCard';
import { StorageService } from '@/lib/storage';
import { OpportunityItem, CategoryType } from '@/lib/types';
import { initialOpportunities } from '@/data/mockData';
import { Search, CheckCircle2 } from 'lucide-react';

const FILTER_TABS: { id: CategoryType; label: string }[] = [
  { id: 'all', label: '전체 보기' },
  { id: 'contests', label: '캐릭터·애니 공모전' },
  { id: 'jobs', label: '스튜디오 채용' },
  { id: 'events', label: '영화제·지원사업' },
];

export default function RecommendationsPage() {
  const [items, setItems] = useState<OpportunityItem[]>(initialOpportunities);
  const [activeTab, setActiveTab] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeOnly, setActiveOnly] = useState(true);

  const loadData = () => {
    setItems(StorageService.getOpportunities());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleBookmark = (id: string) => {
    const updated = StorageService.toggleBookmark(id);
    setItems(updated);
  };

  const filtered = items.filter(item => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.host.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesActive = activeOnly ? item.status === 'active' : true;
    return matchesTab && matchesSearch && matchesActive;
  });

  return (
    <div>
      <DashboardHeader title="AI 추천 정보 피드 (원문·마감일 검증)" onScoutTriggered={loadData} />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {FILTER_TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? 'bg-[#005BAC] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-[#F4F8FD]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs font-bold text-[#002F6C] cursor-pointer">
              <input
                type="checkbox"
                checked={activeOnly}
                onChange={e => setActiveOnly(e.target.checked)}
                className="rounded accent-[#005BAC]"
              />
              <span>모집 진행 중인 공고만 표시</span>
            </label>

            <div className="relative w-48 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="공고명, 기관 검색..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#005BAC]"
              />
            </div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(item => (
              <OpportunityCard
                key={item.id}
                item={item}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 text-xs">
            조건에 일치하는 유효 추천 정보가 없습니다.
          </div>
        )}
      </main>
    </div>
  );
}
