import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, Radio, Zap } from 'lucide-react';

const RouterShowcase: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-[#020617]">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header Section — خصّص النت والفايبر */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-bold tracking-wider mb-4"
          >
            {t('router.badge')} <span className="text-cyan-400">{t('router.badgeBrand')}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
          >
            {t('router.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-medium"
          >
            {t('router.subtitle')}
          </motion.p>
        </div>

        {/* هيرو المنتج — راوتر + توهج */}
        <div className="relative flex flex-col items-center justify-center mb-16 py-8 md:py-12 overflow-hidden">
          {/* توهج خلف وتحت الراوتر */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(95vw,520px)] h-[360px] md:h-[420px] rounded-[45%] bg-gradient-to-b from-blue-500/35 via-cyan-500/15 to-transparent blur-3xl pointer-events-none z-[1]" />
          <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-72 h-16 rounded-full bg-blue-400/30 blur-xl pointer-events-none z-[1]" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <img
              src="/routerprem.png?v=2"
              alt={t('router.altRouter')}
              className="w-[220px] md:w-[300px] lg:w-[340px] h-auto object-contain mx-auto block"
              style={{
                filter: 'drop-shadow(0 24px 48px rgba(0,0,0,0.45)) drop-shadow(0 0 0 1px rgba(255,255,255,0.03))',
              }}
            />
          </motion.div>

          {/* سطر قوة النت والتوزيع */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              {t('router.pill1')}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
              {t('router.pill2')}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
              {t('router.pill3')}
            </span>
          </motion.div>
        </div>


        {/* مواصفات الراوتر — نفس الشكل: 2 كبير + 2 صغير */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* كارد كبير: منفذ 2.5G */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-[40px] group-hover:bg-amber-500/20 transition-colors duration-500"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <Zap className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">{t('router.spec1Title')}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                  {t('router.spec1Desc')}
                </p>
              </div>
              <div className="mt-6 text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent">
                2.5G
              </div>
            </div>
          </motion.div>

          {/* كارد صغير: WiFi 6 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[40px] group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            <div className="relative z-10">
              <Radio className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t('router.spec2Title')}</h3>
              <p className="text-slate-400 text-sm">
                {t('router.spec2Desc')}
              </p>
            </div>
          </motion.div>

          {/* كارد صغير: ألعاب */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/10 rounded-full blur-[40px] group-hover:bg-purple-500/20 transition-colors duration-500"></div>
            <div className="relative z-10 text-center">
              <Shield className="w-8 h-8 text-emerald-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t('router.spec3Title')}</h3>
              <p className="text-slate-400 text-sm">
                {t('router.spec3Desc')}
              </p>
            </div>
          </motion.div>

          {/* كارد كبير: أمان وتحكم + بادج */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 rounded-2xl p-6 relative overflow-hidden group flex flex-col md:flex-row items-center gap-6"
          >
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-[40px] group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
            <div className="relative z-10 flex-1">
              <Shield className="w-8 h-8 text-emerald-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">{t('router.spec4Title')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t('router.spec4Desc')}
              </p>
            </div>
            <div className="relative z-10 w-full md:w-auto flex justify-center">
              <div className="w-24 h-24 rounded-xl border border-white/10 bg-black/50 flex items-center justify-center shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]">
                <span className="text-lg font-black text-white text-center leading-tight whitespace-pre-line">{t('router.spec4Badge')}</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default RouterShowcase;
