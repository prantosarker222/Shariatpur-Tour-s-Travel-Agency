import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { AGENCY_CONTACT, Lang, TRANSLATIONS } from '../data/content';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="bg-[#06101F] text-[#FAF8F3] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 sm:py-16">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 pb-12 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden ring-1 ring-[#D4A024]/70 bg-black shrink-0">
              <img
                src="./images/logo.jpg"
                alt="Shariatpur Tour's & Travel Agency Logo"
                className="w-full h-full object-cover scale-[1.06]"
              />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                {AGENCY_CONTACT.name}
              </h3>
              <p className="font-editorial italic text-[#E5B336] text-base">
                {AGENCY_CONTACT.taglineSecondary}
              </p>
            </div>
          </div>

          <p className="text-sm text-[#A7B4C9] max-w-md leading-relaxed">
            {t.commitment}
          </p>
        </div>

        <div className="pt-8 sm:pr-32 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A7B4C9]">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {t.rights}. {AGENCY_CONTACT.addressShort}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={AGENCY_CONTACT.facebookShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E5B336] transition-colors"
            >
              Facebook
            </a>
            <a
              href={`https://wa.me/${AGENCY_CONTACT.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E5B336] transition-colors"
            >
              WhatsApp ({AGENCY_CONTACT.phoneDisplay})
            </a>
            <span className="text-[#FAF8F3]/60">{t.credit}</span>
          </div>
        </div>
      </div>

      {/* Subtle Fixed WhatsApp Quick-Connect FAB — appears cleanly after scrolling past Hero */}
      <AnimatePresence>
        {showFab && (
          <motion.a
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            href={`https://wa.me/${AGENCY_CONTACT.whatsappDigits}?text=${encodeURIComponent(
              "Hello Shariatpur Tour's & Travel Agency, I'd like to book a ticket or ask about visa services."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#D4A024] hover:bg-[#E5B336] text-[#06101F] font-semibold text-xs sm:text-sm shadow-xl shadow-black/30 transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  );
}
