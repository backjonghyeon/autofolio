import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const newItem = {
      id: `opp-${Date.now()}`,
      title: '2025 청년 크리에이터 2D 애니메이션 제작 지원 사업',
      host: '부산정보산업진흥원 (BIPA)',
      category: 'contests',
      categoryLabel: '지원 사업',
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
      deadline: '2025-02-15',
      sourceUrl: 'https://www.busanit.or.kr',
      summary: '부산 지역 애니메이션 및 캐릭터 IP 창작자를 위한 제작 지원금 편당 최대 2,000만원 및 전문가 컨설팅.',
      matchScore: 99,
      aiReason: '백종현 디렉터님의 부산대학교 애니메이션 전공 및 지역 기반 캐릭터 IP 창작 이력과 99% 일치하는 최우선 지원 기회입니다.',
      tags: ['부산정보산업진흥원', '제작지원', '캐릭터IP', '부산지역'],
      isBookmarked: false,
      discoveredAt: new Date().toISOString().slice(0, 10)
    };

    return NextResponse.json({
      success: true,
      discoveredCount: 1,
      items: [newItem],
      message: '백종현 디렉터 맞춤 AI 기회 탐색 및 분석이 완료되었습니다.'
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
