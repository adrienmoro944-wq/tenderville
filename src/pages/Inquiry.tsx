import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Inquiry() {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ company_name: '', contact_name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-7xl mx-auto px-4 sm:px-12 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12"
    >
      <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
        <div className="space-y-4">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-[0.3em]">프로젝트 시작하기</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.3] break-keep">
            특별한 것을 <br/><span className="text-indigo-600">만들어 봅시다.</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed max-w-lg break-keep">
            브랜드의 가치를 높일 준비가 되셨나요? 양식을 작성해주시면 전략 팀이 24시간 이내에 연락드려 텐더빌레가 목표 달성을 어떻게 도울 수 있는지 논의하겠습니다.
          </p>
        </div>
        
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm max-w-lg">
          <h3 className="text-lg font-bold text-slate-900 mb-6">다음 단계는 무엇인가요?</h3>
          <ul className="space-y-4">
            {[
              '브랜드 목표와 타겟 오디언스를 검토합니다.',
              '팀이 적합한 로컬 인플루언서 예비 목록을 큐레이션합니다.',
              '전략 및 예산을 조율하기 위한 미팅을 예약합니다.'
            ].map((step, idx) => (
              <li key={idx} className="flex items-start">
                <span className="flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-full w-6 h-6 text-sm font-bold mr-4 shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-slate-600 text-sm leading-relaxed">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex-1 flex flex-col">
          <h4 className="text-xl font-bold mb-8 text-slate-900">협업 문의</h4>
          
          {status === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 flex-1">
              <div className="bg-indigo-50 p-4 rounded-full mb-6">
                <CheckCircle2 className="h-12 w-12 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">문의 접수됨</h3>
              <p className="text-slate-500 mb-8 text-sm break-keep">문의해 주셔서 감사합니다. 곧 팀에서 연락드리겠습니다.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-xl hover:bg-slate-800 transition-colors uppercase tracking-wider"
              >
                다른 문의 접수하기
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  id="company_name"
                  name="company_name"
                  required
                  value={formData.company_name}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 text-slate-900 placeholder:text-slate-400"
                  placeholder="회사명 *"
                />
                <input
                  type="text"
                  id="contact_name"
                  name="contact_name"
                  required
                  value={formData.contact_name}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 text-slate-900 placeholder:text-slate-400"
                  placeholder="담당자명 *"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 text-slate-900 placeholder:text-slate-400"
                  placeholder="이메일 주소 *"
                />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 text-slate-900 placeholder:text-slate-400"
                  placeholder="전화번호"
                />
              </div>

              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm flex-1 resize-none focus:ring-2 focus:ring-indigo-500 text-slate-900 placeholder:text-slate-400"
                placeholder="캠페인 목표, 타겟 오디언스, 예상 예산에 대해 알려주세요..."
              />

              {status === 'error' && (
                <div className="flex items-center text-red-600 bg-red-50 p-4 rounded-xl text-sm font-bold">
                  <AlertCircle className="h-5 w-5 mr-3" />
                  문제가 발생했습니다. 다시 시도해주세요.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-100 uppercase tracking-wider hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {status === 'submitting' ? '전송 중...' : '문의 보내기'}
              </button>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
}
