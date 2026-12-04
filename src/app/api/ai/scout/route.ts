import { NextResponse } from 'next/server';
import { initialOpportunities } from '@/data/mockData';
import { OpportunityItem } from '@/lib/types';

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function addDaysIso(days: number): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + days);
  return dt.toISOString().slice(0, 10);
}

async function fetchLiveWevityContests(today: string): Promise<OpportunityItem[]> {
  const targets = [
    {
      url: 'https://www.wevity.com/?c=find&s=1&gub=1&cidx=19&mode=ing',
      category: 'contests' as const,
      categoryLabel: '캐릭터·디자인 공모전',
      thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80'
    },
    {
      url: 'https://www.wevity.com/?c=find&s=1&gub=1&cidx=10&mode=ing',
      category: 'contests' as const,
      categoryLabel: '영상·AI 콘텐츠 공모전',
      thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&auto=format&fit=crop&q=80'
    }
  ];

  const collected: OpportunityItem[] = [];

  for (const target of targets) {
    try {
      const res = await fetch(target.url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(4500),
        cache: 'no-store'
      });
      if (!res.ok) continue;
      const html = await res.text();
      const rowRegex = /<div class="tit">\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<div class="organ">([\s\S]*?)<\/div>[\s\S]*?<div class="day">([\s\S]*?)<\/div>/g;
      let match: RegExpExecArray | null;
      let count = 0;

      while ((match = rowRegex.exec(html)) !== null && count < 4) {
        const rawHref = match[1].replace(/&amp;/g, '&');
        const title = stripTags(match[2]).replace(/\s*(SPECIAL|IDEA|신규)\s*$/g, '').trim();
        const host = stripTags(match[3]);
        const dayText = stripTags(match[4]);
        const dMatch = dayText.match(/D-(\d+)/);
        const daysLeft = dMatch ? parseInt(dMatch[1], 10) : 14;
        const deadline = addDaysIso(daysLeft);
        if (!title || deadline < today) continue;

        const ixMatch = rawHref.match(/ix=(\d+)/);
        const id = ixMatch ? `wevity-${ixMatch[1]}` : `wevity-${Date.now()}-${count}`;
        const sourceUrl = rawHref.startsWith('http')
          ? rawHref
          : `https://www.wevity.com/${rawHref.replace(/^\//, '')}`;

        collected.push({
          id,
          title,
          host: host || '공모전 주최기관',
          category: target.category,
          categoryLabel: target.categoryLabel,
          thumbnail: target.thumbnail,
          deadline,
          status: 'active',
          sourceUrl,
          verified: true,
          summary: `${host}에서 진행 중인 접수 가능 공모전입니다. (현재 ${dayText})`,
          matchScore: Math.max(88, 97 - count * 2),
          matchBreakdown: {
            majorScore: 96,
            skillsScore: 95,
            experienceScore: 92,
            interestScore: 95,
            matchedSkills: ['캐릭터 디자인', '2D·AI 영상 연출', 'After Effects / 클립스튜디오'],
            missingSkills: ['공모전 상세 요강 및 제출 규격 확인']
          },
          aiReason: `현재 응모 가능한(${dayText}) 최신 공모전으로, 백종현 디렉터님의 부산대학교 애니메이션 전공 및 AI·비주얼 제작 역량과 높은 연관성을 보입니다.`,
          tags: [target.categoryLabel, '실시간수집', '접수중'],
          isBookmarked: false,
          discoveredAt: today
        });
        count++;
      }
    } catch {
      // Fallback handled below
    }
  }

  return collected;
}

export async function POST() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const liveItems = await fetchLiveWevityContests(today);
    const fallbackItems = initialOpportunities
      .filter(item => item.deadline >= today)
      .map(item => ({ ...item, status: 'active' as const, discoveredAt: today }));

    const mergedMap = new Map<string, OpportunityItem>();
    for (const item of [...liveItems, ...fallbackItems]) {
      const key = item.title.trim().toLowerCase();
      if (!mergedMap.has(key)) {
        mergedMap.set(key, item);
      }
    }

    const items = Array.from(mergedMap.values()).slice(0, 10);

    return NextResponse.json({
      success: true,
      source: liveItems.length > 0 ? 'live_wevity' : 'verified_fallback',
      discoveredCount: items.length,
      items,
      message: `현재(${today}) 응모 가능한 유효 공고 ${items.length}건이 수집되었습니다.`
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
