import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Copy,
  Check,
  MessageCircle,
} from 'lucide-react';
import { AGENCY_CONTACT, Lang, TRANSLATIONS } from '../data/content';

interface ProcessAndLocationProps {
  lang: Lang;
}

export function ProcessAndLocation({ lang }: ProcessAndLocationProps) {
  const [copiedAddr, setCopiedAddr] = useState(false);
  const t = TRANSLATIONS[lang].visit;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(AGENCY_CONTACT.address);
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 2200);
    } catch {
      // Clipboard unsupported
    }
  };

  return (
    <section
      id="visit"
      className="bg-[#FAF8F3] text-[#06101F] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Invitation & Physical Office Landmark Guide */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#B28213]" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B28213]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.025em] leading-[1.12]">
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed max-w-xl">
              {t.subtitle}
            </p>

            {/* Clean Typographic Address Block */}
            <div className="pt-4 border-t border-[#06101F]/15 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B677A]">
                {t.officeLabel}
              </p>
              <p className="text-xl sm:text-2xl font-semibold leading-snug text-[#06101F]">
                {AGENCY_CONTACT.address}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={AGENCY_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#06101F] hover:bg-[#112645] text-[#FAF8F3] text-sm font-semibold transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#E5B336]" />
                  <span>{t.openMaps}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#06101F]/20 hover:border-[#06101F] text-sm font-medium text-[#06101F] transition-colors cursor-pointer"
                >
                  {copiedAddr ? (
                    <>
                      <Check className="w-4 h-4 text-[#B28213]" />
                      <span className="text-[#B28213]">{t.copiedAddress}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{t.copyAddress}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Hairline Contact Directory */}
          <div className="lg:col-span-6 border-t border-[#06101F]/15">
            {/* Primary Hotline & WhatsApp */}
            <div className="py-6 border-b border-[#06101F]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.15em] text-[#5B677A] font-semibold">
                  {t.hotlineLabel}
                </span>
                <p className="text-2xl font-bold tabular-nums text-[#06101F] mt-1">
                  {AGENCY_CONTACT.phoneIntl}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={`tel:${AGENCY_CONTACT.phoneIntl.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#06101F]/20 hover:border-[#06101F] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{AGENCY_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${AGENCY_CONTACT.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#D4A024] hover:bg-[#E5B336] text-[#06101F] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Secondary Booking Line */}
            <div className="py-6 border-b border-[#06101F]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.15em] text-[#5B677A] font-semibold">
                  {t.altLineLabel}
                </span>
                <p className="text-xl font-bold tabular-nums text-[#06101F] mt-1">
                  {AGENCY_CONTACT.phoneAlt}
                </p>
              </div>
              <a
                href={`tel:${AGENCY_CONTACT.phoneAlt.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#06101F]/20 hover:border-[#06101F] text-xs sm:text-sm font-semibold transition-colors self-start sm:self-auto"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'কল করুন' : 'Call Desk'}</span>
              </a>
            </div>

            {/* Verified Emails */}
            <div className="py-6 border-b border-[#06101F]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.15em] text-[#5B677A] font-semibold">
                  {t.emailLabel}
                </span>
                <p className="text-base sm:text-lg font-semibold text-[#06101F] mt-1 break-all">
                  {AGENCY_CONTACT.emailPrimary}
                </p>
                <p className="text-xs text-[#5B677A] mt-0.5">
                  {AGENCY_CONTACT.emailSecondary}
                </p>
              </div>
              <a
                href={`mailto:${AGENCY_CONTACT.emailPrimary}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#06101F]/20 hover:border-[#06101F] text-xs sm:text-sm font-semibold transition-colors self-start sm:self-auto"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'ইমেইল করুন' : 'Email Us'}</span>
              </a>
            </div>

            {/* Official Facebook Page */}
            <div className="py-6 border-b border-[#06101F]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.15em] text-[#5B677A] font-semibold">
                  {t.socialLabel}
                </span>
                <p className="text-base font-semibold text-[#06101F] mt-1">
                  {AGENCY_CONTACT.name}
                </p>
              </div>
              <a
                href={AGENCY_CONTACT.facebookShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#06101F]/20 hover:border-[#06101F] text-xs sm:text-sm font-semibold transition-colors self-start sm:self-auto"
              >
                <span>{t.followFb}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
