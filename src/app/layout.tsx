import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '백종현 (Jong Hyeon Back) | AUTO FOLIO — 캐릭터 디자이너 & AI 비주얼 디렉터',
  description: '부산대학교 애니메이션 전공 및 AI융합교육원 SW 디자인 조교 백종현의 AI 에이전트 결합형 커리어 포트폴리오 플랫폼.',
  keywords: ['백종현', '캐릭터 디자인', '애니메이션', '부산대학교', 'After Effects', '클립스튜디오', 'AI 비주얼 디렉터', '포트폴리오', 'AUTO FOLIO'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
