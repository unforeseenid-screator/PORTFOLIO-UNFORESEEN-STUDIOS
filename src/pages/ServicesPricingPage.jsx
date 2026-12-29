import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Send, 
  CheckCircle2, 
  Wand2, 
  Palette, 
  Sparkles, 
  Box, 
  Layers, 
  LayoutGrid, 
  ShieldCheck, 
  Clock, 
  ChevronDown, 
  X,
  Eye,
  FileCheck,
  Check,
  Sliders
} from "lucide-react";
import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";
import Nav from "@/components/portfolio/Nav";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORY_TABS = [
  { id: "image-manipulation", label: "Image Manipulation Design", icon: Wand2 },
  { id: "creative-design", label: "Creative Brand Design", icon: Palette },
  { id: "bundle-solution", label: "Paket Bundle Bisnis", icon: Sparkles }
];

export default function ServicesPricingPage() {
  const { data, waLink, agencyWaLink } = useSite();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("image-manipulation");
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Custom Package Builder States
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [customCategory, setCustomCategory] = useState("image-manipulation");
  const [selectedCustomFeatures, setSelectedCustomFeatures] = useState([]);
  const [customBudget, setCustomBudget] = useState("Fleksibel");
  const [customDuration, setCustomDuration] = useState("Standar (3 — 5 Hari Kerja)");
  const [customNotes, setCustomNotes] = useState("");

  const agency = data?.agency || {};
  const agencyName = data?.navbar?.brand_name || agency.name || "UnForeSeen Studio";

  const pricingData = data?.servicesPricingPage || {};
  const badge = pricingData.badge || "Katalog Layanan & Investasi Resmi";
  const titleLead = pricingData.title_lead || "Paket Layanan & Investasi";
  const titleHighlight = pricingData.title_highlight || "Creative & Image Manipulation Design";
  const desc = pricingData.desc || "Tingkatkan nilai dan kredibilitas visual merek Anda lewat solusi desain grafis presisi: perancangan master brand identity, manipulasi visual citra produk fotorealistik, packaging, company profile, hingga aset konten digital berstandar global.";
  const categories = pricingData.categories || [];
  const workflow = pricingData.workflow || [];
  const faqs = pricingData.faqs || [];

  // Filter packages based on active category tab
  const displayedCategories = useMemo(() => {
    if (!categories.length) return [];
    const matched = categories.filter((c) => c.id === activeTab);
    return matched.length > 0 ? matched : [categories[0]];
  }, [categories, activeTab]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedPackage(null);
        setIsCustomModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getCategoryIcon = (iconName, size = 18) => {
    switch (iconName) {
      case "Wand2":
        return <Wand2 size={size} className="text-[#D49B00]" />;
      case "Palette":
        return <Palette size={size} className="text-[#D49B00]" />;
      case "Box":
        return <Box size={size} className="text-[#D49B00]" />;
      case "Layers":
        return <Layers size={size} className="text-[#D49B00]" />;
      default:
        return <Sparkles size={size} className="text-[#D49B00]" />;
    }
  };

  const generateWhatsAppInquiry = (pkgName, pkgPrice, catName) => {
    const text = `Halo ${agencyName}, saya tertarik untuk memesan paket ${pkgName} (${pkgPrice}) untuk layanan ${catName || "Studio"}. Mohon info ketersediaan jadwal dan prosedur brief proyeknya. Terima kasih!`;
    return waLink(text);
  };

  const renderPrice = (pkg) => {
    if (!pkg) return "Update Rate";
    if (pkg.price && pkg.price !== "Update Rate") return pkg.price;
    if (pkg.priceNumeric) return `Rp ${Number(pkg.priceNumeric).toLocaleString("id-ID")}`;
    return "Update Rate";
  };

  const CUSTOM_DELIVERABLES_MAP = {
    "image-manipulation": [
      "Company Profile Design (Booklet / PDF Interaktif)",
      "Brand Guidelines System (Vector PDF & Color Spec)",
      "Packaging & Label Produk (Die-line Siap Cetak)",
      "3D Mockup Realistis (Apparel / Merchandise)",
      "Thumbnail Content High-CTR (YouTube / Sosmed)",
      "Feed & Carousel Instagram (Grid Design)",
      "Katalog Marketplace & E-Commerce (Multi-SKU)",
      "Digital Imaging Composite & Photo Retouching",
      "Stationery & Corporate Collateral (Kartu Nama, Map, Kop)",
      "Banner Iklan Digital & Key Visual Billboard"
    ],
    "creative-design": [
      "Master Logo System (AI, SVG, EPS, PDF, PNG)",
      "Brand Guidelines & Identity Manual Lengkap",
      "Sistem Tipografi & Color Palette Primer/Sekunder",
      "Stationery & Corporate Identity Suite",
      "Template Media Sosial & Dokumen Perusahaan",
      "Design System & UI Visual Foundation",
      "Iconography & Graphic Asset Kit"
    ],
    "bundle-solution": [
      "All-in-One Brand Identity + Image Manipulation",
      "E-Commerce Booster (Mockup + Katalog + Feeds)",
      "Ultimate Ecosystem (Kemasan + Buku Profil + Identitas)",
      "Prioritas Pengerjaan & Direct Video Consultation",
      "Lisensi Komersial Lengkap Hak Cipta Penuh"
    ]
  };

  const handleToggleCustomDeliverable = (item) => {
    setSelectedCustomFeatures((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleOpenCustomBuilder = (catId = "image-manipulation", basePkgName = "") => {
    setCustomCategory(catId);
    if (basePkgName) {
      setCustomNotes(`Dasar paket yang diminati: "${basePkgName}". Ingin kustomisasi spesifik: `);
    }
    setIsCustomModalOpen(true);
  };

  const generateCustomWhatsAppInquiry = () => {
    const activeCatObj = categories.find((c) => c.id === customCategory);
    const catName = activeCatObj?.name || (customCategory === "image-manipulation" ? "Image Manipulation Design" : "Creative Brand Design");
    
    const featuresList = selectedCustomFeatures.length > 0
      ? selectedCustomFeatures.map((f) => `• ${f}`).join("\n")
      : "• Kustomisasi spesifik sesuai brief awal";

    const text = `Halo ${agencyName},\n\nSaya ingin mengajukan permohonan *Paket Custom Khusus*:\n\n` +
      `📁 *Kategori:* ${catName}\n` +
      `🎯 *Deliverables / Fitur Yang Dipilih:*\n${featuresList}\n\n` +
      `💰 *Estimasi Budget:* ${customBudget}\n` +
      `⏱️ *Target Waktu Pengerjaan:* ${customDuration}\n` +
      (customNotes ? `📝 *Brief / Catatan Kebutuhan:*\n${customNotes}\n\n` : "\n") +
      `Mohon informasi estimasi penawaran harga resmi, timeline, dan prosedur pengerjaannya. Terima kasih!`;

    const phone = agency.whatsapp_phone || agency.phone || "6283188412473";
    const cleanPhone = phone.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] design-canvas-bg">
      <Seo
        title={`Paket Layanan & Harga — Image Manipulation & Creative Design | ${agencyName}`}
        siteName={agencyName}
        description={`Katalog resmi paket layanan dan harga ${agencyName}: Image Manipulation Design & Creative Brand Design.`}
      />
      <div className="grain" />
      <ScrollProgressBar />
      <Nav />

      <main className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 w-full max-w-[1700px] mx-auto">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D4A2F] hover:underline"
          >
            <ArrowLeft size={16} />
            <span>{t("common.back_home", "Back to Home")}</span>
          </Link>

          <span className="text-xs font-mono tracking-wider text-stone-500">
            2026 Studio Rate
          </span>
        </div>

        {/* Hero Banner Section */}
        <div className="rounded-3xl border border-[#1D4A2F]/15 bg-gradient-to-br from-[#123320] via-[#1D4A2F] to-[#0D2416] text-white p-8 sm:p-14 shadow-xl relative overflow-hidden mb-16 text-center">
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5B301]/20 border border-[#F5B301]/40 px-3.5 py-1 text-xs font-bold text-[#F5B301] mb-4 mx-auto backdrop-blur-md">
              <Sparkles size={13} className="text-[#F5B301]" />
              <span>{badge}</span>
            </div>
            
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-center">
              {titleLead} <span className="text-[#F5B301]">{titleHighlight}</span>
            </h1>
            
            <p className="mt-5 text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl mx-auto text-center font-normal">
              {desc}
            </p>

            {/* Pillar highlights */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-white/85 font-medium border-t border-white/15 pt-6 w-full text-center">
              <span className="flex items-center gap-1.5 text-white">
                <Wand2 size={14} className="text-[#F5B301]" /> Image Manipulation
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5 text-white">
                <Palette size={14} className="text-[#F5B301]" /> Brand Guidelines
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5 text-white">
                <Box size={14} className="text-[#F5B301]" /> Packaging &amp; Label
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5 text-white">
                <LayoutGrid size={14} className="text-[#F5B301]" /> Feed &amp; Marketplace
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={waLink("Halo UnForeSeen Studio, saya ingin konsultasi paket layanan Image Manipulation Design & Creative Brand untuk brand kami.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5B301] px-6 py-3.5 text-sm font-bold text-[#122418] hover:bg-[#ffc629] transition-all shadow-lg hover:scale-105"
              >
                <Send size={15} />
                <span>Konsultasi Proyek via WhatsApp</span>
              </a>

              <a
                href="#daftar-paket"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                <span>Lihat Pilihan Paket ↓</span>
              </a>
            </div>
          </div>
        </div>

        {/* Category Tabs Filter */}
        <div id="daftar-paket" className="scroll-mt-32 mb-12">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4A2F] block mb-1">
              Katalog Investasi
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#18181B]">
              Pilihan Paket Layanan <span className="text-[#1D4A2F]">Kreatif</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-stone-600">
              Pilih kategori di bawah. Tekan kartu paket untuk membuka rincian deskripsi lengkap dan daftar deliverables.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-2 bg-white/60 backdrop-blur-2xl rounded-2xl max-w-3xl mx-auto border border-white/80 shadow-md">
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? "bg-[#1D4A2F] text-white shadow-md scale-102"
                      : "text-stone-700 hover:text-[#1D4A2F] hover:bg-white/50"
                  }`}
                >
                  {Icon && <Icon size={14} className={isActive ? "text-[#F5B301]" : "text-stone-500"} />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Cards Rendered By Category in 3 COLUMNS */}
        <div className="space-y-16 mb-20">
          {displayedCategories.map((cat) => (
            <div key={cat.id} className="space-y-8">
              {/* Category Header */}
              <div className="flex flex-col items-center justify-center text-center gap-2 border-b border-stone-200/80 pb-5 max-w-2xl mx-auto">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1D4A2F] text-[#F5B301] shadow-md">
                  {getCategoryIcon(cat.icon, 20)}
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#18181B]">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-md mx-auto">
                    {cat.desc}
                  </p>
                </div>
              </div>

              {/* 3 COLUMNS UI GLASS CARDS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
                {(cat.packages || []).map((pkg) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25 }}
                    onClick={() =>
                      setSelectedPackage({
                        ...pkg,
                        categoryName: cat.name,
                        categoryIcon: cat.icon
                      })
                    }
                    className={`group relative rounded-2xl p-5 sm:p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                      pkg.isPopular
                        ? "border-2 border-[#F5B301] bg-white/70 backdrop-blur-2xl shadow-xl shadow-[#F5B301]/10 hover:shadow-2xl"
                        : "border border-white/80 bg-white/50 backdrop-blur-2xl shadow-md hover:border-[#1D4A2F]/40 hover:shadow-xl"
                    }`}
                  >
                    {/* Popular Badge */}
                    {pkg.badge && (
                      <div className="absolute -top-3 right-4 rounded-full bg-[#F5B301] px-3 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#122418] shadow-md">
                        {pkg.badge}
                      </div>
                    )}

                    <div>
                      {/* Top Indicator */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                          {cat.name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1D4A2F] group-hover:underline">
                          <Eye size={11} />
                          <span>Rincian</span>
                        </span>
                      </div>

                      {/* Package Name & Tagline */}
                      <div className="mb-3 text-center">
                        <h4 className="font-display text-base sm:text-lg font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors leading-snug">
                          {pkg.name}
                        </h4>
                        <p className="mt-1 text-xs text-stone-600 min-h-[32px] leading-relaxed line-clamp-2">
                          {pkg.tagline}
                        </p>
                      </div>

                      {/* Pricing block */}
                      <div className="mb-4 p-3.5 rounded-xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-xs text-center flex flex-col items-center justify-center">
                        <span className="text-[9px] uppercase font-mono tracking-widest text-stone-500 block mb-0.5">
                          Nilai Investasi
                        </span>
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="font-display text-xl sm:text-2xl font-black text-[#1D4A2F]">
                            {renderPrice(pkg)}
                          </span>
                          {renderPrice(pkg) !== "Update Rate" && (
                            <span className="text-[11px] text-stone-600">
                              {pkg.period || "/ paket"}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-stone-700">
                          <Clock size={11} className="text-[#D49B00]" />
                          <span>Estimasi: {pkg.duration}</span>
                        </div>
                      </div>

                      {/* Deliverables checklist preview */}
                      <div className="space-y-1.5 mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block text-center mb-1">
                          Termasuk Dalam Paket:
                        </span>
                        {(pkg.features || []).slice(0, 3).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-1.5 text-xs text-stone-700 leading-snug">
                            <CheckCircle2 size={13} className="text-[#1D4A2F] shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{feat}</span>
                          </div>
                        ))}
                        {(pkg.features || []).length > 3 && (
                          <span className="text-[10px] text-[#1D4A2F] font-semibold text-center block pt-0.5">
                            + {(pkg.features || []).length - 3} poin lainnya...
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="pt-3 border-t border-stone-200/80 space-y-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPackage({
                            ...pkg,
                            categoryName: cat.name,
                            categoryIcon: cat.icon
                          });
                        }}
                        className="w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border border-stone-200 bg-white/80 text-[#18181B] hover:bg-white transition-colors shadow-xs"
                      >
                        <FileCheck size={12} className="text-[#1D4A2F]" />
                        <span>Lihat Deskripsi &amp; Rincian</span>
                      </button>

                      <a
                        href={generateWhatsAppInquiry(pkg.name, renderPrice(pkg), cat.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                          pkg.isPopular
                            ? "bg-[#F5B301] hover:bg-[#ffc629] text-[#122418] hover:scale-102"
                            : "bg-[#1D4A2F] hover:bg-[#255e3c] text-white hover:scale-102"
                        }`}
                      >
                        <Send size={12} />
                        <span>Pesan via WhatsApp</span>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Custom Package Builder Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-6 rounded-3xl border-2 border-dashed border-[#1D4A2F]/30 bg-white/60 backdrop-blur-2xl p-6 sm:p-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-md"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-left">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#1D4A2F] text-[#F5B301] shadow-md">
                    <Sparkles size={26} />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#1D4A2F]/10 text-[#1D4A2F] mb-1.5">
                      Pilihan Kustomisasi Mandiri
                    </div>
                    <h4 className="font-display text-base sm:text-xl font-bold text-[#18181B]">
                      Butuh Paket Custom Khusus untuk {cat.name}?
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 max-w-xl mt-1 leading-relaxed">
                      Pilih deliverables yang Anda butuhkan, tentukan target budget, dan sesuaikan durasi pengerjaan langsung bersama tim studio.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenCustomBuilder(cat.id)}
                    className="flex items-center gap-2 rounded-xl bg-[#1D4A2F] hover:bg-[#265e3c] text-white font-bold text-xs sm:text-sm px-6 py-3.5 shadow-md transition-all hover:scale-105"
                  >
                    <Sliders size={16} />
                    <span>Rancang Paket Custom Sendiri →</span>
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* WORKFLOW (4 LANGKAH KERJA) */}
        <div className="mb-20 rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl p-8 sm:p-12 shadow-md">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4A2F] block mb-1">
              Alur Transparan
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
              4 Langkah Mudah Mulai Proyek Anda
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflow.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/80 text-center flex flex-col items-center shadow-xs">
                <span className="font-mono text-2xl font-extrabold text-[#1D4A2F] block mb-2 mx-auto">
                  {step.step}
                </span>
                <h5 className="font-display text-base font-bold text-[#18181B] mb-1.5 text-center">
                  {step.title}
                </h5>
                <p className="text-xs text-stone-600 leading-relaxed text-center">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ ACCORDION */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4A2F] block mb-1">
              Pertanyaan Umum
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
              Hal yang Sering Ditanyakan Klien
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/80 bg-white/60 backdrop-blur-xl overflow-hidden transition-all shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-display text-sm sm:text-base font-bold text-[#18181B]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-[#1D4A2F] transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-200/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="rounded-3xl p-8 sm:p-12 text-center bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#275E3E] text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5B301] font-bold block mb-2">
              Kemitraan Studio Profesional
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold mb-4">
              Siap Mengangkat Citra Visual Brand Anda?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-8">
              Jadwalkan sesi konsultasi gratis sekarang untuk membahas ide konsep, kebutuhan image manipulation design, atau penawaran paket kustom perusahaan.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={agencyWaLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] text-[#122418] font-bold text-sm px-8 py-3.5 shadow-lg transition-transform hover:scale-105"
              >
                <Send size={16} />
                <span>Mulai Konsultasi WhatsApp</span>
              </a>
              <Link
                to="/"
                className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <span>Lihat Portofolio Beranda →</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* INTERACTIVE PACKAGE DETAIL MODAL */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPackage(null)}
              className="fixed inset-0 bg-stone-900/40 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.3 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white/95 backdrop-blur-3xl border border-white/90 shadow-2xl p-6 sm:p-8 text-[#18181B] z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedPackage(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 text-stone-500 hover:text-[#18181B] transition-colors"
                aria-label="Tutup detail paket"
              >
                <X size={18} />
              </button>

              <div className="flex items-center justify-center gap-2 mb-3 text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#1D4A2F]/10 text-[#1D4A2F] border border-[#1D4A2F]/15">
                  {getCategoryIcon(selectedPackage.categoryIcon, 13)}
                  <span>{selectedPackage.categoryName}</span>
                </span>
                {selectedPackage.badge && (
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase bg-[#F5B301] text-[#122418]">
                    {selectedPackage.badge}
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18181B] text-center">
                {selectedPackage.name}
              </h3>
              <p className="mt-1 text-sm text-stone-600 text-center">
                {selectedPackage.tagline}
              </p>

              <div className="mt-5 p-5 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[11px] uppercase font-mono tracking-widest text-stone-500 block">
                    Nilai Investasi
                  </span>
                  <div className="flex items-baseline justify-center sm:justify-start gap-2 mt-0.5">
                    <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#1D4A2F]">
                      {renderPrice(selectedPackage)}
                    </span>
                    {renderPrice(selectedPackage) !== "Update Rate" && (
                      <span className="text-xs text-stone-600">
                        {selectedPackage.period || "/ paket"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#1D4A2F] bg-white px-3.5 py-2 rounded-xl border border-stone-200 mx-auto sm:mx-0 shadow-xs">
                  <Clock size={15} />
                  <span>Estimasi: {selectedPackage.duration}</span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] block text-center">
                  Deskripsi &amp; Ruang Lingkup Paket
                </span>
                <div className="p-4 rounded-2xl bg-white border border-stone-200 text-center shadow-xs">
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {selectedPackage.description || selectedPackage.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block text-center">
                  Daftar Fasilitas &amp; Deliverables Resmi:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(selectedPackage.features || []).map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-700 shadow-xs"
                    >
                      <CheckCircle2 size={15} className="text-[#1D4A2F] shrink-0 mt-0.5" />
                      <span className="leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs">
                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <ShieldCheck size={16} className="mx-auto text-[#1D4A2F] mb-1" />
                  <span className="font-semibold block text-[#18181B]">Hak Cipta 100%</span>
                  <span className="text-stone-500">Milik Penuh Klien</span>
                </div>
                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <FileCheck size={16} className="mx-auto text-[#1D4A2F] mb-1" />
                  <span className="font-semibold block text-[#18181B]">File Master Asli</span>
                  <span className="text-stone-500">Resolusi Tinggi</span>
                </div>
                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <Check size={16} className="mx-auto text-[#1D4A2F] mb-1" />
                  <span className="font-semibold block text-[#18181B]">Garansi Revisi</span>
                  <span className="text-stone-500">Terarah &amp; Transparan</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-stone-200 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPackage(null)}
                  className="w-full sm:w-auto px-5 py-3 rounded-full border border-stone-300 text-xs font-bold text-stone-600 hover:text-[#18181B] hover:bg-stone-50 transition-colors"
                >
                  Tutup Rincian
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const catId = selectedPackage.categoryName?.toLowerCase().includes("creative")
                      ? "creative-design"
                      : selectedPackage.categoryName?.toLowerCase().includes("bundle")
                      ? "bundle-solution"
                      : "image-manipulation";
                    const pkgName = selectedPackage.name;
                    setSelectedPackage(null);
                    handleOpenCustomBuilder(catId, pkgName);
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#1D4A2F]/40 text-xs font-bold text-[#1D4A2F] hover:bg-[#1D4A2F]/5 transition-colors"
                >
                  <Sliders size={14} />
                  <span>Kustomisasi Paket Ini</span>
                </button>

                <a
                  href={generateWhatsAppInquiry(
                    selectedPackage.name,
                    renderPrice(selectedPackage),
                    selectedPackage.categoryName
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#F5B301] hover:bg-[#ffc629] text-[#122418] text-xs sm:text-sm font-bold shadow-lg transition-transform hover:scale-105"
                >
                  <Send size={15} />
                  <span>Pesan Paket Ini via WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* INTERACTIVE CUSTOM PACKAGE BUILDER MODAL */}
      <AnimatePresence>
        {isCustomModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCustomModalOpen(false)}
              className="fixed inset-0 bg-stone-900/40 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.3 }}
              className="relative w-full max-w-2xl rounded-3xl border border-white/90 bg-white/95 backdrop-blur-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-[#18181B]"
            >
              <button
                type="button"
                onClick={() => setIsCustomModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 bg-stone-100 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="text-center pb-4 border-b border-stone-200">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#1D4A2F]/10 text-[#1D4A2F] mb-2">
                  <Sparkles size={12} className="text-[#1D4A2F]" />
                  <span>Custom Package Builder</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
                  Rancang Paket Sesuai Kebutuhan Brand Anda
                </h3>
                <p className="text-xs text-stone-600 mt-1 max-w-md mx-auto">
                  Pilih kategori layanan, tentukan daftar deliverables, target budget, dan kirimkan brief langsung ke WhatsApp Studio.
                </p>
              </div>

              {/* Form Content */}
              <div className="space-y-5 pt-4">
                {/* 1. Category Switcher */}
                <div>
                  <label className="block text-xs font-bold text-[#18181B] mb-2">
                    1. Pilih Kategori Layanan:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {CATEGORY_TABS.map((tab) => {
                      const Icon = tab.icon;
                      const isSelected = customCategory === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setCustomCategory(tab.id);
                            setSelectedCustomFeatures([]);
                          }}
                          className={`p-3 rounded-2xl text-left border text-xs font-bold flex items-center gap-2.5 transition-all ${
                            isSelected
                              ? "border-[#1D4A2F] bg-[#1D4A2F]/10 text-[#1D4A2F] shadow-xs"
                              : "border-stone-200 bg-white text-stone-700 hover:border-stone-400"
                          }`}
                        >
                          {Icon && <Icon size={16} className={isSelected ? "text-[#1D4A2F]" : "text-stone-400"} />}
                          <span className="leading-tight">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Deliverables Checklist */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-[#18181B]">
                      2. Pilih Deliverables / Kebutuhan yang Diinginkan:
                    </label>
                    <span className="text-[11px] text-[#1D4A2F] font-semibold font-mono">
                      {selectedCustomFeatures.length} Dipilih
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1 scrollbar-thin">
                    {(CUSTOM_DELIVERABLES_MAP[customCategory] || CUSTOM_DELIVERABLES_MAP["image-manipulation"]).map((item, idx) => {
                      const isChecked = selectedCustomFeatures.includes(item);
                      return (
                        <div
                          key={idx}
                          onClick={() => handleToggleCustomDeliverable(item)}
                          className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 cursor-pointer transition-all ${
                            isChecked
                              ? "border-[#1D4A2F] bg-[#1D4A2F]/10 text-[#18181B] font-semibold"
                              : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
                          }`}
                        >
                          <div className={`grid h-4 w-4 shrink-0 place-items-center rounded mt-0.5 border transition-colors ${
                            isChecked
                              ? "bg-[#1D4A2F] border-[#1D4A2F] text-white"
                              : "border-stone-300 bg-white"
                          }`}>
                            {isChecked && <Check size={11} strokeWidth={3} />}
                          </div>
                          <span className="leading-tight">{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#18181B] mb-1.5">
                      3. Target Estimasi Budget:
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        "Fleksibel",
                        "< Rp 1.5 Jt",
                        "Rp 1.5 - 3.5 Jt",
                        "Rp 3.5 - 7 Jt",
                        "> Rp 7 Jt",
                        "Enterprise"
                      ].map((b, bIdx) => (
                        <button
                          key={bIdx}
                          type="button"
                          onClick={() => setCustomBudget(b)}
                          className={`py-1.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                            customBudget === b
                              ? "border-[#1D4A2F] bg-[#1D4A2F] text-white"
                              : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#18181B] mb-1.5">
                      4. Estimasi Timeline Pengerjaan:
                    </label>
                    <div className="space-y-1.5">
                      {[
                        "Express (24 — 48 Jam)",
                        "Standar (3 — 5 Hari Kerja)",
                        "Fleksibel (1 — 2 Minggu)"
                      ].map((t, tIdx) => (
                        <button
                          key={tIdx}
                          type="button"
                          onClick={() => setCustomDuration(t)}
                          className={`w-full py-1.5 px-3 rounded-xl text-xs text-left font-semibold border transition-all flex items-center justify-between ${
                            customDuration === t
                              ? "border-[#1D4A2F] bg-[#1D4A2F]/10 text-[#1D4A2F]"
                              : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                          }`}
                        >
                          <span>{t}</span>
                          {customDuration === t && <Check size={13} className="text-[#1D4A2F]" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 5. Custom Notes */}
                <div>
                  <label className="block text-xs font-bold text-[#18181B] mb-1.5">
                    5. Catatan Tambahan / Brief Kebutuhan Spesifik:
                  </label>
                  <textarea
                    rows={2}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="Contoh: Butuh 15 katalog marketplace dan 5 feeds bertema minimalis modern untuk peluncuran brand fashion..."
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs text-[#18181B] placeholder:text-stone-400 outline-none focus:border-[#1D4A2F] focus:ring-1 focus:ring-[#1D4A2F]"
                  />
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-6 pt-5 border-t border-stone-200 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCustomModalOpen(false)}
                  className="w-full sm:w-auto px-5 py-3 rounded-full border border-stone-300 text-xs font-bold text-stone-600 hover:text-[#18181B] hover:bg-stone-50 transition-colors"
                >
                  Batal
                </button>

                <a
                  href={generateCustomWhatsAppInquiry()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsCustomModalOpen(false)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#F5B301] hover:bg-[#ffc629] text-[#122418] text-xs sm:text-sm font-bold shadow-lg transition-transform hover:scale-105"
                >
                  <Send size={15} />
                  <span>Kirim Permintaan Paket Custom via WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
