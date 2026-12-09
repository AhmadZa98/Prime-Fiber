
import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "أحمد منصور",
    role: "مصمم جرافيك",
    text: "سرعة الرفع مذهلة، أرفع الملفات الكبيرة في ثوانٍ.",
    rating: 5
  },
  {
    name: "سارة خليل",
    role: "صانعة محتوى",
    text: "البث المباشر بدقة 4K أصبح سهلاً جداً وبدون تقطيع.",
    rating: 5
  },
  {
    name: "رامي داوود",
    role: "لاعب محترف",
    text: "الـ Ping منخفض جداً ومستقر في الألعاب التنافسية.",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#020617] relative">
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/10 to-transparent pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">ثقة <span className="text-orange-500">العملاء</span></h2>
          <p className="text-slate-400 text-lg font-light">تجارب حقيقية لأداء برايم فايبر</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="glass-card p-8 rounded-3xl relative group border border-white/[0.03] hover:border-blue-500/20 transition-all duration-300 hover:-translate-y-1">
              <Quote className="absolute top-6 right-6 text-blue-500/10 w-8 h-8 rotate-180" />
              
              <div className="flex gap-0.5 mb-6 justify-start">
                {[...Array(r.rating)].map((_, idx) => (
                  <Star key={idx} size={14} className="text-orange-500 fill-orange-500" />
                ))}
              </div>
              
              <p className="text-slate-300 text-lg font-normal leading-relaxed mb-8 text-right relative z-10 min-h-[60px]">
                "{r.text}"
              </p>
              
              <div className="flex items-center gap-4 justify-start border-t border-white/5 pt-6">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 font-bold text-lg">
                  {r.name.charAt(0)}
                </div>
                <div className="text-right">
                  <h4 className="text-white font-bold text-sm group-hover:text-blue-400 transition-colors">{r.name}</h4>
                  <p className="text-slate-500 text-xs">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
