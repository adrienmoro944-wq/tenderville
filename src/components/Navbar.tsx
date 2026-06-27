import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: '서비스', path: '/' },
    { name: '파트너', path: '/#partners' },
    { name: '인사이트', path: '/blog' },
    { name: '회사소개', path: '/#about' },
  ];

  const isActive = (path: string) => location.pathname === path && path !== '/#partners' && path !== '/#about';

  return (
    <nav className="fixed top-0 w-full h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-12 h-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black tracking-tighter text-indigo-600 uppercase">
            tendervillele
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold uppercase tracking-widest transition-colors ${
                  isActive(link.path) ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/admin"
            className="text-xs font-bold border border-slate-300 px-4 py-2 rounded uppercase tracking-wider hover:bg-slate-50 text-slate-700 transition-colors"
          >
            관리자 포털
          </Link>
          <Link
            to="/inquiry"
            className="bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded uppercase tracking-wider shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-indigo-500/30 transition-all duration-300"
          >
            문의하기
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-500 hover:text-slate-900 p-2"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-sm font-semibold uppercase tracking-widest ${
                  isActive(link.path)
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-3 px-3">
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="text-center text-xs font-bold border border-slate-300 px-4 py-3 rounded uppercase tracking-wider hover:bg-slate-50 text-slate-700"
              >
                관리자 포털
              </Link>
              <Link
                to="/inquiry"
                onClick={() => setIsOpen(false)}
                className="text-center bg-indigo-600 text-white text-xs font-bold px-4 py-3 rounded uppercase tracking-wider shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-indigo-500/30 transition-all duration-300"
              >
                문의하기
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
