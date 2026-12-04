import { UserProfile } from '@/lib/types';
import { Palette, Video, Clapperboard, Cpu } from 'lucide-react';

export default function SkillsSection({ profile }: { profile: UserProfile }) {
  const categories = [
    {
      title: '디자인 및 원화 드로잉',
      icon: <Palette className="w-5 h-5 text-[#005BAC]" />,
      items: profile.skills.design,
      description: '클립스튜디오 턴어라운드 원화, Photoshop, 일러스트레이터 에셋 제작'
    },
    {
      title: '영상 편집 & 모션 도구',
      icon: <Video className="w-5 h-5 text-[#002F6C]" />,
      items: profile.skills.video,
      description: 'After Effects 키프레임 모션, 프리미어 프로 컷 편집, 키네마스터 프로'
    },
    {
      title: '애니메이션 제작 도구',
      icon: <Clapperboard className="w-5 h-5 text-[#005BAC]" />,
      items: profile.skills.animation,
      description: '부산대 애니메이션 실습 기반 2D 디지털 드로잉 및 컷아웃 모션'
    },
    {
      title: 'AI 크리에이티브 파이프라인',
      icon: <Cpu className="w-5 h-5 text-[#008E5B]" />,
      items: profile.skills.ai,
      description: 'Midjourney, Stable Diffusion 프롬프트 제어 및 비주얼 라이징'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005BAC]">Technical Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002F6C] mt-2">보유 기술 및 전문 툴킷</h2>
          <p className="mt-3 text-slate-600 text-xs sm:text-base">
            아이디어를 실제 감각적인 비주얼로 완성하는 백종현 디렉터의 핵심 툴셋입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:border-[#005BAC]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F4F8FD] border border-[#BFD8F2] flex items-center justify-center mb-4">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-base sm:text-lg text-[#002F6C]">{cat.title}</h3>
                <p className="text-xs text-slate-500 mt-1 mb-6 leading-relaxed">{cat.description}</p>
              </div>

              <div className="space-y-2">
                {cat.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-xs font-bold text-slate-800">
                    <span>{item}</span>
                    <span className="text-[#008E5B] text-[11px] font-mono">Expert</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
