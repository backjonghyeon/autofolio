import { UserProfile } from '@/lib/types';
import { GraduationCap, Award, Compass, Instagram, Github } from 'lucide-react';

export default function AboutSection({ profile }: { profile: UserProfile }) {
  return (
    <section id="about" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005BAC]">Creator Profile</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002F6C] mt-2">창작자 소개</h2>
        </div>

        {/* 가로형 프로필 카드 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
            <div className="flex items-center gap-5 lg:w-[360px] shrink-0">
              <div className="w-20 h-20 shrink-0 rounded-2xl bg-gradient-to-br from-[#005BAC] to-[#002F6C] text-white flex items-center justify-center font-black text-2xl shadow-md">
                JH
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#002F6C]">
                  {profile.name} <span className="text-sm font-normal text-slate-500">({profile.engName})</span>
                </h3>
                <p className="text-[#005BAC] font-bold mt-1 text-sm">{profile.headline}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 lg:border-l lg:border-slate-200 lg:pl-10">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#005BAC] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-bold text-[#002F6C]">학력 및 전공</div>
                  <div className="text-slate-700 font-medium mt-0.5">{profile.major}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{profile.education}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#008E5B] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-bold text-[#002F6C]">실무 및 창작 활동</div>
                  <div className="text-slate-700 font-medium mt-0.5">오리지널 캐릭터 IP 기획 및 2D 애니메이션 제작</div>
                  <div className="text-slate-500 text-xs mt-0.5">생성형 AI 하이브리드 비주얼 아트 외주 프로젝트</div>
                  <div className="text-slate-500 text-xs mt-0.5">부산대학교 AI융합교육원 디자인 조교</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-[#005BAC] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-bold text-[#002F6C]">희망 직무</div>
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

            <div className="flex items-center gap-2 lg:flex-col lg:items-stretch shrink-0">
              <a
                href={profile.sns.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F8FD] border border-[#BFD8F2] text-[#005BAC] text-xs font-bold hover:bg-[#E6F0FA] transition"
              >
                <Instagram className="w-4 h-4" />
                <span>인스타그램</span>
              </a>
              <a
                href={profile.sns.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#002F6C] text-white text-xs font-bold hover:bg-[#005BAC] transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* 하단 소형 안내 블록 */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#FAFCFF] border border-slate-200 rounded-xl p-5">
            <h4 className="text-sm font-bold text-[#002F6C] mb-2">창작 비전 및 포트폴리오 철학</h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              캐릭터 한 획에 담긴 감정과 움직임의 리듬을 깊이 있게 다룹니다. 클립스튜디오와 Photoshop 기반의 2D 원화 제도 위에 After Effects와 프리미어 프로로 생동감을 더하고, 생성형 AI 도구를 창작 파이프라인에 결합해 표현의 폭을 넓힙니다.
            </p>
          </div>

          <div className="bg-[#FAFCFF] border border-slate-200 rounded-xl p-5">
            <h4 className="text-sm font-bold text-[#002F6C] mb-2">AI 에이전트 맞춤 탐색 키워드</h4>
            <p className="text-[11px] text-slate-500 mb-3">
              아래 관심 분야를 기준으로 AI 에이전트가 응모 가능한 공모전과 채용 정보를 자동으로 수집합니다.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {profile.interestCategories.map((cat, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-[#A7E3C9] text-[#006B44] text-[11px] font-bold">
                  # {cat.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
