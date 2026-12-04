'use client';

import { useState, useEffect } from 'react';
import { ProjectItem } from '@/lib/types';
import { AuthService } from '@/lib/auth';
import { Plus, Eye } from 'lucide-react';
import ProjectModal from './ProjectModal';
import ProjectEditorModal from './ProjectEditorModal';

interface Props {
  projects: ProjectItem[];
  onAddProject: (p: ProjectItem) => void;
  onUpdateProject: (p: ProjectItem) => void;
  onDeleteProject: (id: string) => void;
}

const CATEGORIES = [
  { id: 'all', label: '전체 보기' },
  { id: 'character', label: '캐릭터 디자인' },
  { id: 'motion', label: '모션 그래픽' },
  { id: 'animation', label: '애니메이션' },
  { id: 'video', label: '영상 편집' },
  { id: 'ai', label: 'AI 콘텐츠' },
];

export default function ProjectsSection({ projects, onAddProject, onUpdateProject, onDeleteProject }: Props) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(AuthService.isAdmin());
  }, []);

  const filtered = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#005BAC]">Featured Work &amp; Gallery</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002F6C] mt-2">프로젝트 갤러리</h2>
            <p className="mt-2 text-slate-600 text-xs sm:text-sm">
              백종현 디렉터의 캐릭터 디자인, 2D 애니메이션, 모션 그래픽 및 AI 미디어 대표 작업물입니다.
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => {
                setEditingProject(null);
                setIsEditorOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#005BAC] text-white font-bold text-xs hover:bg-[#002F6C] shadow-sm transition self-start md:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>새 프로젝트 등록</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                activeCategory === cat.id
                  ? 'bg-[#002F6C] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-[#F4F8FD] border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(proj => (
            <div
              key={proj.id}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-[#005BAC]/40 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={proj.thumbnail}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#002F6C]/90 backdrop-blur-xs text-white text-xs font-bold">
                  {proj.categoryLabel}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-[#002F6C] group-hover:text-[#005BAC] transition">
                    {proj.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tools.slice(0, 3).map((tool, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-semibold text-slate-600">
                        {tool}
                      </span>
                    ))}
                    {proj.tools.length > 3 && (
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-semibold text-slate-400">
                        +{proj.tools.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005BAC] hover:text-[#002F6C]"
                    >
                      <Eye className="w-4 h-4" />
                      <span>제작과정 상세 보기</span>
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          setEditingProject(proj);
                          setIsEditorOpen(true);
                        }}
                        className="text-xs text-slate-400 hover:text-[#005BAC] font-semibold"
                      >
                        수정
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {isEditorOpen && (
        <ProjectEditorModal
          initialData={editingProject}
          onClose={() => setIsEditorOpen(false)}
          onSave={(item) => {
            if (editingProject) {
              onUpdateProject(item);
            } else {
              onAddProject(item);
            }
            setIsEditorOpen(false);
          }}
          onDelete={onDeleteProject}
        />
      )}
    </section>
  );
}
