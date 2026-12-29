import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Send, 
  Users, 
  Award, 
  ShieldCheck, 
  CheckCircle2,
  Camera,
  Layers,
  Check
} from "lucide-react";
import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";
import Nav from "@/components/portfolio/Nav";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_TEAM = [
  {
    id: "team-1",
    name: "ALIF H",
    role: "Founder & Creative Director",
    category: "leadership",
    photo: "/api/files/ALIF-portfolio/uploads/bc780bd4-7049-40c9-a87c-4edf8d51c4a0.png",
    bio: "Memimpin arah visual strategis UnForeSeen Studio. Menggabungkan psikologi konsumen dan estetika desain grafis berstandar global untuk membangun ekosistem visual brand yang bernilai konversi tinggi.",
    experience: "4+ Tahun Pengalaman",
    skills: ["Brand Strategy", "Visual Identity", "Design Systems", "Creative Direction"],
    isLeader: true
  },
  {
    id: "team-2",
    name: "Rian Pratama",
    role: "Lead Brand & Graphic Designer",
    category: "design",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    bio: "Spesialis perancangan master logo vektor murni, typographic hierarchy, serta pedoman brand guidelines holistik untuk korporat, UMKM naik kelas, dan gaya hidup.",
    experience: "3+ Tahun Pengalaman",
    skills: ["Logo Design", "Packaging 3D", "Brand Guidelines", "Typography"],
    isLeader: false
  },
  {
    id: "team-3",
    name: "Dimas Anggara",
    role: "Commercial Photo & Drone Pilot",
    category: "photo-video",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    bio: "Pilot drone dan fotografer komersial studio. Berpengalaman menangani commercial photography, lookbook, dan aerial cinematography 4K.",
    experience: "5+ Tahun Pengalaman",
    skills: ["photography", "Sony G-Master", "Studio Lighting", "Color Grading"],
    isLeader: false
  }
];

