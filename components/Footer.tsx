import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020617] border-t border-white/5 pt-12 pb-8 px-6 relative overflow-hidden font-tajawal text-right">
      {/* Subtle Glow at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[100px] bg-blue-600/10 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-10">
        
        {/* Top Section: Brand & Contact Info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-10">
          
          {/* Brand Section */}
          <div className="flex items-center gap-4 group cursor-pointer" onClick={scrollToTop}>
            <img 
              src="/prime-fiber-logo.png" 
              alt="Prime Fiber" 
              className="h-12 w-auto object-contain transition-transform group-hover:scale-110"
            />
          </div>

          {/* Contact Details Cards */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
             <a href="tel:*8271" className="flex items-center gap-4 bg-white/[0.03] hover:bg-white/[0.08] px-6 py-3 rounded-2xl transition-all group border border-white/5 hover:border-blue-500/30">
                <div className="flex flex-col items-end">
                  <span className="text-xs text-slate-500 font-medium mb-0.5">{t('footer.customerService')}</span>
                  <span className="font-outfit font-bold text-white text-lg group-hover:text-blue-400 transition-colors" dir="ltr">*8271</span>
                </div>
                <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all text-blue-500">
                  <Phone size={18} />
                </div>
             </a>
             <a href="mailto:info@primefiber.co.il" className="flex items-center gap-4 bg-white/[0.03] hover:bg-white/[0.08] px-6 py-3 rounded-2xl transition-all group border border-white/5 hover:border-blue-500/30">
                <div className="flex flex-col items-end">
                  <span className="text-xs text-slate-500 font-medium mb-0.5">{t('footer.email')}</span>
                  <span className="font-outfit font-bold text-white text-lg group-hover:text-blue-400 transition-colors" dir="ltr">info@primefiber.co.il</span>
                </div>
                <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all text-blue-500">
                  <Mail size={18} />
                </div>
             </a>
             
             {/* <div className="flex items-center gap-4 bg-white/[0.03] hover:bg-white/[0.08] px-6 py-3 rounded-2xl transition-all group border border-white/5 hover:border-orange-500/30 cursor-default">
                <div className="flex flex-col items-end">
                  <span className="text-xs text-slate-500 font-medium mb-0.5">المقر الرئيسي</span>
                  <span className="text-slate-300 font-bold group-hover:text-white transition-colors">تل أبيب، برج التكنولوجيا</span>
                </div>
                <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all text-orange-500">
                  <MapPin size={18} />
                </div>
             </div> */}
          </div>

        </div>

        {/* Bottom Section: Socials & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start gap-1 text-xs text-slate-500 font-medium order-2 md:order-1">
            <p>{t('footer.copyright')}</p>
            <p className="flex items-center gap-1 opacity-60">
              {t('footer.madeWith')} <Heart size={10} className="text-red-500 fill-red-500" /> {t('footer.madeWithSuffix')}
            </p>
          </div>

          {/* <div className="flex items-center gap-3 order-1 md:order-2">
            {[Facebook, Twitter, Instagram].map((Icon, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-sm"
              >
                <Icon size={18} />
              </a>
            ))}
          </div> */}

        </div>
      </div>
    </footer>
  );
};

export default Footer;
