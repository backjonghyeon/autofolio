import { UserProfile } from '@/lib/types';
import { GraduationCap, Award, Compass, Instagram, Github } from 'lucide-react';

export default function AboutSection({ profile }: { profile: UserProfile }) {
  return (
    <section id="about" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Profile & Creator Story</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">창작자 소개</h2>
          <p className="mt-3 text-slate-600 text-xs sm:text-base">
            캐릭터 디자인의 정교함과 첨단 AI 미디어 기술의 융합을 지향하는 디렉터 프로필입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="w-20 h-20 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-black text-2xl shadow-md mb-6">
              JH
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              {profile.name} <span className="text-sm font-normal text-slate-500">({profile.engName})</span>
            </h3>
            <p className="text-teal-700 font-bold mt-1 text-sm">{profile.headline}</p>

            <div className="mt-6 space-y-4 text-xs sm:text-sm text-slate-600 border-t border-slate-200 pt-6">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900">학력 및 소속</div>
                  <div className="font-medium">{profile.major}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{profile.education}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900">실무 및 활동 경력</div>
                  <div className="font-medium">부산대학교 AI융합교육원 SW 디자인 조교 (교육 홍보 모션 총괄)</div>
                  <div className="text-slate-500 text-xs mt-0.5">2D 애니메이션 캐릭터 원화 및 외주 프로젝트 진행</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900">희망 활동 및 탐색 직무</div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {profile.targetRoles.map((role, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700">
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
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 text-xs font-bold hover:bg-pink-100 transition"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram @_100ryong</span>
              </a>
              <a
                href={profile.sns.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h4 className="text-lg font-bold text-slate-900 mb-3">창작 비전 및 포트폴리오 철학</h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                캐릭터 한 획의 드로잉에 담긴 섬세한 감정과 움직임의 리듬을 깊이 있게 다룹니다. 클립스튜디오와 Photoshop을 통한 탄탄한 2D 원화 제도를 기반으로, After Effects와 프리미어 프로를 활용하여 캐릭터에 생동감 있는 생명을 불어넣습니다. 나아가 부산대학교 AI융합교육원에서 축적한 SW 디자인 조교 경험을 토대로, 최신 생성형 AI 도구를 능숙하게 파이프라인에 결합하여 창작의 한계를 확장하고 있습니다.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h4 className="text-lg font-bold text-slate-900 mb-3">AI 에이전트 맞춤 탐색 키워드</h4>
              <p className="text-xs text-slate-500 mb-4">
                * 아래 관심 분야를 기준으로 AUTO FOLIO 에이전트가 매주 최적의 공모전과 채용 정보를 자동 수집합니다.
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.interestCategories.map((cat, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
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
