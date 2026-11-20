'use client';

import { useState } from 'react';
import { ProjectItem } from '@/lib/types';
import { X, Trash2, Save } from 'lucide-react';

interface Props {
  initialData: ProjectItem | null;
  onClose: () => void;
  onSave: (item: ProjectItem) => void;
  onDelete?: (id: string) => void;
}

export default function ProjectEditorModal({ initialData, onClose, onSave, onDelete }: Props) {
  const [formData, setFormData] = useState<ProjectItem>(
    initialData || {
      id: `proj-${Date.now()}`,
      title: '',
      category: 'character',
      categoryLabel: '캐릭터 디자인',
      period: '2024.10 - 2024.11',
      teamSize: '개인 단독 프로젝트 (100%)',
      role: '원화 드로잉 및 모션 연출',
      tools: ['클립스튜디오', 'Photoshop'],
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      galleryImages: [],
      summary: '',
      process: {
        background: '',
        planning: '',
        design: '',
        production: '',
        troubleshooting: '',
        outcome: ''
      }
    }
  );

  const [toolsStr, setToolsStr] = useState(formData.tools.join(', '));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...formData,
      tools: toolsStr.split(',').map(s => s.trim()).filter(Boolean)
    };
    onSave(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-900">
            {initialData ? '프로젝트 수정' : '새 프로젝트 등록'}
          </h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">프로젝트명</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-teal-500"
              placeholder="예: 2D 캐릭터 원화 및 단편 애니메이션"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">카테고리</label>
              <select
                value={formData.category}
                onChange={e => {
                  const cat = e.target.value as any;
                  const labels: any = {
                    character: '캐릭터 디자인',
                    motion: '모션 그래픽',
                    animation: '애니메이션',
                    video: '영상 편집',
                    ai: 'AI 콘텐츠',
                    graphic: '그래픽 디자인'
                  };
                  setFormData({ ...formData, category: cat, categoryLabel: labels[cat] });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
              >
                <option value="character">캐릭터 디자인</option>
                <option value="motion">모션 그래픽</option>
                <option value="animation">애니메이션</option>
                <option value="video">영상 편집</option>
                <option value="ai">AI 콘텐츠</option>
                <option value="graphic">그래픽 디자인</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">제작 기간</label>
              <input
                type="text"
                value={formData.period}
                onChange={e => setFormData({ ...formData, period: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">대표 썸네일 이미지 URL</label>
            <input
              type="text"
              required
              value={formData.thumbnail}
              onChange={e => setFormData({ ...formData, thumbnail: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">사용 툴 (쉼표 구분)</label>
            <input
              type="text"
              value={toolsStr}
              onChange={e => setToolsStr(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
              placeholder="클립스튜디오, After Effects, 프리미어 프로"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">프로젝트 핵심 요약</label>
            <textarea
              rows={2}
              required
              value={formData.summary}
              onChange={e => setFormData({ ...formData, summary: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            {initialData && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  if (confirm('이 프로젝트를 삭제하시겠습니까?')) {
                    onDelete(initialData.id);
                    onClose();
                  }
                }}
                className="text-xs text-red-600 hover:text-red-700 font-bold flex items-center gap-1"
              >
                <Trash2 className="w-4 h-4" />
                <span>삭제하기</span>
              </button>
            ) : <div />}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-teal-600 text-white hover:bg-teal-700 text-xs font-bold flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>저장하기</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
