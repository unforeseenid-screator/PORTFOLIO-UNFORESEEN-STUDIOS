import { motion } from "framer-motion";
import { Send, ArrowUpRight, Mail, MapPin, Instagram, Globe, User, MessageCircle, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactCTA() {
  const { data, waLink } = useSite();
  const { t } = useLanguage();
  const c = data?.content || {};

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 px-4 sm:px-6 mx-auto max-w-5xl relative overflow-hidden"
      data-testid="contact-cta-section"
    >
      {/* Design Ambient Blur Orbs */}
      <div className="design-blur-orb -top-10 -left-10 w-80 h-80 bg-emerald-600/15 dark:bg-emerald-500/15 -z-10" />
      <div className="design-blur-orb -bottom-10 -right-10 w-80 h-80 bg-[#F5B301]/15 dark:bg-[#F5B301]/10 -z-10" />

      {/* Background container */}
      <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#0F2A1A] via-[#1D4A2F] to-[#275E3E] border border-white/20 dark:border-[#F5B301]/25 p-6 sm:p-9 lg:p-11 overflow-hidden shadow-2xl text-white">
        
        {/* Subtle geometric gradient light glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F5B301]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          
          {/* Left Column: Heading, Description & Direct Contacts */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Clean pill badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F5B301] shadow-xs mb-3.5 w-fit">
              <Sparkles size={12} className="text-[#F5B301]" />
              <span>{t("contact.badge", "Contact Us")}</span>
            </div>

            {/* Headline */}
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight tracking-tight">
              {t("contact.title_1", "Ready to Bring Your")} <br />
              <span className="text-[#F5B301]">{t("contact.title_highlight", "Design Project")}</span> {t("contact.title_2", "to Life?")}
            </h2>

            <p className="mt-3.5 text-xs sm:text-sm text-white/85 max-w-lg leading-relaxed">
              {t("contact.desc", "Have a new brand idea, need high-converting wireframes, or looking for stop-scroll commercial social visuals? Discuss your vision with us now.")}
            </p>

            {/* Direct contact items */}
            {/* [UKURAN_TEKS]: text-xs sm:text-[13px] | [WARNA]: text-white/90, hover:text-[#F5B301] */}
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs sm:text-[13px] text-white/90">
              <a
                href={`mailto:${c.hero_email || "unforeseenid@gmail.com"}`}
                className="flex items-center gap-2 hover:text-[#F5B301] transition-colors"
              >
                <div className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-[#F5B301]">
                  <Mail size={14} />
                </div>
                <span>{c.hero_email || "unforeseenid@gmail.com"}</span>
              </a>

              <div className="flex items-center gap-2">
                <div className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-[#F5B301]">
                  <MapPin size={14} />
                </div>
                <span>Indonesia</span>
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {/* [URL_LINK]: WhatsApp Link | [UKURAN_TEKS]: text-xs sm:text-sm | [WARNA]: bg-gradient-to-r from-[#F5B301] to-[#E5A100] text-[#123320] */}
              <a
                data-testid="whatsapp-cta-button"
                href={waLink("Halo UnForeSeen Studio, saya ingin berdiskusi mengenai proyek desain baru bersama Anda!")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F5B301] to-[#E5A100] px-6 py-3 text-xs sm:text-sm font-bold text-[#123320] shadow-xl hover:scale-105 transition-all"
              >
                <Send size={15} />
                <span>{t("contact.chat_wa", "Chat via WhatsApp")}</span>
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Social links */}
              {/* [URL_LINK]: Social Media Links | [WARNA]: hover:bg-[#F5B301] hover:text-[#123320] */}
              <div className="flex items-center gap-2">
                {c.social_instagram && (
                  <a
                    href={c.social_instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[#F5B301] hover:text-[#123320] hover:border-[#F5B301] transition-all"
                  >
                    <Instagram size={15} />
                  </a>
                )}
                {c.social_upwork && (
                  <a
                    href={c.social_upwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="UpWork"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[#F5B301] hover:text-[#123320] hover:border-[#F5B301] transition-all"
                  >
                    <User size={15} />
                  </a>
                )}
                {c.social_website && (
                  <a
                    href={c.social_website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Website"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[#F5B301] hover:text-[#123320] hover:border-[#F5B301] transition-all"
                  >
                    <Globe size={15} />
                  </a>
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Value Proposition & Service Highlights (Frosted Card) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl sm:rounded-3xl border border-white/20 bg-black/25 backdrop-blur-xl p-5 sm:p-6 space-y-4 text-left">
              <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
                <MessageCircle size={16} className="text-[#F5B301]" />
                <span>{t("contact.box_title", "Effortless Design Consultation")}</span>
              </h3>

              <div className="space-y-3 text-xs sm:text-[13px] text-white/80">
                <div className="flex items-start gap-2.5">
                  <div className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#F5B301]/20 text-[#F5B301] mt-0.5">
                    <Clock size={12} />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold">{t("contact.p1_title", "Fast & Open Response")}</strong>
                    <span className="text-white/70 text-[11px] sm:text-xs">{t("contact.p1_desc", "Direct WhatsApp discussion with no unnecessary red tape.")}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#F5B301]/20 text-[#F5B301] mt-0.5">
                    <ShieldCheck size={12} />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold">{t("contact.p2_title", "Guaranteed Quality & Originality")}</strong>
                    <span className="text-white/70 text-[11px] sm:text-xs">{t("contact.p2_desc", "Original vectors, refined typography, and precision layouts tailored for your business.")}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#F5B301]/20 text-[#F5B301] mt-0.5">
                    <Sparkles size={12} />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold">{t("contact.p3_title", "Free Initial Consultation")}</strong>
                    <span className="text-white/70 text-[11px] sm:text-xs">{t("contact.p3_desc", "Receive expert creative direction and package recommendations with zero commitment.")}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <a
                  href={waLink("Halo UnForeSeen Studio, saya ingin mulai konsultasi gratis untuk proyek desain saya.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 py-3 text-xs sm:text-sm font-bold text-white transition-colors"
                >
                  <span>{t("contact.box_cta", "Start Free Consultation")}</span>
                  <ArrowUpRight size={14} className="text-[#F5B301]" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
