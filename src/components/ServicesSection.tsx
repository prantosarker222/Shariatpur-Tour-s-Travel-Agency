import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { Lang, SERVICES, ServiceId, TRANSLATIONS } from '../data/content';

interface ServicesSectionProps {
  lang: Lang;
  onSelectServiceForDesk: (tab: 'air-ticket' | 'visa' | 'holiday' | 'hotel') => void;
}

export function ServicesSection({
  lang,
  onSelectServiceForDesk,
}: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<ServiceId>('air-ticket');
  const t = TRANSLATIONS[lang].services;
  const activeService =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="relative bg-[#F6F3EC] text-[#06101F] py-20 sm:py-28 border-b border-[#06101F]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#B28213]" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B28213]">
              {t.eyebrow}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.1] text-[#06101F]">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A5568] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Cardless Asymmetric Split: Numbered Editorial Index + Sticky Visual Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Hairline-separated interactive list */}
          <div className="lg:col-span-7 border-t border-[#06101F]/15">
            {SERVICES.map((service) => {
              const isActive = service.id === activeId;
              const copy = service[lang];

              return (
                <div
                  key={service.id}
                  className="border-b border-[#06101F]/15 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    onMouseEnter={() => setActiveId(service.id)}
                    aria-expanded={isActive}
                    className="w-full text-left py-6 sm:py-7 flex items-start justify-between gap-4 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span
                        className={`text-sm font-semibold tabular-nums transition-colors ${
                          isActive ? 'text-[#B28213]' : 'text-[#06101F]/40'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                            isActive
                              ? 'text-[#06101F]'
                              : 'text-[#06101F]/70 group-hover:text-[#06101F]'
                          }`}
                        >
                          {copy.title}
                        </h3>
                        <p className="text-xs sm:text-sm uppercase tracking-[0.14em] text-[#5B677A] mt-1">
                          {copy.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1.5 shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-[#06101F] border-[#06101F] text-[#E5B336] rotate-45'
                          : 'border-[#06101F]/20 text-[#06101F]/50 group-hover:border-[#06101F]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-9 sm:pl-14 pr-2 space-y-4">
                          <p className="text-sm sm:text-base text-[#364152] leading-relaxed max-w-xl">
                            {copy.description}
                          </p>
                          <ul className="space-y-2">
                            {copy.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-sm text-[#06101F]/85"
                              >
                                <Check className="w-4 h-4 text-[#B28213] shrink-0 mt-0.5" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Mobile inline image preview */}
                          <div className="lg:hidden mt-4 rounded-xl overflow-hidden aspect-[16/10] bg-[#06101F]">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => onSelectServiceForDesk(service.deskTab)}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-[#06101F] border-b border-[#06101F] pb-0.5 hover:text-[#B28213] hover:border-[#B28213] transition-colors cursor-pointer"
                            >
                              <span>{copy.cta}</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Editorial Photography Frame (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#06101F] shadow-2xl shadow-[#06101F]/15">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Calm dark vignette at bottom for caption clarity */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06101F]/90 via-[#06101F]/15 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 text-[#FAF8F3]">
                <span className="text-xs tracking-[0.2em] uppercase text-[#E5B336] font-semibold">
                  {activeService.number} — {activeService[lang].subtitle}
                </span>
                <p className="mt-1.5 font-editorial italic text-2xl text-[#FAF8F3]">
                  {activeService[lang].title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
