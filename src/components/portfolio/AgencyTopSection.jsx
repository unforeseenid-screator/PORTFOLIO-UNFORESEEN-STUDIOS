import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Send, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Palette, 
  Layout, 
  Video, 
  Flame, 
  Users, 
  Camera, 
  Lock, 
  Eye, 
  ArrowRight,
  Globe,
  PenTool,
  Layers,
  Star
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function AgencyTopSection() {
  const { data, mediaUrl, waLink, scrollTo } = useSite();
  const { t } = useLanguage();

  const agencyData = data?.agency || {};
  const contentData = data?.content || {};

  const agencyStats = agencyData.stats && agencyData.stats.length > 0 
    ? agencyData.stats 
    : contentData.stats && contentData.stats.length > 0 
      ? contentData.stats 
      : [
          { value: "35+", label: "Kampanye Desain Sukses" },
          { value: "100%", label: "Tingkat Kepuasan Klien" },
          { value: "1.5M+", label: "Jangkauan Audiens Sosmed" },
          { value: "4.9/5", label: "Rating Kemitraan Klien" },
        ];

  const agencyServices = agencyData.services && agencyData.services.length > 0
    ? agencyData.services
    : contentData.services && contentData.services.length > 0
      ? contentData.services
      : [
          {
            id: "agency-srv-1",
            title: "Brand Strategy & Visual Identity",
            desc: "Perancangan identitas merek menyeluruh: riset filosofis, logo master berbasis vektor murni, panduan sistem visual, tipografi, dan palet warna berkarakter.",
            icon: "Palette",
            tag: "Branding & Identity"
          },
          {
            id: "agency-srv-2",
            title: "High-Converting Wireframes",
            desc: "Arsitektur antarmuka digital berbasis psikologi, wireframe presisi, sistem desain modular, dan prototipe interaktif.",
            icon: "Layout",
            tag: "Wireframe Digital"
          },
          {
            id: "agency-srv-3",
            title: "Commercial Social Media Content",
            desc: "Produksi visual promosi komersial berkategori tinggi: carousel Instagram, layout campaign peluncuran produk, dan infografis yang menaikkan konversi.",
            icon: "Flame",
            tag: "Social Media"
          },
          {
            id: "agency-srv-4",
            title: "Motion Graphics & Kinetic Video Editing",
            desc: "Animasi tipografi kinetik, bumper logo dinamis, motion ads untuk promosi kampanye, serta video reel sinematik yang memikat mata.",
            icon: "Video",
            tag: "Motion & 3D"
          }
        ];

  const agency = {
    name: agencyData.name || "UnForeSeen Studio",
    badge: agencyData.badge || "Creative Design Agency",
    tagline: agencyData.tagline || "Not the same, if you compare",
    sub_tagline: agencyData.sub_tagline || "A thousand solutions in a single communication.",
    hero_cta: agencyData.hero_cta || "Mulai Kolaborasi Agensi",
    founder_name: agencyData.founder_name || "ALIF H",
    founder_title: agencyData.founder_title || "Founder & Creative Director",
    founder_bio: agencyData.founder_bio || "Desainer grafis, visual strategist, dan kreator di balik UnForeSeen Studio. Berpengalaman menangani brand identity, wireframe Design, konten kinetik, dan kemasan produk untuk puluhan brand lokal maupun internasional.",
    stats: agencyStats,
    services: agencyServices
  };

  const getServiceIcon = (iconName, size = 20) => {
    switch (iconName) {
      case "Flame": return <Flame size={size} className="text-[#F5B301]" />;
      case "Layout": return <Layout size={size} className="text-[#F5B301]" />;
      case "Video": return <Video size={size} className="text-[#F5B301]" />;
      case "Camera": return <Camera size={size} className="text-[#F5B301]" />;
      case "Globe": return <Globe size={size} className="text-[#F5B301]" />;
      case "Sparkles": return <Sparkles size={size} className="text-[#F5B301]" />;
      case "PenTool": return <PenTool size={size} className="text-[#F5B301]" />;
      case "ShieldCheck": return <ShieldCheck size={size} className="text-[#F5B301]" />;
      case "Users": return <Users size={size} className="text-[#F5B301]" />;
      case "Layers": return <Layers size={size} className="text-[#F5B301]" />;
      case "Star": return <Star size={size} className="text-[#F5B301]" />;
      default: return <Palette size={size} className="text-[#F5B301]" />;
    }
  };

  const agencyWaLink = () => {
    return waLink(`Halo (${agency.name}), saya ingin berkonsultasi mengenai kerja sama proyek desain dan agensi!`);
  };

  return (
    <div id="home" className="relative pt-20 sm:pt-24">
      
      {/* Design Ambient Blur Orbs */}
      <div className="design-blur-orb top-16 left-1/4 h-[450px] w-[450px] bg-emerald-600/12 dark:bg-emerald-500/15 -z-10" />
      <div className="design-blur-orb top-32 right-1/4 h-[400px] w-[400px] bg-[#F5B301]/12 dark:bg-[#F5B301]/10 -z-10" />

      {/* ========================================================================= */}
      {/* BANNER PROMO DENGAN RADIUS & HAMPIR FULL SWIPE OTOMATIS                   */}
      {/* ========================================================================= */}
      {/* <PromoBannerSlider /> */}

      {/* ========================================================================= */}
      {/* 1. HERO AGENCY UTAMA                                                      */}
      {/* ========================================================================= */}
      <section className="relative px-4 sm:px-8 lg:px-12 pt-4 pb-16 sm:pt-8 sm:pb-20 w-full max-w-[1700px] mx-auto text-center overflow-hidden">
        
        {/* Top pill badge with green gradient accent */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white/85 dark:bg-[#14221A]/85 backdrop-blur-xl px-4 py-1.5 text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] shadow-sm mb-6"
        >
          <ShieldCheck size={14} className="text-[#F5B301]" />
          <span>{t("hero.badge", agency.badge || "Creative Design Agency")}</span>
        </motion.div>

        {/* Agency Name with Gradient Green Text in Light Mode */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase gradient-green-text"
        >
          {agency.name || "UNFORESEEN STUDIO"}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-xl sm:text-2xl font-bold text-[#1D4A2F] dark:text-[#F5B301] max-w-3xl mx-auto"
        >
          {t("hero.tagline", agency.tagline || "Not the same, if you compare")}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#4A5550] dark:text-[#B0C2B7] leading-relaxed"
        >
          {t("hero.sub_tagline", agency.sub_tagline || "A thousand solutions in a single communication.")}
        </motion.p>

        {/* Quick Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
        >
          <Link
            to="/layanan"
            data-testid="agency-services-cta"
            className="flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] px-7 py-3.5 text-sm font-bold text-[#123320] shadow-lg shadow-[#F5B301]/25 transition-all hover:scale-105"
          >
            <Camera size={16} />
            <span>{t("hero.cta_pricing", "View Packages & Pricing")}</span>
          </Link>

          <a
            href={agencyWaLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="agency-wa-primary-cta"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#275E3E] hover:from-[#173E27] hover:to-[#22573A] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1D4A2F]/25 transition-all hover:scale-105 border border-emerald-400/25"
          >
            <Send size={16} />
            <span>{t("hero.cta_project", "Start Project with Agency")}</span>
          </a>
          
          <button
            type="button"
            onClick={() => scrollTo("#portfolio")}
            className="flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 backdrop-blur-xl px-6 py-3.5 text-sm font-bold text-[#18181B] shadow-sm transition-all hover:border-[#1D4A2F]/40 hover:bg-stone-100 hover:scale-102 cursor-pointer"
          >
            <Sparkles size={15} className="text-[#1D4A2F]" />
            <span>{t("hero.cta_portfolio", "View Portfolio Showcase")}</span>
          </button>
        </motion.div>

        {/* Agency Metric Highlights (Columns with glassmorphism) */}
        <div className="mt-14 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-5 max-w-4xl mx-auto">
          {(agency.stats || []).map((stat, idx) => {
            const statKey = `hero.stat_${idx + 1}`;
            return (
              <div
                key={idx}
                className="column-card-design rounded-2xl p-5 text-center relative overflow-hidden transition-all hover:-translate-y-1"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#2B6846]" />
                <div className="font-display text-3xl sm:text-4xl font-extrabold gradient-green-text">
                  {stat.suffix && !String(stat.value).includes(stat.suffix)
                    ? `${stat.value}${stat.suffix}`
                    : stat.value}
                </div>
                <div className="mt-1 text-xs text-[#5F7067] dark:text-[#A8BCB0] font-semibold">
                  {t(statKey, stat.label)}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. KEPEMILIKAN & SOSOK HEBAT DI BALIK AGENCY (FOTO RAHASIA & TIM AGENCY)    */}
      {/* ========================================================================= */}
      <section id="founder-story" className="relative py-8 sm:py-10 px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto">
        <div className="column-card-design rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8 shadow-lg relative overflow-hidden border border-[#1D4A2F]/15 dark:border-[#F5B301]/25">
          
          {/* Subtle top hairline gradient */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#123320] via-[#F5B301]/60 to-[#2B6846]" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Foto Rahasia & Mysterious Profile Card */}
            <div className="md:col-span-5 flex justify-center">
              <Link 
                to="/team" 
                title="Buka Tab Tim Agency untuk melihat sosok & seluruh tim"
                className="group relative block w-full max-w-[260px] sm:max-w-[280px] cursor-pointer"
              >
                {/* Glowing Aura Ring */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#F5B301]/30 via-[#2BB36A]/20 to-[#F5B301]/30 blur-md opacity-75 group-hover:opacity-100 transition-opacity" />

                <div className="relative overflow-hidden rounded-2xl border-2 border-[#F5B301]/80 shadow-xl bg-[#091B11]">
                  {/* Founder photo with mysterious dark duo-tone overlay & secret watermark */}
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-[#07150E]">
                    <img
                      src={mediaUrl(data?.content?.founder_image || agency.founder_image || "/api/files/ALIF-portfolio/uploads/bc780bd4-7049-40c9-a87c-4edf8d51c4a0.png")}
                      alt="Sosok Rahasia di Balik Agency"
                      className="w-full h-full object-cover object-top filter contrast-110 group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* Mystery vignette overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07150E] via-[#07150E]/40 to-transparent" />
                    
                    {/* Top Confidential Stamp */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#07150E]/80 backdrop-blur-md border border-[#F5B301]/40 text-[9px] font-mono uppercase tracking-wider text-[#F5B301] font-bold">
                        <Lock size={9} className="text-[#F5B301]" />
                        <span>You Know?</span>
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#2BB36A] animate-pulse" />
                    </div>

                    {/* Reveal hover prompt */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5B301] text-[#122418] text-[11px] font-bold shadow-lg">
                        <Eye size={12} />
                        <span>{t("previews.team_cta", "Meet Studio Team")}</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Bottom Badge */}
                  <div className="bg-[#0D2216] border-t border-[#173824] px-3.5 py-2.5 flex items-center justify-between text-white">
                    <div className="overflow-hidden">
                      <p className="text-[10px] font-mono-alt uppercase tracking-widest text-[#F5B301] font-bold">
                        {t("founder.stamp", "Key Studio Figure")}
                      </p>
                      <p className="font-display text-xs font-bold truncate text-white">
                        {agency.founder_name || "ALIF H"} &amp; Creative Team
                      </p>
                    </div>
                    <div className="grid h-7 w-7 place-items-center rounded-lg bg-[#F5B301]/15 text-[#F5B301] group-hover:bg-[#F5B301] group-hover:text-[#122418] transition-colors shrink-0">
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Description Column (Refined & Compact) */}
            <div className="md:col-span-7 space-y-3.5 text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B301]/15 dark:bg-[#F5B301]/15 px-3 py-0.5 text-[11px] font-bold text-[#1D4A2F] dark:text-[#F5B301] border border-[#F5B301]/25">
                <Sparkles size={11} className="text-[#F5B301]" />
                <span>{t("founder.badge", "Behind the Studio Scenes")}</span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1A221E] dark:text-[#F4F6F4] leading-tight tracking-tight">
                {t("founder.title_prefix", "Behind Every Great Agency, There is a ")}<span className="gradient-green-text">{t("founder.title_highlight", "Brilliant Team")}</span>
              </h2>

              <p className="text-xs sm:text-sm text-[#4A5550] dark:text-[#B0C2B7] leading-relaxed">
                {t("founder.desc_1", "Behind every character-driven visual piece, premium brand identity, and captivating motion video stands a team of dedicated creators crafting visual strategies behind the scenes.")}
              </p>

              <p className="text-[11px] sm:text-xs text-[#7C8C85] dark:text-[#7C9487] leading-relaxed">
                {t("founder.desc_2", agency.founder_bio || "Led directly by the creative director with the support of UnForeSeen Studio talents, combining audience psychology with world-class execution standards for local and global brands.")}
              </p>

              {/* Action Link to Team Tab */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/team"
                  data-testid="founder-story-team-cta"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] text-[#122418] px-5 py-2.5 text-xs font-bold shadow-md shadow-[#F5B301]/20 hover:scale-105 transition-all"
                >
                  <Users size={14} />
                  <span>{t("founder.cta_team", "Meet the Entire Agency Team →")}</span>
                </Link>
                
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5F7067] dark:text-[#A8BCB0]">
                  <CheckCircle2 size={13} className="text-[#2BB36A]" />
                  <span>{t("founder.verified", "Team Profile & UnForeSeen Studio")}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* removed */}
    </div>
  );
}
