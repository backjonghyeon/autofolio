'use client';

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface Props {
  title: string;
  onScoutTriggered?: () => void;
}

export default function DashboardHeader({ title, onScoutTriggered }: Props) {
  const [isScouting, setIsScouting] = useState(false);

  const handleManualScout = async () => {
    setIsScouting(true);
    try {
      const res = await fetch('/api/ai/scout', { method: 'POST' });
      if (res.ok) {
        if (onScoutTriggered) onScoutTriggered();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsScouting(false);
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30">
      <h1 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">{title}</h1>

      <div className="flex items-center gap-3">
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
    </header>
  );
}
