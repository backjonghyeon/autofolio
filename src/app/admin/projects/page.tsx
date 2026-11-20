'use client';

import { useState, useEffect } from 'react';
import { StorageService } from '@/lib/storage';
import { ProjectItem } from '@/lib/types';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import ProjectEditorModal from '@/components/public/ProjectEditorModal';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [editing, setEditing] = useState<ProjectItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    setProjects(StorageService.getProjects());
  }, []);

  const handleSave = (item: ProjectItem) => {
    if (editing) {
      StorageService.updateProject(item);
    } else {
      StorageService.addProject(item);
    }
    setProjects(StorageService.getProjects());
    setIsEditorOpen(false);
  };

  const handleDelete = (id: string) => {
    StorageService.deleteProject(id);
    setProjects(StorageService.getProjects());
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white">프로젝트 게시판 CMS</h1>
          <p className="text-xs text-slate-400 mt-1">
            홈페이지 갤러리에 전시될 대표 작업물을 추가, 수정, 삭제합니다.
          </p>
        </div>

        <button
          onClick={() => {
            setEditing(null);
            setIsEditorOpen(true);
          }}
          className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>새 프로젝트 추가</span>
        </button>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="divide-y divide-slate-800 text-xs">
          {projects.map(proj => (
            <div key={proj.id} className="p-4 flex items-center justify-between hover:bg-slate-900/50">
              <div className="flex items-center gap-4">
                <img src={proj.thumbnail} alt={proj.title} className="w-16 h-12 object-cover rounded-lg bg-slate-800" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-teal-400 font-bold text-[10px]">
                      {proj.categoryLabel}
                    </span>
                    <span className="font-bold text-white text-sm">{proj.title}</span>
                  </div>
                  <div className="text-slate-400 text-xs mt-1">
                    {proj.period} | 툴: {proj.tools.join(', ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditing(proj);
                    setIsEditorOpen(true);
                  }}
                  className="p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm('이 프로젝트를 삭제하시겠습니까?')) {
                      handleDelete(proj.id);
                    }
                  }}
                  className="p-2 rounded-lg bg-slate-900 text-red-400 hover:bg-red-500/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isEditorOpen && (
        <ProjectEditorModal
          initialData={editing}
          onClose={() => setIsEditorOpen(false)}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
