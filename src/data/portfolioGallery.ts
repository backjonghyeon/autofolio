// 백종현 포트폴리오(portfolio-baekjonghyun.vercel.app)에서 가져온 작업물 목록.
// 이미지는 public/portfolio 아래에 저장되어 있습니다.

export interface GalleryImage {
  id: string;
  title: string;
  src: string;
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
}

const range = (count: number) => Array.from({ length: count }, (_, i) => i + 1);
const pad = (n: number) => String(n).padStart(2, '0');

export const illustrationWorks: GalleryImage[] = range(27).map((n) => ({
  id: `il-${pad(n)}`,
  title: `캐릭터 일러스트 ${pad(n)}`,
  src: `/portfolio/illustration/${pad(n)}.webp`,
}));

export const designWorks: GalleryImage[] = range(21).map((n) => ({
  id: `pr-${pad(n)}`,
  title: `인쇄물 디자인 ${pad(n)}`,
  src: `/portfolio/print/p${pad(n)}.webp`,
}));

export const videoWorks: VideoItem[] = [
  { id: 'vd-01', title: '2026 AI활용과 지역사회 문제해결 [Long Sketch]', youtubeId: 'Hgybq9OrXJg' },
  { id: 'vd-02', title: '2026 부산대X부경대 AI·SW 창의융합 캠프', youtubeId: 'XebAh3K5Zxg' },
  { id: 'vd-03', title: '2026 부산 AI·SW 교육 에듀톤 대회', youtubeId: 'bE2reDAQZP0' },
  { id: 'vd-04', title: '2025 교과형 지역연계 교육과정(겨울방학) 빅 데이터 분석', youtubeId: '4iluXkBTq2E' },
];

export const youtubeThumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
export const youtubeLink = (id: string) => `https://youtu.be/${id}`;
