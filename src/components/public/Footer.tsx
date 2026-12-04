import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white text-slate-500 py-10 border-t border-slate-200 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#005BAC] text-white flex items-center justify-center font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-bold text-[#002F6C] text-sm">백종현 AUTO FOLIO</span>
          <span className="text-slate-300">|</span>
          <span>캐릭터 디자이너 &amp; AI 비주얼 디렉터</span>
        </div>
        <div className="text-slate-500">
          &copy; {new Date().getFullYear()} Jong Hyeon Back. Powered by AUTO FOLIO Engine.
        </div>
      </div>
    </footer>
  );
}
