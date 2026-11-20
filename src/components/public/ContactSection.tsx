'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Mail } from 'lucide-react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">프로젝트 및 협업 문의</h2>
          <p className="mt-2 text-slate-600 text-xs sm:text-sm">
            캐릭터 디자인, 2D 애니메이션, 모션 그래픽 외주 및 협업 문의는 아래 폼 또는 이메일(bhjbjh1@pusan.ac.kr)로 언제든 편하게 연락주세요.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-slate-900">문의가 성공적으로 전달되었습니다!</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                백종현 디렉터가 확인 후 입력하신 이메일로 빠르게 회신드리겠습니다.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">성함 / 의뢰 기업명</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="예: 스튜디오 대표 김담당"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">회신용 이메일 주소</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="client@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">문의 내용</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="의뢰하실 캐릭터 디자인, 애니메이션 분량, 예상 일정 등을 자유롭게 적어주세요."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow-sm transition flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <Send className="w-4 h-4" />
                <span>메시지 전송하기</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
