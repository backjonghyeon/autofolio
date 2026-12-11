import { illustrationWorks, designWorks, videoWorks, youtubeThumb, youtubeLink } from '@/data/portfolioGallery';

const GALLERY_TAB_CLASS =
  'group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-xl hover:border-[#005BAC]/40 transition-all duration-300';

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-[#F7F9FC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-24">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#005BAC]">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002F6C] mt-3">작업물</h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            영상 촬영 및 편집, 캐릭터 일러스트, 인쇄물 디자인 작업을 정리했습니다.
          </p>
        </div>

        {/* 1. 영상 촬영 및 편집 */}
        <div>
          <div className="flex items-end justify-between mb-8 border-b border-slate-200 pb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#002F6C]">영상 촬영 및 편집</h3>
            <span className="text-xs font-semibold text-slate-500">{videoWorks.length} videos</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {videoWorks.map((video) => (
              <a
                key={video.id}
                href={youtubeLink(video.youtubeId)}
                target="_blank"
                rel="noreferrer"
                className={GALLERY_TAB_CLASS}
              >
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src={youtubeThumb(video.youtubeId)}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition">
                    <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                      <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#002F6C] ml-1" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-sm text-[#002F6C] group-hover:text-[#005BAC] transition leading-snug">
                    {video.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-500">YouTube에서 보기</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 2. 캐릭터 일러스트 */}
        <div>
          <div className="flex items-end justify-between mb-8 border-b border-slate-200 pb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#002F6C]">캐릭터 일러스트</h3>
            <span className="text-xs font-semibold text-slate-500">{illustrationWorks.length} works</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6">
            {illustrationWorks.map((work) => (
              <div key={work.id} className={GALLERY_TAB_CLASS}>
                <div className="aspect-[4/5] overflow-hidden bg-slate-100">
                  <img
                    src={work.src}
                    alt={work.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. 디자인 */}
        <div>
          <div className="flex items-end justify-between mb-8 border-b border-slate-200 pb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#002F6C]">디자인</h3>
            <span className="text-xs font-semibold text-slate-500">{designWorks.length} works</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6">
            {designWorks.map((work) => (
              <div key={work.id} className={GALLERY_TAB_CLASS}>
                <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                  <img
                    src={work.src}
                    alt={work.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
