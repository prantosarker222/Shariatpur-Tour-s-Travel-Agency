import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  DESTINATIONS,
  DestinationRegion,
  Lang,
  TRANSLATIONS,
} from '../data/content';

interface DestinationsSectionProps {
  lang: Lang;
  onInquireDestination: (cityCountry: string) => void;
}

export function DestinationsSection({
  lang,
  onInquireDestination,
}: DestinationsSectionProps) {
  const [region, setRegion] = useState<DestinationRegion>('all');
  const t = TRANSLATIONS[lang].destinations;

  const filtered =
    region === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.region === region);

  const filterKeys: DestinationRegion[] = [
    'all',
    'middle-east',
    'europe-uk',
    'asia-pacific',
  ];

  return (
    <section
      id="destinations"
      className="bg-[#F6F3EC] text-[#06101F] py-20 sm:py-28 border-b border-[#06101F]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#B28213]" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B28213]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.08]">
              {t.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A5568]">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-[#06101F]/15 pb-2">
            {filterKeys.map((key) => {
              const active = region === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRegion(key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#06101F] text-[#FAF8F3]'
                      : 'text-[#4A5568] hover:text-[#06101F]'
                  }`}
                >
                  {t.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Image-Led Editorial Destination Grid (Cardless — clean photography + typography below) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {filtered.map((item, idx) => {
            const copy = item[lang];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.15) }}
                className="group"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#06101F]">
                  <img
                    src={item.image}
                    alt={`${copy.city}, ${copy.country}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06101F]/55 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute bottom-4 left-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F3]/95">
                    {copy.country}
                  </span>
                </div>

                <div className="pt-5 flex items-start justify-between gap-4 border-b border-[#06101F]/12 pb-5">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-[#06101F]">
                      {copy.city}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#B28213] font-semibold mt-1">
                      {copy.scope}
                    </p>
                    <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed max-w-lg">
                      {copy.note}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInquireDestination(`${item.en.city}, ${item.en.country}`)}
                    aria-label={`${t.planAction} — ${copy.city}`}
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#06101F] hover:text-[#B28213] border border-[#06101F]/20 hover:border-[#B28213] rounded-full px-4 py-2 transition-colors cursor-pointer"
                  >
                    <span className="hidden sm:inline">{t.planAction}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Hairline 3-Step Process Strip */}
        <div className="mt-20 pt-14 border-t border-[#06101F]/15">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B28213] mb-8">
            {t.processEyebrow}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#06101F]/15">
            {t.steps.map((step) => (
              <div
                key={step.num}
                className="py-6 md:py-0 md:px-8 first:pl-0 last:pr-0"
              >
                <span className="font-editorial italic text-3xl text-[#B28213]">
                  {step.num}
                </span>
                <h4 className="mt-2 text-lg font-bold text-[#06101F]">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
