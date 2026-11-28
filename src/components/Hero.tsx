import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle, MapPin } from 'lucide-react';
import { AGENCY_CONTACT, Lang, TRANSLATIONS } from '../data/content';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const { scrollY } = useScroll();
  const bgScale = useTransform(scrollY, [0, 600], [1, 1.08]);
  const bgOpacity = useTransform(scrollY, [0, 600], [1, 0.45]);

  return (
    <section
      id="top"
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#06101F] text-[#FAF8F3]"
    >
      {/* Full-bleed edge-to-edge editorial aviation visual */}
      <motion.div
        style={{ scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="./images/hero-aviation.jpg"
          alt="Commercial airliner ascending above twilight clouds at golden hour"
          className="w-full h-full object-cover object-[62%_center] sm:object-center"
        />
        {/* Quiet left-side gradient scrim ensuring pristine legibility without muddying the golden plane horizon */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06101F]/95 via-[#06101F]/70 sm:via-[#06101F]/58 to-[#06101F]/20 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06101F] via-transparent to-[#06101F]/55" />
      </motion.div>

      {/* Top spacer matching fixed navbar height so combined header + hero fit cleanly in 100svh */}
      <div className="h-20 sm:h-24 shrink-0 relative z-10" />

      {/* Main Poster Content Column — anchored to the calm left twilight sky */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 my-auto py-8 sm:py-12">
        <div className="max-w-2xl">
          {/* 1. Brand Eyebrow First */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="w-8 h-[1px] bg-[#D4A024]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#E5B336]">
              {t.eyebrow}
            </span>
          </motion.div>

          {/* 2. Headline Second */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#FAF8F3]"
          >
            {t.headlinePrefix}
            <span className="font-editorial italic font-semibold text-[#E5B336] tracking-normal">
              {t.headlineItalic}
            </span>
          </motion.h1>

          {/* 3. Concise Supporting Line Third */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base sm:text-lg text-[#FAF8F3]/80 leading-relaxed max-w-xl"
          >
            {t.body}
          </motion.p>

          {/* 4. Focused Dual CTA Fourth */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={`https://wa.me/${AGENCY_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                "Hello Shariatpur Tour's & Travel Agency, I would like to inquire about air ticket / visa services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D4A024] hover:bg-[#E5B336] text-[#06101F] font-semibold text-sm sm:text-base transition-all shadow-lg shadow-[#06101F]/30 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.ctaPrimary}</span>
            </a>

            <a
              href="#booking-desk"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-[#E5B336] text-[#FAF8F3] hover:text-[#E5B336] font-medium text-sm sm:text-base transition-colors backdrop-blur-xs"
            >
              <span>{t.ctaSecondary}</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Edge Hairline Strip — No boxes, just clean editorial grounding */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="relative z-10 w-full border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#FAF8F3]/65">
          <span className="font-editorial italic text-sm sm:text-base text-[#E5B336]/90">
            {t.motto}
          </span>
          <a
            href="#visit"
            className="inline-flex items-center gap-1.5 hover:text-[#FAF8F3] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D4A024]" />
            <span>{t.locationTag}</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
