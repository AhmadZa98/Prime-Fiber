
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Zap, Rocket } from 'lucide-react';

interface HeroProps {
  onScrollToPlans: () => void;
  onScrollToMore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onScrollToPlans, onScrollToMore }) => {
  const { t } = useTranslation();
  const [isBoosting, setIsBoosting] = useState(false);
  const [speed, setSpeed] = useState(15);
  const animationRef = useRef<number>(0);

  // Speed Counter Animation
  useEffect(() => {
    if (isBoosting) {
      const animate = () => {
        setSpeed(prev => {
          if (prev >= 1000) return 1000;
          return prev + Math.floor(Math.random() * 50) + 10;
        });
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      const animate = () => {
        setSpeed(prev => {
          if (prev <= 15) return 15;
          return prev - Math.floor(Math.random() * 80) - 20;
        });
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [isBoosting]);

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-24 pb-12 px-4 sm:px-6 overflow-hidden bg-[#020617] perspective-1000">
      
      {/* 1. Warp Speed Background */}
      <div className={`absolute inset-0 overflow-hidden transition-all duration-1000 ${isBoosting ? 'opacity-100' : 'opacity-60'}`}>
        {/* Central Point Glow */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 rounded-full blur-[60px] sm:blur-[100px] transition-all duration-300 ${isBoosting ? 'w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] opacity-30' : 'w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] opacity-10'}`}></div>
        
        {/* Star Streaks */}
        <div className="absolute inset-0 [perspective:1000px] [transform-style:preserve-3d]">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 bg-white rounded-full"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                opacity: Math.random() * 0.7 + 0.3,
                transform: `
                  rotate(${Math.random() * 360}deg) 
                  translateY(${Math.random() * 500 + 100}px) 
                  translateZ(${Math.random() * 500}px)
                `,
                animation: `warp ${isBoosting ? '0.2s' : '3s'} linear infinite`,
                animationDelay: `-${Math.random() * 3}s`,
                boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)'
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* 2. Grid Floor (Retro-Futuristic) */}
      <div className={`absolute bottom-0 left-0 w-full h-1/2 bg-[linear-gradient(to_top,rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(to_right,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:2rem_2rem] sm:bg-[size:4rem_4rem] [transform:perspective(500px)_rotateX(60deg)] origin-bottom pointer-events-none transition-transform duration-700 ${isBoosting ? 'scale-110' : 'scale-100'}`}></div>

      {/* 3. Main Content Layer */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 sm:mb-8 animate-in slide-in-from-top-4 fade-in duration-700">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-orange-500 animate-pulse"></span>
          <span className="text-slate-300 text-[10px] sm:text-xs font-bold tracking-wider">{t('hero.badge')}</span>
        </div>

        {/* Dynamic Speed Counter (Background Text) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 select-none pointer-events-none w-full overflow-hidden flex justify-center">
          <span className={`text-[8rem] sm:text-[12rem] md:text-[20rem] font-black font-outfit leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/5 to-transparent transition-all duration-100 ${isBoosting ? 'blur-sm scale-110' : 'blur-0 scale-100'}`}>
            {speed}
          </span>
        </div>

        {/* Headlines */}
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-4 sm:mb-6 tracking-tight leading-[1.2] drop-shadow-2xl px-2">
          <span className="block">{t('hero.title1')}</span>
          <span className="block">{t('hero.title2')}</span>
          <span className={`inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-white transition-all duration-300 ${isBoosting ? 'animate-pulse' : ''}`}>
            {t('hero.title3')}
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-2xl text-slate-400 max-w-xl md:max-w-2xl mx-auto mb-8 md:mb-12 font-light leading-relaxed px-4">
          {t('hero.subtitle')}
        </p>

        {/* Interaction Zone */}
        <div className="flex flex-col items-center gap-6 sm:gap-8 w-full">
          
          {/* Boost Button */}
          <div className="relative group touch-manipulation">
            <div className={`absolute inset-0 bg-blue-600 rounded-full blur-xl transition-all duration-200 ${isBoosting ? 'scale-150 opacity-80' : 'scale-100 opacity-40 group-hover:opacity-60'}`}></div>
            <button
              onMouseDown={() => setIsBoosting(true)}
              onMouseUp={() => setIsBoosting(false)}
              onMouseLeave={() => setIsBoosting(false)}
              onTouchStart={() => setIsBoosting(true)}
              onTouchEnd={() => setIsBoosting(false)}
              className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-[#0f172a] rounded-full border border-blue-500/30 flex items-center justify-center cursor-pointer transition-transform active:scale-95 z-20 overflow-hidden select-none"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <div className={`absolute inset-0 bg-gradient-to-t from-blue-600 to-transparent opacity-0 transition-opacity duration-300 ${isBoosting ? 'opacity-50' : ''}`}></div>
              <Rocket 
                size={32} 
                className={`text-white transition-all duration-300 sm:w-10 sm:h-10 ${isBoosting ? '-translate-y-1 translate-x-1 text-orange-500' : ''}`} 
              />
              <span className="absolute bottom-3 sm:bottom-4 text-[8px] sm:text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                {isBoosting ? t('hero.boost') : t('hero.press')}
              </span>
            </button>
            
            {/* Instructional Tooltip */}
            {!isBoosting && (
              <div className="absolute top-full mt-3 sm:mt-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-xs font-bold text-blue-400 animate-bounce bg-slate-900/80 px-2 py-1 rounded-md border border-blue-500/20">
                {t('hero.tooltip')}
              </div>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-8 w-full sm:w-auto px-6 sm:px-0">
            <button 
              onClick={onScrollToPlans}
              className="w-full sm:w-auto bg-white text-slate-900 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-blue-50 transition-colors shadow-lg shadow-white/10 flex items-center justify-center gap-2 active:scale-95"
            >
              {t('hero.ctaSubscribe')}
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={onScrollToMore}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg text-white border border-white/10 hover:bg-white/5 transition-colors backdrop-blur-md flex items-center justify-center gap-2 active:scale-95"
            >
              <Zap size={18} className="text-orange-500" />
              {t('hero.more')}
            </button>
          </div>

        </div>

        {/* Floating Stats */}
        <div className="mt-12 md:mt-20 grid grid-cols-3 gap-2 sm:gap-4 md:gap-12 w-full max-w-3xl border-t border-white/5 pt-6 sm:pt-8">
           <div className="text-center p-2 rounded-xl hover:bg-white/5 transition-colors">
             <div className="text-orange-500 font-bold text-[10px] sm:text-sm mb-0.5 sm:mb-1 uppercase tracking-wider">{t('hero.latency')}</div>
             <div className="text-white font-outfit text-xl sm:text-2xl md:text-4xl font-bold">{isBoosting ? '1' : '2'} <span className="text-[10px] sm:text-sm text-slate-500">ms</span></div>
           </div>
           <div className="text-center relative p-2 rounded-xl hover:bg-white/5 transition-colors">
             <div className="absolute -inset-4 bg-blue-500/5 blur-xl rounded-full hidden sm:block"></div>
             <div className="text-blue-500 font-bold text-[10px] sm:text-sm mb-0.5 sm:mb-1 uppercase tracking-wider relative">{t('hero.speed')}</div>
             <div className="text-white font-outfit text-xl sm:text-2xl md:text-4xl font-bold relative">{speed} <span className="text-[10px] sm:text-sm text-slate-500">Mbps</span></div>
           </div>
           <div className="text-center p-2 rounded-xl hover:bg-white/5 transition-colors">
             <div className="text-green-500 font-bold text-[10px] sm:text-sm mb-0.5 sm:mb-1 uppercase tracking-wider">{t('hero.uptime')}</div>
             <div className="text-white font-outfit text-xl sm:text-2xl md:text-4xl font-bold">99.9<span className="text-[10px] sm:text-sm text-slate-500">%</span></div>
           </div>
        </div>

      </div>

      <style>{`
        @keyframes warp {
          0% { opacity: 0; transform: rotate(var(--r, 0deg)) translateY(0) translateZ(0); }
          20% { opacity: 1; }
          100% { opacity: 0; transform: rotate(var(--r, 0deg)) translateY(500px) translateZ(500px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
