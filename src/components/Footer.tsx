import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-12 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-medium text-slate-400 uppercase tracking-[0.2em]">
        <div className="text-center md:text-left">
          &copy; {new Date().getFullYear()} TENDERVILLELE CORP. ALL RIGHTS RESERVED.
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <Link to="/" className="hover:text-slate-900 transition-colors">개인정보처리방침</Link>
          <Link to="/" className="hover:text-slate-900 transition-colors">이용약관</Link>
          <Link to="/admin" className="text-slate-900 font-bold hover:text-indigo-600 transition-colors">관리자 대시보드 로그인</Link>
        </div>
      </div>
    </footer>
  );
}
