import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Plane,
  FileCheck2,
  Palmtree,
  Building2,
  MessageCircle,
  Mail,
  Copy,
  Check,
  Phone,
} from 'lucide-react';
import { AGENCY_CONTACT, Lang, TRANSLATIONS } from '../data/content';

export type DeskTab = 'air-ticket' | 'visa' | 'holiday' | 'hotel';

interface BookingDeskProps {
  lang: Lang;
  selectedTab: DeskTab;
  preselectedDestination: { value: string; seq: number } | null;
  onTabChange: (tab: DeskTab) => void;
}

export function BookingDesk({
  lang,
  selectedTab,
  preselectedDestination,
  onTabChange,
}: BookingDeskProps) {
  const t = TRANSLATIONS[lang].desk;

  const [tripType, setTripType] = useState<'Round-Trip' | 'One-Way'>('Round-Trip');
  const [origin, setOrigin] = useState('Dhaka (DAC)');
  const [destination, setDestination] = useState('Dubai, UAE');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState('1 Adult');
  const [visaType, setVisaType] = useState('Tourist / Visit');
  const [duration, setDuration] = useState('5 Days / 4 Nights');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedDestination?.value) {
      setDestination(preselectedDestination.value);
    }
  }, [preselectedDestination]);

  const tabMeta: { id: DeskTab; label: string; icon: typeof Plane }[] = [
    { id: 'air-ticket', label: t.tabs['air-ticket'], icon: Plane },
    { id: 'visa', label: t.tabs.visa, icon: FileCheck2 },
    { id: 'holiday', label: t.tabs.holiday, icon: Palmtree },
    { id: 'hotel', label: t.tabs.hotel, icon: Building2 },
  ];

  const summaryText = useMemo(() => {
    const lines = [
      `Booking Inquiry — ${AGENCY_CONTACT.name}`,
      `Service: ${TRANSLATIONS.en.desk.tabs[selectedTab]}`,
    ];

    if (selectedTab === 'air-ticket') {
      lines.push(`Trip Type: ${tripType}`);
      lines.push(`Route: ${origin || 'Dhaka (DAC)'} -> ${destination || 'Flexible'}`);
    } else if (selectedTab === 'visa') {
      lines.push(`Target Country: ${destination || 'Not specified'}`);
      lines.push(`Visa Category: ${visaType}`);
    } else if (selectedTab === 'holiday') {
      lines.push(`Destination: ${destination || 'Not specified'}`);
      lines.push(`Duration: ${duration}`);
    } else {
      lines.push(`City / Country: ${destination || 'Not specified'}`);
      lines.push(`Duration: ${duration}`);
    }

    if (travelDate) lines.push(`Preferred Date: ${travelDate}`);
    lines.push(`Travelers / Guests: ${travelers}`);
    if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
    if (customerPhone.trim()) lines.push(`Phone: ${customerPhone.trim()}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);

    return lines.join('\n');
  }, [
    selectedTab,
    tripType,
    origin,
    destination,
    visaType,
    duration,
    travelDate,
    travelers,
    customerName,
    customerPhone,
    notes,
  ]);

  const whatsappHref = `https://wa.me/${AGENCY_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    summaryText
  )}`;

  const mailtoHref = `mailto:${AGENCY_CONTACT.emailPrimary}?subject=${encodeURIComponent(
    `${TRANSLATIONS.en.desk.tabs[selectedTab]} Inquiry — ${destination || 'Travel Request'}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback omitted cleanly
    }
  };

  return (
    <section
      id="booking-desk"
      className="relative bg-[#06101F] text-[#FAF8F3] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle architectural radial ambience */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#D4A024]/8 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Editorial Context & Live Dispatch Brief */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-[#D4A024]" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E5B336]">
                  {t.eyebrow}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.1]">
                {t.title}
              </h2>
              <p className="mt-4 text-base text-[#A7B4C9] leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* Live Dispatch Summary Preview */}
            <div className="rounded-2xl border border-white/12 bg-[#09182E]/85 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#E5B336] font-semibold">
                  {t.livePreviewLabel}
                </span>
                <span className="text-[11px] text-[#A7B4C9] tabular-nums">
                  {AGENCY_CONTACT.phoneDisplay}
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#FAF8F3]/85 leading-relaxed">
                {summaryText}
              </pre>
            </div>

            {/* Direct Phone Lines */}
            <div className="pt-2 border-t border-white/10 flex flex-wrap gap-6 text-sm">
              <a
                href={`tel:${AGENCY_CONTACT.phoneIntl.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-[#FAF8F3]/85 hover:text-[#E5B336] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4A024]" />
                <span className="tabular-nums font-medium">{AGENCY_CONTACT.phoneIntl}</span>
              </a>
              <a
                href={`tel:${AGENCY_CONTACT.phoneAlt.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-[#FAF8F3]/75 hover:text-[#E5B336] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4A024]" />
                <span className="tabular-nums">{AGENCY_CONTACT.phoneAlt}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Composer */}
          <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#09182E]/75 backdrop-blur-sm p-6 sm:p-8">
            {/* Animated Service Selector Tabs */}
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-1.5 p-1.5 rounded-xl bg-[#06101F]/90 border border-white/10 mb-7">
              {tabMeta.map((tab) => {
                const Icon = tab.icon;
                const active = selectedTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    className={`relative sm:flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-[#06101F]' : 'text-[#FAF8F3]/70 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="desk-active-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#D4A024]"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Context-Aware Inputs */}
            <div className="space-y-5">
              {selectedTab === 'air-ticket' && (
                <div className="flex gap-3">
                  {(['Round-Trip', 'One-Way'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTripType(mode)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        tripType === mode
                          ? 'bg-[#D4A024]/15 border-[#D4A024] text-[#E5B336]'
                          : 'border-white/15 text-[#A7B4C9] hover:border-white/30'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedTab === 'air-ticket' && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#A7B4C9]">
                      {lang === 'bn' ? 'যাত্রা শুরুর শহর' : 'Departure From'}
                    </span>
                    <input
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="Dhaka (DAC)"
                      className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] placeholder:text-white/30 focus:outline-none focus:border-[#D4A024]"
                    />
                  </label>
                )}

                <label
                  className={`block space-y-1.5 ${
                    selectedTab !== 'air-ticket' ? 'sm:col-span-2' : ''
                  }`}
                >
                  <span className="text-xs font-medium text-[#A7B4C9]">
                    {selectedTab === 'visa'
                      ? lang === 'bn'
                        ? 'যে দেশের ভিসা প্রয়োজন'
                        : 'Target Country for Visa'
                      : lang === 'bn'
                      ? 'গন্তব্য শহর বা দেশ'
                      : 'Destination City / Country'}
                  </span>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Dubai, Riyadh, London, Paris, Kuala Lumpur"
                    className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] placeholder:text-white/30 focus:outline-none focus:border-[#D4A024]"
                  />
                </label>

                {selectedTab === 'visa' && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#A7B4C9]">
                      {lang === 'bn' ? 'ভিসার ধরন' : 'Visa Category'}
                    </span>
                    <select
                      value={visaType}
                      onChange={(e) => setVisaType(e.target.value)}
                      className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] focus:outline-none focus:border-[#D4A024]"
                    >
                      <option value="Tourist / Visit">Tourist / Visit</option>
                      <option value="Work / Employment">Work / Employment</option>
                      <option value="Family Visit">Family Visit</option>
                      <option value="Business">Business</option>
                      <option value="Student">Student</option>
                      <option value="Medical">Medical</option>
                    </select>
                  </label>
                )}

                {(selectedTab === 'holiday' || selectedTab === 'hotel') && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#A7B4C9]">
                      {lang === 'bn' ? 'ভ্রমণ বা থাকার সময়কাল' : 'Duration / Nights'}
                    </span>
                    <input
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="e.g. 5 Days / 4 Nights"
                      className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] placeholder:text-white/30 focus:outline-none focus:border-[#D4A024]"
                    />
                  </label>
                )}

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#A7B4C9]">
                    {lang === 'bn' ? 'সম্ভাব্য তারিখ' : 'Preferred Travel Date'}
                  </span>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] focus:outline-none focus:border-[#D4A024] [color-scheme:dark]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#A7B4C9]">
                    {lang === 'bn' ? 'যাত্রী / অতিথি সংখ্যা' : 'Travelers / Passengers'}
                  </span>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] focus:outline-none focus:border-[#D4A024]"
                  >
                    <option value="1 Adult">1 Adult</option>
                    <option value="2 Adults">2 Adults</option>
                    <option value="Family (3-5)">Family (3–5 Travelers)</option>
                    <option value="Group (6+)">Group (6+ Travelers)</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#A7B4C9]">
                    {lang === 'bn' ? 'আপনার নাম' : 'Your Full Name'}
                  </span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'bn' ? 'নাম লিখুন' : 'Full Name'}
                    className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] placeholder:text-white/30 focus:outline-none focus:border-[#D4A024]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#A7B4C9]">
                    {lang === 'bn' ? 'মোবাইল / হোয়াটসঅ্যাপ নম্বর' : 'Mobile / WhatsApp Number'}
                  </span>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="01XXX-XXXXXX"
                    className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-3 text-sm text-[#FAF8F3] placeholder:text-white/30 focus:outline-none focus:border-[#D4A024]"
                  />
                </label>

                <label className="block space-y-1.5 sm:col-span-2">
                  <span className="text-xs font-medium text-[#A7B4C9]">
                    {lang === 'bn' ? 'অতিরিক্ত তথ্য (ঐচ্ছিক)' : 'Additional Notes (Optional)'}
                  </span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'যেমন: পছন্দের এয়ারলাইন, ব্যাগেজ বা ভিসা সংক্রান্ত প্রশ্ন'
                        : 'Preferred airline, flexible dates, passport validity, or hotel preference...'
                    }
                    className="w-full rounded-xl bg-[#06101F]/80 border border-white/15 px-4 py-2.5 text-sm text-[#FAF8F3] placeholder:text-white/30 focus:outline-none focus:border-[#D4A024] resize-none"
                  />
                </label>
              </div>

              {/* Dispatch Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D4A024] hover:bg-[#E5B336] text-[#06101F] font-semibold text-sm transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.sendWhatsapp}</span>
                </a>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-white/20 hover:border-[#E5B336] text-[#FAF8F3] hover:text-[#E5B336] text-sm font-medium transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.sendEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-full text-[#A7B4C9] hover:text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#E5B336]" />
                      <span className="text-[#E5B336]">{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{t.copyBrief}</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-[#A7B4C9]/75 pt-1">{t.directNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
