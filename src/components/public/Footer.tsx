import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-bold text-white text-sm">백종현 AUTO FOLIO</span>
          <span className="text-slate-600">|</span>
          <span>캐릭터 디자이너 & AI 비주얼 디렉터</span>
        </div>
        <div>
          &copy; {new Date().getFullYear()} Jong Hyeon Back. Powered by AUTO FOLIO Engine.
        </div>
      </div>
    </footer>
  );
}
