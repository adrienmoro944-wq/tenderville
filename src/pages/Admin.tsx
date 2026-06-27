import { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, Building2, User, RefreshCw } from 'lucide-react';

interface InquiryData {
  id: number;
  company_name: string;
  contact_name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

export default function Admin() {
  const [inquiries, setInquiries] = useState<InquiryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/inquiries');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setInquiries(data);
      setError('');
    } catch (err) {
      setError('문의를 불러올 수 없습니다. 연결을 확인해주세요.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-12 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-[0.3em] block mb-2">대시보드</span>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">관리자 포털</h1>
          <p className="text-slate-500 mt-2 font-medium">들어오는 클라이언트 문의를 관리하고 검토합니다.</p>
        </div>
        <button 
          onClick={fetchInquiries}
          disabled={loading}
          className="flex items-center px-6 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          데이터 새로고침
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-bold">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="h-6 bg-slate-200 rounded w-1/4 mb-4"></div>
              <div className="h-4 bg-slate-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : inquiries.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-sm">
          <Mail className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">아직 문의가 없습니다</h3>
          <p className="text-slate-500 text-sm">잠재 고객이 양식을 작성하면 여기에 표시됩니다.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {inquiries.map((inquiry) => (
            <div key={inquiry.id} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:border-indigo-200 transition-colors">
              <div className="flex flex-col lg:flex-row justify-between lg:items-center mb-6 pb-6 border-b border-slate-100 gap-6">
                <div className="flex items-center">
                  <div className="bg-indigo-50 p-4 rounded-2xl mr-6">
                    <Building2 className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{inquiry.company_name}</h2>
                    <div className="flex items-center text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2">
                      <Calendar className="h-3 w-3 mr-2" />
                      {formatDate(inquiry.created_at)}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <div className="flex items-center text-slate-700 bg-slate-50 px-4 py-2 rounded-xl text-sm font-medium">
                    <User className="h-4 w-4 mr-2 text-slate-400" />
                    {inquiry.contact_name}
                  </div>
                  <a href={`mailto:${inquiry.email}`} className="flex items-center text-indigo-700 bg-indigo-50 px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-100 transition-colors">
                    <Mail className="h-4 w-4 mr-2" />
                    {inquiry.email}
                  </a>
                  {inquiry.phone && (
                    <a href={`tel:${inquiry.phone}`} className="flex items-center text-slate-700 bg-slate-50 px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-100 transition-colors">
                      <Phone className="h-4 w-4 mr-2" />
                      {inquiry.phone}
                    </a>
                  )}
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">프로젝트 메시지</h4>
                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed text-sm bg-slate-50 p-6 rounded-2xl">
                  {inquiry.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
