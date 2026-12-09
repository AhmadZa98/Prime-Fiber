import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Cpu, Smartphone, Monitor, Gamepad2, Wifi } from 'lucide-react';

const featureIcons = [
  { Icon: Gamepad2, color: "text-purple-400", bg: "bg-purple-500/10", border: "group-hover:border-purple-500/50" },
  { Icon: ShieldCheck, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "group-hover:border-emerald-500/50" },
  { Icon: Cpu, color: "text-blue-400", bg: "bg-blue-500/10", border: "group-hover:border-blue-500/50" },
  { Icon: Smartphone, color: "text-orange-400", bg: "bg-orange-500/10", border: "group-hover:border-orange-500/50" },
  { Icon: Monitor, color: "text-pink-400", bg: "bg-pink-500/10", border: "group-hover:border-pink-500/50" },
  { Icon: Wifi, color: "text-cyan-400", bg: "bg-cyan-500/10", border: "group-hover:border-cyan-500/50" },
];

const Features: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section id="features" className="py-32 px-4 md:px-6 bg-[#020617] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Main Container Frame */}
        <div className="relative rounded-[3rem] p-1 bg-gradient-to-b from-blue-500/20 via-transparent to-blue-500/5 animate-on-scroll">
            <div className="absolute inset-0 bg-[#020617] rounded-[3rem] m-[1px]"></div>
            
            {/* Inner Content */}
            <div className="relative z-10 bg-slate-950/50 backdrop-blur-2xl rounded-[3rem] p-8 md:p-16 overflow-hidden">
                
                {/* Grid Background Effect */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(30,58,138,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,138,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none"></div>

                {/* Header Section */}
                <div className="text-center mb-20 relative animate-on-scroll">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    {t('features.badge')}
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                      {t('features.title')}
                  </h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
                      {t('features.subtitle1')}
                      <br />
                      {t('features.subtitle2')}
                  </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                    {featureIcons.map((f, idx) => (
                        <div 
                        key={idx}
                        className={`group p-8 rounded-3xl bg-[#0b1121] border border-white/5 hover:bg-[#0f1729] transition-all duration-500 hover:-translate-y-2 relative overflow-hidden text-right shadow-lg animate-on-scroll hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] ${f.border}`}
                        style={{ animationDelay: `${idx * 100}ms` }}
                        >
                        {/* Hover Gradient Blob */}
                        <div className={`absolute -right-10 -top-10 w-40 h-40 ${f.bg} blur-[60px] rounded-full group-hover:blur-[80px] transition-all duration-500 opacity-0 group-hover:opacity-100`}></div>

                        <div className={`relative z-10 mb-6 p-4 w-fit rounded-2xl bg-slate-900/50 border border-white/5 ${f.color} group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                            <f.Icon className="w-8 h-8" />
                        </div>
                        
                        <h3 className="relative z-10 text-2xl font-bold mb-3 text-white group-hover:text-blue-100 transition-colors">
                            {t(`features.list.${idx}.title`)}
                        </h3>
                        
                        <p className="relative z-10 text-slate-400 leading-relaxed text-sm group-hover:text-slate-300 transition-colors border-t border-white/5 pt-4 mt-4 font-normal">
                            {t(`features.list.${idx}.desc`)}
                        </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
