import { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import { Lang } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BookingDesk, DeskTab } from './components/BookingDesk';
import { DestinationsSection } from './components/DestinationsSection';
import { ProcessAndLocation } from './components/ProcessAndLocation';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [deskTab, setDeskTab] = useState<DeskTab>('air-ticket');
  const [preselectedDestination, setPreselectedDestination] = useState<{
    value: string;
    seq: number;
  } | null>(null);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToDesk = () => {
    const el = document.getElementById('booking-desk');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForDesk = (tab: DeskTab) => {
    setDeskTab(tab);
    scrollToDesk();
  };

  const handleInquireDestination = (cityCountry: string) => {
    setPreselectedDestination((prev) => ({
      value: cityCountry,
      seq: (prev?.seq ?? 0) + 1,
    }));
    setDeskTab('air-ticket');
    scrollToDesk();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#06101F]">
        {/* Aviation-gold scroll progress tracker */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#D4A024] origin-left z-[60] pointer-events-none"
        />
        <Navbar lang={lang} onToggleLang={setLang} />
        <main className="flex-1">
          <Hero lang={lang} />
          <ServicesSection
            lang={lang}
            onSelectServiceForDesk={handleSelectServiceForDesk}
          />
          <BookingDesk
            lang={lang}
            selectedTab={deskTab}
            preselectedDestination={preselectedDestination}
            onTabChange={setDeskTab}
          />
          <DestinationsSection
            lang={lang}
            onInquireDestination={handleInquireDestination}
          />
          <ProcessAndLocation lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </MotionConfig>
  );
}

export default App;
