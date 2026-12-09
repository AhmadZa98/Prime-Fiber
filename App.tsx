import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, type LangCode } from './i18n';
// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Plans from './components/Plans';
import RouterShowcase from './components/RouterShowcase';
import FiberAssistant from './components/FiberAssistant';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import SubscribeModal from './components/SubscribeModal';

const App: React.FC = () => {
  const { i18n, t } = useTranslation();
  const [showAssistant, setShowAssistant] = useState(false);
  const [showSubscribe, setShowSubscribe] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [scrollProgress, setScrollProgress] = useState(0);

  const langConfig = LANGUAGES.find(l => l.code === i18n.language) ?? LANGUAGES[0];
  const isRtl = langConfig.dir === 'rtl';

  useEffect(() => {
    document.documentElement.dir = langConfig.dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language, langConfig.dir]);

  // SEO: update document title and meta (description, og, twitter) when language changes
  useEffect(() => {
    const title = t('seo.title');
    const description = t('seo.description');
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', description);
  }, [i18n.language, t]);

  // Handle Scroll Progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToPlans = () => {
    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubscribe = (plan?: string) => {
    setSelectedPlan(plan);
    setShowSubscribe(true);
  };

  return (
    <div className={`min-h-screen bg-[#020617] selection:bg-blue-500/30 font-tajawal ${isRtl ? 'text-right' : 'text-left'}`} dir={langConfig.dir}>
      {/* Skip to main content — for accessibility & SEO */}
      <a href="#main" className="skip-link">
        {t('seo.skipToContent')}
      </a>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[110] bg-transparent">
        <div 
          className="h-full bg-gradient-to-r from-orange-500 to-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
          style={{ width: `${scrollProgress * 100}%` }}
        ></div>
      </div>

      <Header 
        onHomeClick={goToHome} 
        onSubscribe={() => handleSubscribe()}
      />
      
      <main id="main" role="main">
        <Hero onScrollToPlans={scrollToPlans} onScrollToMore={scrollToFeatures} />
        
        <div className="relative h-px bg-gradient-to-r from-transparent via-blue-600/30 to-transparent"></div>

        <Features />

        <Plans onSubscribe={handleSubscribe} />

        <RouterShowcase />

        {/* Testimonials — متوقف مؤقتاً */}
        {/* <Testimonials /> */}

        {/* CTA Section — متوقف مؤقتاً */}
        {/* <section className="py-24 px-6 relative overflow-hidden">
          ...
        </section> */}
      </main>

      <Footer />

      {/* FiberAssistant — متوقف مؤقتاً */}
      {/* <button ... المساعد الذكي </button> */}
      {/* {showAssistant && <FiberAssistant ... />} */}

      <SubscribeModal 
        isOpen={showSubscribe} 
        onClose={() => setShowSubscribe(false)} 
        planName={selectedPlan}
      />
    </div>
  );
};

export default App;
