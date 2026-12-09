import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { LANGUAGES, type LangCode } from '../i18n';

interface HeaderProps {
  onHomeClick: () => void;
  onSubscribe: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick, onSubscribe }) => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const setLang = (code: LangCode) => {
    i18n.changeLanguage(code);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
      isScrolled ? 'bg-[#020617]/90 backdrop-blur-md py-3 border-b border-white/5 shadow-lg shadow-blue-900/5' : 'bg-transparent py-5'
    }`} aria-label={t('header.navAria')}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <div 
          className="flex items-center gap-3 group cursor-pointer order-last md:order-none"
          onClick={onHomeClick}
        >
          <img 
            src="/prime-fiber-logo.png" 
            alt="Prime Fiber" 
            className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105 duration-300"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <button onClick={onHomeClick} className="text-slate-300 hover:text-white transition-all hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{t('header.home')}</button>
          <a href="#features" className="text-slate-300 hover:text-white transition-all hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{t('header.features')}</a>
          <a href="#plans" className="text-slate-300 hover:text-white transition-all hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{t('header.plans')}</a>
        </div>

        {/* Language Switcher + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/10">
            {LANGUAGES.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${i18n.language === code ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <a
            href="#plans"
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 active:scale-95 transform flex items-center justify-center"
          >
            {t('header.subscribe')}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#020617]/95 backdrop-blur-xl border-b border-white/5 p-6 md:hidden flex flex-col gap-0 shadow-2xl" dir={LANGUAGES.find(l => l.code === i18n.language)?.dir ?? 'rtl'}>
          <button onClick={() => { onHomeClick(); setIsMobileMenuOpen(false); }} className="text-lg font-bold text-white border-b border-white/5 py-3 hover:text-blue-400 transition-colors text-right">{t('header.home')}</button>
          <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-white border-b border-white/5 py-3 hover:text-blue-400 transition-colors text-right">{t('header.features')}</a>
          <a href="#plans" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-white border-b border-white/5 py-3 hover:text-blue-400 transition-colors text-right">{t('header.plans')}</a>
          <div className="flex gap-2 mt-3 flex-wrap">
            {LANGUAGES.map(({ code, label }) => (
              <button key={code} onClick={() => setLang(code)} className={`px-3 py-2 rounded-lg text-sm font-bold ${i18n.language === code ? 'bg-blue-600 text-white' : 'bg-white/5 text-slate-400'}`}>{label}</button>
            ))}
          </div>
          <a href="#plans" onClick={() => setIsMobileMenuOpen(false)} className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3.5 rounded-xl font-bold text-lg mt-3 text-center shadow-lg shadow-blue-900/20 active:scale-95">
            {t('header.subscribe')}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Header;
 