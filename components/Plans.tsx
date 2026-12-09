import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Wifi, Zap, Rocket, ArrowUp, ArrowRight } from 'lucide-react';

interface PlansProps {
  onSubscribe: (planName: string) => void;
}

const planMeta = [
  { speed: "300", upload: "30", price: "119", icon: Wifi, gradient: "from-cyan-500 to-blue-500", isPopular: false },
  { speed: "500", upload: "100", price: "129", icon: Zap, gradient: "from-blue-600 to-indigo-600", isPopular: true },
  { speed: "1000", upload: "200", price: "149", icon: Rocket, gradient: "from-indigo-500 to-purple-600", isPopular: false },
];

const Plans: React.FC<PlansProps> = ({ onSubscribe }) => {
  const { t } = useTranslation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const plans = planMeta.map((meta, idx) => ({
    ...meta,
    name: t(`plans.items.${idx}.name`),
    description: t(`plans.items.${idx}.description`),
    features: t(`plans.items.${idx}.features`, { returnObjects: true }) as string[],
  }));

  return (
    <section id="plans" className="py-24 px-4 relative overflow-hidden bg-[#020617]">
      {/* Soft Ambient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[800px] pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{t('plans.title')} <span className="text-blue-500">{t('plans.titleHighlight')}</span></h2>
          <p className="text-slate-400 font-light text-lg">{t('plans.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-2 md:px-0">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                relative flex flex-col p-8 rounded-[2rem] border transition-all duration-500
                ${plan.isPopular 
                  ? 'bg-gradient-to-b from-white/[0.08] to-white/[0.02] border-blue-500/50 shadow-[0_0_40px_-10px_rgba(59,130,246,0.2)] md:-translate-y-4' 
                  : 'bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]'
                }
              `}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-blue-400/50">
                  {t('plans.popularBadge')}
                </div>
              )}

              {/* Icon & Name */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                  <p className="text-slate-400 text-xs font-normal">{plan.description}</p>
                </div>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-white shadow-lg`}>
                  <plan.icon size={22} />
                </div>
              </div>

              {/* Speed Display - Clean */}
              <div className="mb-8 border-b border-white/5 pb-8">
                <div className="flex items-baseline gap-1 font-outfit text-white">
                  <span className="text-5xl font-bold tracking-tight">{plan.speed}</span>
                  <span className="text-lg text-slate-500 font-medium">Mbps</span>
                </div>
                <div className="flex items-center gap-2 mt-2 text-sm text-slate-400 font-medium">
                  <ArrowUp size={14} className="text-green-500" />
                  <span>{t('plans.uploadReal', { upload: plan.upload })}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300 text-sm font-light">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 text-blue-400">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    {feat}
                  </li>
                ))}
              </ul>

              {/* Price & CTA */}
              <div className="mt-auto">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-right">
                    <span className="text-xs text-slate-500 block mb-1">{t('plans.monthlyPrice')}</span>
                    <div className="flex items-end gap-1 font-outfit">
                      <span className="text-3xl font-bold text-white">{plan.price}</span>
                      <span className="text-sm text-slate-500 mb-1">₪</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => onSubscribe(plan.name)}
                  className={`
                    w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2
                    ${plan.isPopular 
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20' 
                      : 'bg-white/5 hover:bg-white text-white hover:text-slate-900'
                    }
                  `}
                >
                  {t('plans.cta')}
                  <ArrowRight size={16} className={`transition-transform duration-300 ${hoveredIndex === idx ? '-translate-x-1' : ''}`} />
                </button>
              </div>

            </div>
          ))}
        </div>

  
      </div>
    </section>
  );
};

export default Plans;
