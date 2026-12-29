import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight, 
  Lock, 
  Sparkles, 
  Star, 
  Users, 
  QrCode, 
  Layers,
  Clock,
  Calculator,
  Home,
  HelpCircle,
  Globe,
  Check
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

/* ========================================================================= */
/* 🎨 [WARNA & IKON LOGO]                                                    */
/* Warna monogram default: #F5B301 (Gold)                                    */
/* ========================================================================= */
function StudioLogo({ className = "w-10 h-10 sm:w-12 sm:h-12" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M32 28V54C32 63.9411 40.0589 72 50 72C59.9411 72 68 63.9411 68 54V28" 
        stroke="#F5B301" 
        strokeWidth="10" 
        strokeLinecap="round"
      />
      <circle cx="50" cy="46" r="6" fill="#F5B301" />
    </svg>
  );
}

export default function Nav() {
  const { data, theme, setTheme, scrollTo, waLink, mediaUrl } = useSite();
  const { language, setLanguage, t, currentLangObj, LANGUAGES } = useLanguage();
  const [openMobile, setOpenMobile] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'layanan' | 'komunitas' | null
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileLayananOpen, setMobileLayananOpen] = useState(false);
  const [mobileKomunitasOpen, setMobileKomunitasOpen] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  /* ========================================================================= */
  /* 📌 [STICKY NAVBAR SCROLL ELEVATION]                                       */
  /* Navbar selalu menempel (sticky) di atas layar dengan efek elevasi blur    */
  /* ========================================================================= */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ========================================================================= */
  /* 🖼️ [UBAH FILE MEDIA & DATA LOGO]                                          */
  /* Gambar logo brand default atau dari database/admin                        */
  /* ========================================================================= */
  const nav = data?.navbar || {};
  const brandName = nav.brand_name || data?.agency?.name || "UnForeSeen Studio";
  const brandDot = nav.brand_dot ?? ".";
  const brandSub = nav.brand_sub || data?.agency?.badge || "Creative Design Agency";
  const logoImage = 
    data?.content?.navbar_logo || 
    nav.logo_image || 
    data?.agency?.logo_image || 
    data?.content?.logo_image || 
    "/api/files/ALIF-portfolio/uploads/8e641240-e6c7-48a0-95af-bb75add2d51d.png";
  const logoType = nav.logo_type || "image";

  // Reset image error if logoImage changes
  useEffect(() => {
    setLogoImgError(false);
  }, [logoImage]);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on route change
  useEffect(() => {
    setActiveDropdown(null);
    setLangDropdownOpen(false);
    setOpenMobile(false);
  }, [location.pathname]);

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const handleBerandaClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const isLayananActive = 
    location.pathname === "/layanan" || 
    location.pathname === "/motion-ads" || 
    location.pathname === "/pembayaran" || 
    location.pathname === "/bantuan/pembayaran" ||
    location.pathname === "/portal-progres" ||
    location.pathname === "/lacak-progres" ||
    location.pathname === "/testimoni";

  const isKomunitasActive = 
    location.pathname === "/komunitas" || 
    location.pathname === "/community" || 
    location.pathname === "/team" || 
    location.pathname === "/tim";

  const contactWa = waLink("Halo UnForeSeen Studio, saya ingin berkonsultasi mengenai kerja sama proyek desain!");

  return (
    /* ========================================================================= */
    /* 📌 [STICKY NAVBAR HEADER]                                                 */
    /* Navbar selalu menempel (sticky) di header atas layar saat user scroll      */
    /* [WARNA]: bg-[#07150E]/95 backdrop-blur-2xl border-b border-[#142E1F]       */
    /* ========================================================================= */
    <header 
      ref={navRef}
      className={`fixed top-0 left-0 right-0 inset-x-0 z-[100] w-full select-none transition-all duration-300 ${
        isScrolled 
          ? "bg-white/85 backdrop-blur-2xl border-b border-stone-200 shadow-sm py-0 text-[#18181B]" 
          : "bg-white/70 backdrop-blur-xl border-b border-stone-100 py-1 sm:py-1.5 text-[#18181B]"
      }`}
    >
      <div 
        className={`w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between transition-all duration-300 ${
          isScrolled 
            ? "h-[60px] sm:h-[66px] lg:h-[72px]" 
            : "h-[68px] sm:h-[76px] lg:h-[82px]"
        }`}
      >
        
        {/* ========================================================================= */}
        {/* LEFT SECTION: BRAND LOGO + NAVIGATION MENU (Grouped Together Like Stripe) */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-6 xl:gap-8 min-w-0">
          {/* [URL_LINK]: Tautan Logo ke Beranda (to="/") - Standar Ukuran Diperbesar */}
          <Link
            to="/"
            onClick={handleBerandaClick}
            className="flex items-center group shrink-0 py-1"
            data-testid="nav-logo"
            aria-label={brandName}
          >
            {/* [FILE_MEDIA]: Berkas Foto Logo Navbar (logoImage / /api/files/...) */}
            {logoImage && !logoImgError && logoType !== "emblem" && mediaUrl(logoImage) ? (
              <img
                src={mediaUrl(logoImage)}
                alt={brandName}
                onError={() => setLogoImgError(true)}
                /* [UKURAN_TEKS / LOGO]: Standar ukuran logo diperbesar agar lebih jelas, tajam & proporsional */
                className="h-10 sm:h-12 lg:h-14 xl:h-15 w-auto max-w-[170px] sm:max-w-[210px] lg:max-w-[260px] object-contain transition-transform duration-200 group-hover:scale-105 drop-shadow-sm"
              />
            ) : (
              <StudioLogo className="w-10 h-10 sm:w-12 sm:h-12 lg:w-13 lg:h-13 transition-transform duration-200 group-hover:scale-105 shrink-0 drop-shadow-sm" />
            )}
          </Link>

          {/* Desktop Navigation Menu (Sitting right next to logo, One Page Love reference style pill indicators) */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2 text-[13.5px] xl:text-[14px] font-medium text-[#18181B]">
          
          {/* 1. Beranda / Home */}
          <button
            type="button"
            data-testid="nav-beranda"
            onClick={handleBerandaClick}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              location.pathname === "/" 
                ? "bg-stone-100 text-[#1D4A2F] font-bold border border-stone-200/80 shadow-2xs" 
                : "text-stone-700 hover:text-[#1D4A2F] hover:bg-stone-50"
            }`}
          >
            <Home size={14} className="text-[#1D4A2F]" />
            <span>{t("nav.home", "Home")}</span>
          </button>

          {/* 2. Paket & Layanan / Services with Sub-Navbar Dropdown */}
          <div className="relative">
            <button
              type="button"
              data-testid="nav-layanan-dropdown-btn"
              onClick={() => toggleDropdown("layanan")}
              className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                isLayananActive 
                  ? "bg-stone-100 text-[#1D4A2F] font-bold border border-stone-200/80 shadow-2xs" 
                  : "text-stone-700 hover:text-[#1D4A2F] hover:bg-stone-50"
              }`}
            >
              <span>{t("nav.services", "Packages & Services")}</span>
              <ChevronDown 
                size={13} 
                className={`transition-transform duration-200 ${
                  activeDropdown === "layanan" ? "rotate-180 text-[#1D4A2F]" : ""
                }`} 
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "layanan" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 mt-2 w-84 rounded-2xl bg-white/95 backdrop-blur-3xl border border-stone-200 shadow-[0_16px_40px_rgba(0,0,0,0.12)] p-2 z-50 text-[#18181B]"
                >
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    {t("nav.services_catalog", "Services Catalog & Reviews")}
                  </div>

                  {/* 1. Paket Layanan & Harga */}
                  <Link
                    to="/layanan"
                    onClick={() => setActiveDropdown(null)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-xs rounded-xl hover:bg-stone-100 transition-colors text-left group ${
                      location.pathname === "/layanan" || location.pathname === "/motion-ads" ? "bg-stone-100" : ""
                    }`}
                  >
                    <div className="h-8 w-8 rounded-lg bg-[#1D4A2F]/10 text-[#1D4A2F] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Layers size={17} />
                    </div>
                    <div>
                      <div className="font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors">
                        {t("nav.services_pricing", "Service Packages & Pricing")}
                      </div>
                      <div className="text-[10px] text-stone-500 mt-0.5 leading-tight">
                        {t("nav.services_desc", "Brand identity & image manipulation catalog")}
                      </div>
                    </div>
                  </Link>

                  {/* 2. Pembayaran & Support QRIS */}
                  <Link
                    to="/pembayaran"
                    onClick={() => setActiveDropdown(null)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-xs rounded-xl hover:bg-stone-100 transition-colors text-left group ${
                      location.pathname === "/pembayaran" || location.pathname === "/bantuan/pembayaran" ? "bg-stone-100" : ""
                    }`}
                  >
                    <div className="h-8 w-8 rounded-lg bg-[#2BB36A]/15 text-[#2BB36A] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <QrCode size={17} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors">
                          {t("nav.payment", "Payment & Support")}
                        </span>
                        <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-[#2BB36A]/20 text-[#15803D]">
                          QRIS
                        </span>
                      </div>
                      <div className="text-[10px] text-stone-500 mt-0.5 leading-tight">
                        {t("nav.payment_desc", "Scan official QRIS for invoice settlement or creator appreciation")}
                      </div>
                    </div>
                  </Link>

                  {/* 3. Portal Progres Klien */}
                  <Link
                    to="/portal-progres"
                    data-testid="nav-portal-progres-sublink"
                    onClick={() => setActiveDropdown(null)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-xs rounded-xl hover:bg-stone-100 transition-colors text-left group ${
                      location.pathname === "/portal-progres" ? "bg-stone-100" : ""
                    }`}
                  >
                    <div className="h-8 w-8 rounded-lg bg-[#1D4A2F]/10 text-[#1D4A2F] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Clock size={16} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors">
                          {t("nav.portal", "Track Project Progress")}
                        </span>
                        <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-[#2BB36A]/20 text-[#15803D]">
                          Portal
                        </span>
                      </div>
                      <div className="text-[10px] text-stone-500 mt-0.5 leading-tight">
                        {t("nav.portal_desc", "Check milestones, submit revisions & download drafts via Access Code")}
                      </div>
                    </div>
                  </Link>

                  {/* 4. Testimoni Klien */}
                  <Link
                    to="/testimoni"
                    data-testid="nav-testimoni-sublink"
                    onClick={() => setActiveDropdown(null)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-xs rounded-xl hover:bg-stone-100 transition-colors text-left group ${
                      location.pathname === "/testimoni" ? "bg-stone-100" : ""
                    }`}
                  >
                    <div className="h-8 w-8 rounded-lg bg-[#F5B301]/15 text-[#D49B00] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Star size={16} className="fill-[#D49B00] text-[#D49B00]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors">
                          {t("nav.testimonials", "Client Testimonials")}
                        </span>
                        <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-[#F5B301]/20 text-[#B48000]">
                          5.0 ★
                        </span>
                      </div>
                      <div className="text-[10px] text-stone-500 mt-0.5 leading-tight">
                        {t("nav.testimonials_desc", "Verified reviews, 5.0 star ratings & agency feedback")}
                      </div>
                    </div>
                  </Link>

                  {/* 5. Kalkulator Estimasi Proyek */}
                  <Link
                    to="/kalkulator"
                    data-testid="nav-kalkulator-sublink"
                    onClick={() => setActiveDropdown(null)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-xs rounded-xl hover:bg-stone-100 transition-colors text-left group ${
                      location.pathname === "/kalkulator" ? "bg-stone-100" : ""
                    }`}
                  >
                    <div className="h-8 w-8 rounded-lg bg-[#1D4A2F]/10 text-[#1D4A2F] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Calculator size={16} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors">
                          {t("nav.calculator", "Project Cost Estimator")}
                        </span>
                        <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-[#F5B301]/20 text-[#B48000]">
                          New
                        </span>
                      </div>
                      <div className="text-[10px] text-stone-500 mt-0.5 leading-tight">
                        {t("nav.calculator_desc", "Calculate estimated budgets & generate instant briefs online")}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Tim Studio / Agency (Clean Direct Link) */}
          <Link
            to="/team"
            data-testid="nav-team-link"
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              location.pathname === "/team" || location.pathname === "/tim" 
                ? "bg-stone-100 text-[#1D4A2F] font-bold border border-stone-200/80 shadow-2xs" 
                : "text-stone-700 hover:text-[#1D4A2F] hover:bg-stone-50"
            }`}
          >
            <Users size={15} className="text-[#1D4A2F]" />
            <span>{t("nav.team", "Agency Team")}</span>
          </Link>

          {/* 4. Bantuan / Help (Clean Direct Link) */}
          <Link
            to="/bantuan"
            data-testid="nav-bantuan"
            className={`px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              location.pathname === "/bantuan" 
                ? "bg-stone-100 text-[#1D4A2F] font-bold border border-stone-200/80 shadow-2xs" 
                : "text-stone-700 hover:text-[#1D4A2F] hover:bg-stone-50"
            }`}
          >
            {t("nav.help", "Help Center")}
          </Link>
        </nav>
      </div>

      {/* RIGHT SECTION: ACTIONS & CTA */}
      <div className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 shrink-0">
        
        {/* ACTION: LANGUAGE SWITCHER DROPDOWN */}
        <div className="relative">
          <button
            type="button"
            data-testid="nav-language-switcher-btn"
            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-stone-100 hover:bg-stone-200 border border-stone-200 text-[#18181B] transition-all shadow-xs cursor-pointer select-none"
            aria-label="Switch Language"
          >
            <Globe size={13} className="text-[#1D4A2F]" />
            <span className="tracking-wide font-extrabold">{currentLangObj.short || "EN"}</span>
            <ChevronDown 
              size={12} 
              className={`text-stone-500 transition-transform duration-200 ${
                langDropdownOpen ? "rotate-180 text-[#1D4A2F]" : ""
              }`} 
            />
          </button>

          <AnimatePresence>
            {langDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-48 rounded-2xl bg-white/95 backdrop-blur-2xl border border-stone-200 shadow-xl p-1.5 z-50 text-[#18181B]"
              >
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  {t("nav.switch_lang", "Language")}
                </div>
                {LANGUAGES.map((lang) => {
                  const isSelected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#1D4A2F]/10 text-[#1D4A2F] font-bold"
                          : "hover:bg-stone-100 text-stone-700"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-stone-100 text-[#1D4A2F] border border-stone-200">
                          {lang.short}
                        </span>
                        <span>{lang.native}</span>
                      </span>
                      {isSelected && <Check size={14} className="text-[#1D4A2F]" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Primary CTA: Hubungi Kami / Contact Us > */}
        <a
          href={nav.cta_link || contactWa}
          target={nav.cta_link?.startsWith("/") ? "_self" : "_blank"}
          rel="noopener noreferrer"
          data-testid="nav-cta-contact"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full bg-[#1D4A2F] hover:bg-[#153823] text-white shadow-md shadow-[#1D4A2F]/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>{t("nav.contact", "Contact Us")}</span>
          <ChevronRight size={13} className="stroke-[2.5]" />
        </a>
      </div>

      {/* MOBILE ACTIONS & HAMBURGER BUTTON */}
      <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          data-testid="nav-mobile-toggle"
          onClick={() => setOpenMobile(!openMobile)}
          className="grid h-9 w-9 place-items-center rounded-xl bg-stone-100 hover:bg-stone-200 backdrop-blur-md border border-stone-200 text-[#18181B] active:scale-95 transition-all"
          aria-label="Toggle Mobile Menu"
        >
          {openMobile ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      </div>

      {/* MOBILE ACCORDION DRAWER MENU */}
      <AnimatePresence>
        {openMobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-stone-200 bg-white/95 backdrop-blur-3xl text-[#18181B] px-4 py-4 sm:px-6 sm:py-5 max-h-[82vh] overflow-y-auto shadow-2xl"
          >
            <div className="space-y-2 text-xs sm:text-sm font-medium">
              {/* 1. Beranda / Home */}
              <button
                type="button"
                onClick={handleBerandaClick}
                className="w-full text-left py-1.5 px-2.5 rounded-lg hover:bg-stone-100 hover:text-[#1D4A2F] transition-colors"
              >
                {t("nav.home", "Home")}
              </button>

              {/* 2. Paket & Layanan Sub-Navbar Accordion (Mobile) */}
              <div className="rounded-xl bg-stone-50 backdrop-blur-md border border-stone-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileLayananOpen(!mobileLayananOpen)}
                  className={`w-full flex items-center justify-between py-2 px-2.5 hover:text-[#1D4A2F] transition-colors text-left ${
                    isLayananActive ? "text-[#1D4A2F] font-bold" : ""
                  }`}
                >
                  <span className="font-semibold">{t("nav.services", "Packages & Services")}</span>
                  <ChevronDown 
                    size={14} 
                    className={`transition-transform duration-200 ${mobileLayananOpen ? "rotate-180 text-[#1D4A2F]" : ""}`} 
                  />
                </button>

                {mobileLayananOpen && (
                  <div className="px-2 pb-2 space-y-1 border-t border-stone-200 pt-1.5 text-xs">
                    <Link
                      to="/layanan"
                      onClick={() => setOpenMobile(false)}
                      className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg hover:bg-stone-200 transition-colors ${
                        location.pathname === "/layanan" || location.pathname === "/motion-ads" ? "text-[#1D4A2F] font-bold bg-stone-200" : "text-stone-700"
                      }`}
                    >
                      <Layers size={14} className="text-[#1D4A2F]" />
                      <span>{t("nav.services_pricing", "Service Packages & Pricing")}</span>
                    </Link>

                    <Link
                      to="/pembayaran"
                      onClick={() => setOpenMobile(false)}
                      className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg hover:bg-stone-200 transition-colors ${
                        location.pathname === "/pembayaran" || location.pathname === "/bantuan/pembayaran" ? "text-[#1D4A2F] font-bold bg-stone-200" : "text-stone-700"
                      }`}
                    >
                      <QrCode size={14} className="text-[#2BB36A]" />
                      <span>{t("nav.payment", "Payment & Support (QRIS)")}</span>
                    </Link>

                    <Link
                      to="/portal-progres"
                      onClick={() => setOpenMobile(false)}
                      className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg hover:bg-stone-200 transition-colors ${
                        location.pathname === "/portal-progres" ? "text-[#1D4A2F] font-bold bg-stone-200" : "text-stone-700"
                      }`}
                    >
                      <Clock size={14} className="text-[#1D4A2F]" />
                      <span>{t("nav.portal", "Track Project Progress")}</span>
                    </Link>

                    <Link
                      to="/testimoni"
                      onClick={() => setOpenMobile(false)}
                      className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg hover:bg-stone-200 transition-colors ${
                        location.pathname === "/testimoni" ? "text-[#1D4A2F] font-bold bg-stone-200" : "text-stone-700"
                      }`}
                    >
                      <Star size={14} className="fill-[#D49B00] text-[#D49B00]" />
                      <span>{t("nav.testimonials", "Client Testimonials")}</span>
                    </Link>

                    <Link
                      to="/kalkulator"
                      onClick={() => setOpenMobile(false)}
                      className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg hover:bg-stone-200 transition-colors ${
                        location.pathname === "/kalkulator" ? "text-[#1D4A2F] font-bold bg-stone-200" : "text-stone-700"
                      }`}
                    >
                      <Calculator size={14} className="text-[#1D4A2F]" />
                      <span>{t("nav.calculator", "Project Cost Estimator")}</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 3. Tim Studio / Agency (Mobile Direct Link) */}
              <Link
                to="/team"
                data-testid="nav-team-link-mobile"
                onClick={() => setOpenMobile(false)}
                className={`flex items-center justify-between py-2 px-2.5 rounded-xl hover:bg-stone-100 transition-colors ${
                  location.pathname === "/team" || location.pathname === "/tim" ? "text-[#1D4A2F] font-bold bg-stone-100" : "text-stone-800"
                }`}
              >
                <span className="font-semibold flex items-center gap-1.5">
                  <Users size={14} className="text-[#1D4A2F]" />
                  <span>{t("nav.team", "Agency Team")}</span>
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#1D4A2F]/10 text-[#1D4A2F] font-bold">Studio</span>
              </Link>

              {/* 4. Bantuan / Help */}
              <Link
                to="/bantuan"
                onClick={() => setOpenMobile(false)}
                className={`block py-1.5 px-2.5 rounded-lg hover:bg-stone-100 hover:text-[#1D4A2F] transition-colors ${
                  location.pathname === "/bantuan" ? "text-[#1D4A2F] font-bold bg-stone-100" : ""
                }`}
              >
                {t("nav.help", "Help Center")}
              </Link>

              {/* 5. Mobile Language Switcher (EN, ID, MS) */}
              <div className="pt-2 border-t border-stone-200">
                <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1.5 px-1 flex items-center justify-between">
                  <span>{t("nav.switch_lang", "Language")}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-100 border border-stone-200">
                  {LANGUAGES.map((lang) => {
                    const isSelected = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => setLanguage(lang.code)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                          isSelected
                            ? "bg-white text-[#1D4A2F] shadow-xs scale-102"
                            : "text-stone-600 hover:text-stone-900"
                        }`}
                      >
                        <span className="font-mono text-xs">{lang.short}</span>
                        <span>{lang.native.split(" ")[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Primary CTA: Contact Us */}
              <div className="pt-2">
                <a
                  href={nav.cta_link || contactWa}
                  target={nav.cta_link?.startsWith("/") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  onClick={() => setOpenMobile(false)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-bold rounded-full bg-[#1D4A2F] text-white shadow-md active:scale-98 transition-all"
                >
                  <span>{t("nav.contact", "Contact Us")}</span>
                  <ChevronRight size={13} className="stroke-[2.5]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