export default function TeamPage() {
  const { data, mediaUrl, waLink } = useSite();
  const { t } = useLanguage();

  const agency = data?.agency || {};
  const agencyName = data?.navbar?.brand_name || agency.name || "UnForeSeen Studio";

  const visualTeam = useMemo(() => {
    let list = DEFAULT_TEAM;
    if (data?.team && Array.isArray(data.team) && data.team.length > 0) {
      list = data.team;
    } else if (agency?.team && Array.isArray(agency.team) && agency.team.length > 0) {
      list = agency.team;
    }
    return list.slice(0, 3);
  }, [data, agency]);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] design-canvas-bg">
      <Seo
        title={`${t("team.badge", "Studio Agency Team & Talents")} — ${agencyName}`}
        siteName={agencyName}
        description={`Kenali tim profesional dan profil talenta kreatif di balik ${agencyName}: Creative Director, Brand Designer, Fotografer Komersial, dan Pilot Drone 4K.`}
      />
      <div className="grain" />
      <ScrollProgressBar />
      <Nav />

      {/* Ambient Glow Orbs */}
      <div className="design-blur-orb top-20 left-1/2 -translate-x-1/2 h-[500px] w-[500px] bg-emerald-500/8 -z-10" />
      <div className="design-blur-orb top-96 right-10 h-[420px] w-[420px] bg-[#F5B301]/8 -z-10" />

      <main className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8 lg:px-12 w-full max-w-[1700px] mx-auto relative z-10 text-center flex flex-col items-center">
        
        {/* Breadcrumb Navigation */}
        <div className="w-full flex items-center justify-between mb-8 max-w-[1700px]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D4A2F] hover:underline"
          >
            <ArrowLeft size={16} />
            <span>{t("common.back_home", "Back to Home")}</span>
          </Link>

          <span className="text-xs font-mono tracking-wider text-stone-500">
            {t("team.core_talents", "3 Core Studio Talents")}
          </span>
        </div>

        {/* Hero Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1D4A2F]/20 bg-[#1D4A2F]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1D4A2F] shadow-xs mb-4">
            <Users size={14} className="text-[#1D4A2F]" />
            <span>{t("team.badge", "Studio Agency Team & Talents")}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#18181B]">
            {t("team.title", "Creative Collective Behind")} <span className="gradient-green-text">{agencyName}</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed max-w-2xl mx-auto">
            {t("team.desc", "Led directly by ALIF H alongside multidisciplinary talents dedicated to brand identity, image manipulation design, packaging, and visual strategies.")}
          </p>
        </div>

        {/* 3 VISUAL PROFILES (UI GLASS CARDS) */}
        <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 sm:mb-20">
          {visualTeam.map((member, idx) => {
            const isFirst = idx === 0 || member.isLeader;
            const photoSrc = (member.photo && mediaUrl(member.photo))
              || (isFirst ? (agency.founder_image ? mediaUrl(agency.founder_image) : "/api/files/ALIF-portfolio/uploads/bc780bd4-7049-40c9-a87c-4edf8d51c4a0.png") : null);

            return (
              <motion.div
                key={member.id || idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="group relative bg-white/50 backdrop-blur-2xl border border-white/80 hover:border-[#1D4A2F]/40 rounded-3xl p-6 sm:p-7 shadow-md transition-all duration-300 flex flex-col items-center justify-between text-center overflow-hidden"
              >
                {/* Top hairline accent */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#1D4A2F] via-[#F5B301] to-[#2BB36A]" />

                <div className="w-full flex flex-col items-center">
                  
                  {/* Category Pill */}
                  <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#1D4A2F]/10 border border-[#1D4A2F]/20 px-3 py-1 text-[11px] font-bold text-[#1D4A2F]">
                    {member.isLeader ? <Award size={12} /> : idx === 1 ? <Layers size={12} /> : <Camera size={12} />}
                    <span>{member.isLeader ? "Leadership" : member.category === "design" ? "Brand Designer" : "Photo & Drone"}</span>
                  </div>

                  {/* Profile Picture with Ring */}
                  <div className="relative mb-5">
                    <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full p-1 bg-gradient-to-br from-[#1D4A2F] via-[#F5B301] to-[#1D4A2F] shadow-md group-hover:scale-105 transition-transform duration-300">
                      <div className="h-full w-full rounded-full overflow-hidden bg-stone-100">
                        {photoSrc ? (
                          <img
                            src={photoSrc}
                            alt={member.name}
                            className="h-full w-full object-cover object-center"
                            loading="lazy"
                          />
                        ) : (
                          <div className="h-full w-full grid place-items-center bg-[#1D4A2F] text-[#F5B301] font-black text-2xl">
                            {(member.name || "A")[0]}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Verified Gold Checkmark Badge */}
                    <div className="absolute bottom-0 right-1 h-7 w-7 rounded-full bg-[#F5B301] text-[#122418] flex items-center justify-center shadow-md border-2 border-white">
                      <Check size={14} strokeWidth={3} />
                    </div>
                  </div>

                  {/* Name & Role */}
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#18181B] tracking-tight">
                    {member.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-bold text-[#1D4A2F] mt-0.5">
                    {member.role}
                  </p>

                  <span className="text-[11px] font-mono text-stone-500 mt-0.5 block">
                    {member.experience || "Studio Core Talent"}
                  </span>

                  {/* Bio Description */}
                  <p className="text-xs text-stone-600 mt-3.5 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Specialties / Skills Tags */}
                {member.skills && Array.isArray(member.skills) && member.skills.length > 0 && (
                  <div className="w-full pt-4 mt-4 border-t border-stone-200/80 flex flex-col items-center">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 mb-2 block">
                      Spesialisasi:
                    </span>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {member.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white/80 text-stone-700 border border-stone-200 shadow-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Culture & Work Ethic Section */}
        <div className="w-full max-w-4xl mx-auto rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl text-[#18181B] p-8 sm:p-10 shadow-md relative overflow-hidden mb-12 sm:mb-16 text-center flex flex-col items-center">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#1D4A2F] font-bold block mb-2">
              {t("team.culture_badge", "Team Principles & Work Culture")}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
              {t("team.culture_title", "Uncompromising Professional Standards")}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
              {t("team.culture_desc", "We believe exceptional visual design stems from focused collaboration, technical mastery, and disciplined timelines.")}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/70 border border-stone-200/80 shadow-xs">
                <CheckCircle2 size={18} className="text-[#1D4A2F] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#18181B]">{t("team.culture_1_title", "Precision & Original Vectors")}</h4>
                  <p className="text-xs text-stone-600 mt-0.5">{t("team.culture_1_desc", "Every visual layout is crafted bespoke without generic mass templates.")}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/70 border border-stone-200/80 shadow-xs">
                <CheckCircle2 size={18} className="text-[#1D4A2F] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#18181B]">{t("team.culture_2_title", "Digital Imaging Artist")}</h4>
                  <p className="text-xs text-stone-600 mt-0.5">{t("team.culture_2_desc", "High-fidelity composite manipulation and retouching adhering to global standards.")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="w-full max-w-4xl mx-auto text-center rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#275E3E] text-white shadow-xl relative overflow-hidden flex flex-col items-center">
          <div className="relative z-10 max-w-2xl mx-auto">
            <ShieldCheck size={36} className="mx-auto text-[#F5B301] mb-3" />
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {t("team.cta_title", "Ready to Collaborate with Our Team?")}
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-white/85 max-w-lg mx-auto leading-relaxed">
              {t("team.cta_desc", "Get in touch directly to discuss your project brief, image manipulation needs, or brand design requirements.")}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={waLink("Halo ALIF H, saya tertarik untuk bekerja sama dengan tim UnForeSeen Studio untuk proyek kreatif baru!")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] px-6 py-3 text-xs sm:text-sm font-bold text-[#122418] shadow-md hover:scale-105 transition-transform"
              >
                <Send size={15} />
                <span>{t("contact.chat_wa", "Chat via WhatsApp")}</span>
              </a>

              <Link
                to="/layanan"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 transition-colors"
              >
                <span>{t("previews.services_cta", "View Packages & Pricing")} →</span>
              </Link>
            </div>
          </div>
        </div>

      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
