
import React, { useState, useMemo } from 'react';
import { Monitor, Gamepad2, Users, Zap } from 'lucide-react';

interface UsageCalculatorProps {
  onSubscribe: (planName: string) => void;
}

const UsageCalculator: React.FC<UsageCalculatorProps> = ({ onSubscribe }) => {
  const [users, setUsers] = useState(3);
  const [gaming, setGaming] = useState(false);
  const [streaming, setStreaming] = useState(false);

  const recommendedPlan = useMemo(() => {
    let score = users * 60;
    if (gaming) score += 250;
    if (streaming) score += 350;
    
    if (score <= 400) return { name: "300 Mbps", desc: "باقة برايم كلاسيك" };
    if (score <= 1200) return { name: "1000 Mbps", desc: "برايم ألترا" };
    return { name: "2500 Mbps", desc: "باقة النخبة" };
  }, [users, gaming, streaming]);

  return (
    <section className="py-24 px-6 bg-[#020617] relative overflow-hidden">
      <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-3xl border border-white/[0.05] relative z-10">
        <div className="absolute top-0 right-0 w-60 h-60 bg-blue-600/5 blur-[80px] rounded-full pointer-events-none"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">احسب <span className="text-orange-500">احتياجك</span></h2>
          <p className="text-slate-400 text-lg font-light">أخبرنا عن استخدامك وسنرشح لك الأداء الأفضل</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
            {/* User Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white font-bold text-sm flex items-center gap-2">
                  <Users size={18} className="text-blue-500" />
                  عدد الأجهزة
                </span>
                <span className="text-orange-500 font-bold text-2xl font-outfit">{users}</span>
              </div>
              <div className="relative">
                <input 
                  type="range" 
                  min="1" max="25" 
                  value={users} 
                  onChange={(e) => setUsers(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  style={{ direction: 'ltr' }}
                />
              </div>
            </div>

            {/* Toggles */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setGaming(!gaming)}
                className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-3 group ${gaming ? 'bg-blue-600/10 border-blue-500 text-blue-500' : 'bg-slate-900/40 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                <Gamepad2 size={28} className={gaming ? 'scale-110 drop-shadow-lg' : ''} />
                <span className="font-bold text-sm">ألعاب احترافية</span>
              </button>
              <button 
                onClick={() => setStreaming(!streaming)}
                className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-3 group ${streaming ? 'bg-orange-500/10 border-orange-500 text-orange-500' : 'bg-slate-900/40 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                <Monitor size={28} className={streaming ? 'scale-110 drop-shadow-lg' : ''} />
                <span className="font-bold text-sm">بث 4K / 8K</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-900/50 p-8 rounded-3xl border border-blue-500/20 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="relative z-10 w-16 h-16 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-500 mb-6">
              <Zap size={32} fill="currentColor" />
            </div>
            <h4 className="text-slate-500 font-medium mb-2 text-xs uppercase tracking-wider">الباقة المقترحة</h4>
            <div className="text-4xl lg:text-5xl font-bold text-white mb-2 font-outfit tracking-tight">
              {recommendedPlan.name}
            </div>
            <p className="text-orange-500 font-medium text-lg mb-8">{recommendedPlan.desc}</p>
            <button 
              onClick={() => onSubscribe(recommendedPlan.name)}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg active:scale-95"
            >
              اشترك في هذه الباقة
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UsageCalculator;
