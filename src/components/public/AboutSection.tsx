import { UserProfile } from '@/lib/types';
import { GraduationCap, Award, Compass, Instagram, Github } from 'lucide-react';

export default function AboutSection({ profile }: { profile: UserProfile }) {
  return (
    <section id="about" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005BAC]">Profile &amp; Creator Story</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002F6C] mt-2">창작자 소개</h2>
          <p className="mt-3 text-slate-600 text-xs sm:text-base">
            캐릭터 디자인의 정교함과 첨단 AI 미디어 기술의 융합을 지향하는 디렉터 프로필입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#005BAC] to-[#002F6C] text-white flex items-center justify-center font-black text-2xl shadow-md mb-6">
              JH
            </div>
            <h3 className="text-2xl font-bold text-[#002F6C]">
              {profile.name} <span className="text-sm font-normal text-slate-500">({profile.engName})</span>
            </h3>
            <p className="text-[#005BAC] font-bold mt-1 text-sm">{profile.headline}</p>

            <div className="mt-6 space-y-4 text-xs sm:text-sm text-slate-600 border-t border-slate-200 pt-6">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#005BAC] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#002F6C]">학력 및 전공</div>
                  <div className="font-medium">{profile.major}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{profile.education}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#008E5B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#002F6C]">실무 및 창작 활동</div>
                  <div className="font-medium">오리지널 캐릭터 IP 기획 &amp; 2D 애니메이션·모션 제작</div>
                  <div className="text-slate-500 text-xs mt-0.5">생성형 AI 하이브리드 비주얼 아트 및 외주 프로젝트 진행</div>
                  <div className="text-slate-500 text-xs mt-0.5">부산대학교 AI융합교육원 디자인 조교 활동</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-[#005BAC] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#002F6C]">희망 활동 및 탐색 직무</div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {profile.targetRoles.map((role, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-full bg-[#F4F8FD] border border-[#BFD8F2] text-xs font-semibold text-[#002F6C]">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 flex items-center gap-3">
              <a
                href={profile.sns.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4F8FD] border border-[#BFD8F2] text-[#005BAC] text-xs font-bold hover:bg-[#E6F0FA] transition"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram @_100ryong</span>
              </a>
              <a
                href={profile.sns.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#002F6C] text-white text-xs font-bold hover:bg-[#005BAC] transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h4 className="text-lg font-bold text-[#002F6C] mb-3">창작 비전 및 포트폴리오 철학</h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                캐릭터 한 획의 드로잉에 담긴 섬세한 감정과 움직임의 리듬을 깊이 있게 다룹니다. 클립스튜디오와 Photoshop을 통한 탄탄한 2D 원화 제도를 기반으로, After Effects와 프리미어 프로를 활용하여 캐릭터에 생동감 있는 생명을 불어넣습니다. 나아가 최신 생성형 AI 도구를 창작 파이프라인에 능숙하게 결합하여 시각적 완성도와 표현의 한계를 확장하고 있습니다.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h4 className="text-lg font-bold text-[#002F6C] mb-3">AI 에이전트 맞춤 탐색 키워드</h4>
              <p className="text-xs text-slate-500 mb-4">
                * 아래 관심 분야를 기준으로 AUTO FOLIO 에이전트가 현재 응모 가능한 공모전과 채용 정보를 자동 수집합니다.
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.interestCategories.map((cat, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7E3C9] text-[#006B44] text-xs font-bold">
                    # {cat.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
