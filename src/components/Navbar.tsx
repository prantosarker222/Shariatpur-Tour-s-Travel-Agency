import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AGENCY_CONTACT, Lang, TRANSLATIONS } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: t.services },
    { href: '#booking-desk', label: t.desk },
    { href: '#destinations', label: t.destinations },
    { href: '#visit', label: t.visit },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06101F]/92 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#06101F]/80 via-[#06101F]/40 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Emblem & Wordmark */}
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden ring-1 ring-[#D4A024]/70 bg-black shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img
              src="./images/logo.jpg"
              alt="Shariatpur Tour's & Travel Agency Logo"
              className="w-full h-full object-cover scale-[1.06]"
            />
          </div>
          <div className="leading-tight min-w-0">
            <span className="block text-xs sm:text-base font-bold tracking-tight text-[#FAF8F3] truncate">
              SHARIATPUR
            </span>
            <span className="block text-[9px] sm:text-[11px] uppercase tracking-[0.09em] sm:tracking-[0.18em] text-[#E5B336] font-medium truncate">
              Tour&apos;s &amp; Travel Agency
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#FAF8F3]/80">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#E5B336] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#E5B336] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language + Hotline */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Minimal EN / বাংলা Switch */}
          <div
            className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] sm:text-xs"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2 sm:px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#D4A024] text-[#06101F]'
                  : 'text-[#FAF8F3]/75 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2 sm:px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#D4A024] text-[#06101F]'
                  : 'text-[#FAF8F3]/75 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>

          <a
            href={`tel:${AGENCY_CONTACT.phoneIntl.replace(/\s+/g, '')}`}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A024] hover:bg-[#E5B336] text-[#06101F] text-xs sm:text-sm font-semibold tracking-tight transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{t.callNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full border border-white/15 text-[#FAF8F3] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#06101F]/98 border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#FAF8F3]/90 hover:text-[#E5B336] py-1 border-b border-white/5"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`https://wa.me/${AGENCY_CONTACT.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#D4A024] text-[#06101F] font-semibold text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{AGENCY_CONTACT.phoneIntl}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
