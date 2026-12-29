import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Star,
  Users,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  Palette,
  Camera,
  Video,
  ShieldCheck,
  Clock,
  Quote
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function PagePreviews() {
  const { data, mediaUrl } = useSite();
  const { t } = useLanguage();
  const testimonials = data?.testimonials || [];
  const clients = data?.clients || [];
  const agency = data?.agency || {};
  const agencyServices = agency.services && agency.services.length > 0 ? agency.services : (data?.content?.services || []);
  const agencyStats = agency.stats && agency.stats.length > 0 ? agency.stats : (data?.content?.stats || []);

  const previewCards = [
    {
      id: "services-pricing",
      title: t("previews.services_title", "Packages & Services"),
      subtitle: t("previews.services_sub", `${agencyServices.length || 4} Core Agency Pillars`),
      description: t("previews.services_desc", "Flexible integrated packages: Brand Identity, Wireframe Design, Motion Video to commercial campaign assets."),
      badge: "2026",
      icon: Palette,
      link: "/layanan",
      linkText: t("previews.services_cta", "View Packages & Pricing"),
      previewItems: agencyServices.length > 0 
        ? agencyServices.slice(0, 4).map((s) => s.title)
        : [
            "Brand Strategy & Visual Identity",
            "High-Converting Wireframes",
            "Commercial Social Media Content",
            "Motion Graphics & Kinetic Video Editing"
          ]
    },
    {
      id: "testimonials",
      title: t("previews.testi_title", "Client Testimonials"),
      subtitle: t("previews.testi_sub", "Brand Reviews"),
      description: t("previews.testi_desc", `★ 5.0 satisfaction score from ${clients.length > 0 ? clients.length : "dozens of"} business partners, lifestyle brands & enterprises.`),
      badge: "★ 5.0 Rating",
      icon: Star,
      link: "/testimoni",
      linkText: t("previews.testi_cta", "Open Client Reviews"),
      previewItems: [
        "★ 5.0 Rating",
        "100% Verified Reviews",
        "On-Time Project Delivery",
        "Trusted Brand Partners"
      ]
    },
    {
      id: "team",
      title: t("previews.team_title", "Studio Team"),
      subtitle: t("previews.team_sub", "Creative Leadership"),
      description: t("previews.team_desc", `Get to know the creative collective led by Founder ${agency.founder_name || "ALIF H"} alongside visual strategists and animators.`),
      badge: "Art Direction",
      icon: Users,
      link: "/team",
      linkText: t("previews.team_cta", "Meet Studio Team"),
      previewItems: [
        `Founder ${agency.founder_name || "ALIF H"}`,
        "Lead Brand Identity",
        "Commercial Visual Designer",
        "Motion Graphic Artist"
      ]
    },
    {
      id: "help",
      title: t("previews.help_title", "Help Center"),
      subtitle: t("previews.help_sub", "Workflow & Policies"),
      description: t("previews.help_desc", "Complete insights on 50% down-payment terms, revision guarantees, 100% commercial copyright, and master files."),
      badge: "Info & Support",
      icon: HelpCircle,
      link: "/bantuan",
      linkText: t("previews.help_cta", "Open Help Center"),
      previewItems: [
        "50/50 Payment Terms",
        "Structured Revisions",
        "100% Commercial Copyright",
        "HD Vector Master Files"
      ]
    }
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 w-full max-w-[1700px] mx-auto" data-testid="page-previews-section">
      {/* Section Header (Compact) */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-stone-100 border border-stone-200 backdrop-blur-md px-3.5 py-1 text-xs font-bold text-[#1D4A2F] mb-2.5">
          <Layers size={13} />
          <span>{t("previews.badge", "Design Ecosystem & Navigation")}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#18181B]">
          {t("previews.title", "Explore Core Pages")}
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed max-w-xl mx-auto">
          {t("previews.desc", "Fast access to integrated service catalogs, client testimonials, creative agency team, and studio guidelines.")}
        </p>

        {/* Dynamic Integrated Agency Stats Ribbon in Exploration Header */}
        {agencyStats && agencyStats.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {agencyStats.map((st, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 backdrop-blur-md text-[11px] font-bold text-[#18181B] shadow-2xs"
              >
                <span className="text-[#1D4A2F] font-extrabold">
                  {st.suffix && !String(st.value).includes(st.suffix) ? `${st.value}${st.suffix}` : st.value}
                </span>
                <span className="text-stone-400">•</span>
                <span className="text-stone-600 font-medium">{st.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2-Column Mobile / 4-Column Desktop Grid Layout */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {previewCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="group relative rounded-2xl border border-stone-200 bg-white/85 backdrop-blur-xl p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#1D4A2F]/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Top Badge & Subtitle */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1D4A2F]/10 text-[#1D4A2F] border border-[#1D4A2F]/20">
                    <Icon size={12} />
                    <span>{card.subtitle}</span>
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-wider font-bold text-[#1D4A2F] bg-stone-100 px-2 py-0.5 rounded-full border border-stone-200">
                    {card.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-base sm:text-lg font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors mb-1.5 leading-snug">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-stone-600 leading-relaxed mb-4 min-h-[48px] line-clamp-3">
                  {card.description}
                </p>

                {/* Preview Items */}
                <div className="space-y-1.5 mb-5 pt-3 border-t border-stone-200">
                  {card.previewItems.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="flex items-center gap-1.5 text-[11px] text-stone-700"
                    >
                      <CheckCircle2 size={12} className="text-[#1D4A2F] shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="pt-3 border-t border-stone-200">
                <Link
                  to={card.link}
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-[#1D4A2F] hover:bg-[#153823] py-2 px-3 text-xs font-bold text-white shadow-sm hover:scale-102 transition-all cursor-pointer text-center"
                >
                  <span>{card.linkText}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tim Studio Spotlight Banner */}
      <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#123320] backdrop-blur-2xl border border-[#1D4A2F]/30 p-4 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-[#F5B301]/20 text-[#F5B301] flex items-center justify-center shrink-0">
            <Users size={22} />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#F5B301] font-bold">
              <span>Studio &amp; Leadership</span>
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-white">
              {t("previews.banner_title", "Meet the Minds & Creative Team Behind UnForeSeen Studio")}
            </h3>
            <p className="text-[11px] sm:text-xs text-white/85">
              {t("previews.banner_desc", "Professional profiles of graphic designers, visual strategists, digital imaging artists, and brand identity creators.")}
            </p>
          </div>
        </div>

        <Link
          to="/team"
          className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#F5B301] hover:bg-[#ffc629] text-[#123320] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>{t("previews.banner_cta", "Meet Studio Team")}</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
