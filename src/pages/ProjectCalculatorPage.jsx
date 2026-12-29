import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Calculator, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft, 
  Send, 
  ShieldCheck, 
  Layers, 
  Clock, 
  DollarSign, 
  FileText,
  Smartphone,
  Check,
  Zap
} from "lucide-react";
import Nav from "@/components/portfolio/Nav";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";
import Seo from "@/components/Seo";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "sonner";

const DEFAULT_CATEGORIES = [
  { id: "identity", name: "Brand Identity & Guidelines", basePrice: 1500000, desc: "Master logo vektor, palet warna, tipografi, dan brand guidelines book." },
  { id: "manipulation", name: "Image Manipulation & Packaging", basePrice: 1800000, desc: "Desain kemasan produk, merchandise, katalog marketplace, dan manipulasi visual." },
  { id: "bundle", name: "Bundle Bisnis Komprehensif", basePrice: 3200000, desc: "Paket lengkap identitas brand, panduan merek, dan kit sosmed siap pakai." },
  { id: "motion", name: "Motion Ads & Video Editing", basePrice: 1200000, desc: "Animasi logo kinetik, motion reels promosi, dan video produk sinematik." },
  { id: "wireframe", name: "Wireframe Design", basePrice: 2500000, desc: "Arsitektur antarmuka digital, user-flow, dan prototipe presisi tinggi." },
];

const DEFAULT_ADDONS = [
  { id: "guide", name: "Cetak Master Guidelines Book (25+ Halaman)", price: 500000 },
  { id: "social", name: "Paket Feed Sosmed Tambahan (15 Template)", price: 400000 },
  { id: "mockup", name: "3D Mockup Produk & Kemasan Realistis", price: 450000 },
  { id: "source", name: "Sumber File Vektor Lengkap (AI, EPS, SVG)", price: 300000 },
];

export default function ProjectCalculatorPage() {
  const { data, waLink } = useSite();
  const { t } = useLanguage();
  const agency = data?.agency || {};
  const agencyName = data?.navbar?.brand_name || agency.name || "UnForeSeen Studio";

  const categories = data?.estimator?.categories && data.estimator.categories.length > 0 ? data.estimator.categories : DEFAULT_CATEGORIES;
  const addonsList = data?.estimator?.addons && data.estimator.addons.length > 0 ? data.estimator.addons : DEFAULT_ADDONS;

  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [turnaround, setTurnaround] = useState("normal"); // "normal" | "express"
  const [clientName, setClientName] = useState("");
  const [clientCompany, setClientCompany] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [projectNotes, setProjectNotes] = useState("");

  const toggleAddon = (addon) => {
    if (selectedAddons.find((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const addonsTotal = selectedAddons.reduce((acc, item) => acc + item.price, 0);
  const turnaroundMultiplier = turnaround === "express" ? 1.3 : 1.0;
  const subtotal = ((selectedCategory?.basePrice || 0) + addonsTotal) * turnaroundMultiplier;
  const formattedTotal = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(subtotal);

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    if (!clientName.trim()) {
      toast.error("Mohon masukkan nama Anda terlebih dahulu");
      return;
    }

    const addonNames = selectedAddons.map((a) => `- ${a.name} (Rp ${Number(a.price || 0).toLocaleString("id-ID")})`).join("\n");
    const message = `Halo ${agencyName}, saya ${clientName} ${clientCompany ? `(${clientCompany})` : ""} ingin mengajukan konsultasi & estimasi proyek desain:

📁 Kategori: ${selectedCategory.name}
⚙️ Add-on Tambahan:
${addonNames || "Tidak ada"}
⚡ Kecepatan Pengerjaan: ${turnaround === "express" ? "Kilat / Express (Priority +30%)" : "Standar Profesional"}
💰 Estimasi Total: ${formattedTotal}

📝 Catatan Proyek:
${projectNotes || "Tidak ada catatan khusus."}

Mohon konfirmasi ketersediaan slot dan langkah selanjutnya. Terima kasih!`;

    const url = waLink(message);
    window.open(url, "_blank");
    toast.success("Kalkulasi & Brief berhasil dibuat! Mengalihkan ke WhatsApp...");
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] design-canvas-bg">
      <Seo
        title={`${t("calc.badge", "Project Estimator")} — ${agencyName}`}
        siteName={agencyName}
        description={`Hitung estimasi biaya proyek desain grafis, brand identity, image manipulation, dan wireframe design secara transparan dan instan bersama ${agencyName}.`}
      />
      <div className="grain" />
      <ScrollProgressBar />
      <Nav />
      <WhatsAppFloat />

      {/* Ambient Blurred Design Orbs */}
      <div className="design-blur-orb top-24 left-1/4 h-[420px] w-[420px] bg-emerald-500/10 -z-10" />
      <div className="design-blur-orb top-40 right-1/4 h-[380px] w-[380px] bg-[#F5B301]/10 -z-10" />

      <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-8 max-w-6xl mx-auto space-y-10 sm:space-y-12 relative z-10">
        
        {/* Header Intro */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#1D4A2F] bg-stone-100 px-4 py-1.5 rounded-full border border-stone-200 hover:border-[#1D4A2F]/40 hover:bg-stone-200 transition-all shadow-xs cursor-pointer font-bold"
          >
            <ArrowLeft size={13} />
            <span>{t("common.back_home", "Back to Home")}</span>
          </Link>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#18181B] leading-tight">
            {t("calc.title", "Calculate Budget & Instant Brief")}
          </h1>

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            {t("calc.desc", "Select service pillars, tailor deliverables, choose turnaround speed, and generate a transparent project brief in seconds.")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Configuration Steps (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Category */}
            <div className="rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl p-6 sm:p-8 shadow-md space-y-4">
              <div className="flex items-center gap-3 border-b border-stone-200/60 pb-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1D4A2F] text-white text-xs font-bold font-mono shadow-xs">
                  01
                </span>
                <h2 className="font-display text-lg font-bold text-[#18181B]">
                  Pilih Kategori Layanan Utama
                </h2>
              </div>

              <div className="grid gap-3 pt-1">
                {categories.map((cat) => {
                  const isSelected = selectedCategory?.id === cat.id;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat)}
                      className={`cursor-pointer rounded-2xl border p-4 sm:p-5 transition-all backdrop-blur-md ${
                        isSelected
                          ? "border-[#1D4A2F] bg-[#1D4A2F]/12 shadow-sm scale-[1.01]"
                          : "border-white/60 bg-white/40 hover:border-stone-300 hover:bg-white/65"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`grid h-5 w-5 place-items-center rounded-full border transition-colors ${
                            isSelected 
                              ? "border-[#1D4A2F] bg-[#1D4A2F]" 
                              : "border-stone-400"
                          }`}>
                            {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                          </div>
                          <h3 className="font-display font-bold text-sm sm:text-base text-[#18181B]">
                            {cat.name}
                          </h3>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#1D4A2F] shrink-0">
                          Mulai Rp {Number(cat.basePrice || 0).toLocaleString("id-ID")}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-stone-600 pl-8 leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Add-ons */}
            <div className="rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl p-6 sm:p-8 shadow-md space-y-4">
              <div className="flex items-center gap-3 border-b border-stone-200/60 pb-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1D4A2F] text-white text-xs font-bold font-mono shadow-xs">
                  02
                </span>
                <h2 className="font-display text-lg font-bold text-[#18181B]">
                  Pilih Add-on &amp; Deliverables Tambahan
                </h2>
              </div>

              <div className="grid gap-3 pt-1">
                {addonsList.map((addon) => {
                  const isChecked = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`cursor-pointer rounded-xl border p-4 transition-all flex items-center justify-between gap-3 backdrop-blur-md ${
                        isChecked
                          ? "border-[#1D4A2F] bg-[#1D4A2F]/12 shadow-xs"
                          : "border-white/60 bg-white/40 hover:border-stone-300 hover:bg-white/65"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`grid h-5 w-5 place-items-center rounded-lg border transition-colors ${
                          isChecked 
                            ? "bg-[#1D4A2F] border-[#1D4A2F] text-white" 
                            : "border-stone-400"
                        }`}>
                          {isChecked && <Check size={12} strokeWidth={3} />}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-[#18181B]">
                          {addon.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#1D4A2F] shrink-0">
                        + Rp {Number(addon.price || 0).toLocaleString("id-ID")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Turnaround Speed */}
            <div className="rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl p-6 sm:p-8 shadow-md space-y-4">
              <div className="flex items-center gap-3 border-b border-stone-200/60 pb-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1D4A2F] text-white text-xs font-bold font-mono shadow-xs">
                  03
                </span>
                <h2 className="font-display text-lg font-bold text-[#18181B]">
                  Kecepatan Pengerjaan
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div
                  onClick={() => setTurnaround("normal")}
                  className={`cursor-pointer rounded-2xl border p-4 space-y-2 transition-all backdrop-blur-md ${
                    turnaround === "normal" 
                      ? "border-[#1D4A2F] bg-[#1D4A2F]/12 shadow-xs" 
                      : "border-white/60 bg-white/40 hover:border-stone-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-[#18181B]">
                      Standar Profesional
                    </span>
                    <Clock size={16} className="text-[#1D4A2F]" />
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Alur kerja standar terukur sesuai estimasi waktu pengerjaan normal tanpa biaya tambahan.
                  </p>
                </div>

                <div
                  onClick={() => setTurnaround("express")}
                  className={`cursor-pointer rounded-2xl border p-4 space-y-2 transition-all backdrop-blur-md ${
                    turnaround === "express" 
                      ? "border-[#1D4A2F] bg-[#1D4A2F]/12 shadow-xs" 
                      : "border-white/60 bg-white/40 hover:border-stone-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm flex items-center gap-1.5 text-[#1D4A2F]">
                      <Zap size={14} /> Kilat / Priority (+30%)
                    </span>
                    <Sparkles size={16} className="text-[#D49B00]" />
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Antrean teratas pengerjaan ekspres dengan alokasi khusus tim desain inti.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Summary & Submission (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl border border-white/80 bg-white/60 backdrop-blur-2xl p-4 sm:p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <h3 className="font-display text-base sm:text-lg font-bold flex items-center gap-2 text-[#1D4A2F]">
                  <Calculator size={17} />
                  <span>{t("calc.summary", "Estimate Summary")}</span>
                </h3>
                <span className="text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1D4A2F]/10 text-[#1D4A2F] font-bold border border-[#1D4A2F]/20">
                  Real-time
                </span>
              </div>

              {/* Breakdown */}
              <div className="space-y-2 text-xs">
                <div className="flex items-start justify-between gap-2 py-1 border-b border-stone-100">
                  <span className="text-stone-500 shrink-0 text-xs">Category:</span>
                  <span className="font-semibold text-right text-[#18181B] text-xs break-words max-w-[65%] leading-snug">
                    {selectedCategory?.name}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 py-1 border-b border-stone-100">
                  <span className="text-stone-500 shrink-0 text-xs">Base:</span>
                  <span className="font-mono font-bold text-right text-[#18181B] text-xs whitespace-nowrap">
                    Rp {Number(selectedCategory?.basePrice || 0).toLocaleString("id-ID")}
                  </span>
                </div>

                {selectedAddons.length > 0 && (
                  <div className="py-1 border-b border-stone-100 space-y-1.5">
                    <span className="text-stone-500 block text-xs font-medium">Add-ons:</span>
                    {selectedAddons.map((a) => (
                      <div key={a.id} className="flex items-start justify-between gap-2 text-[11px] sm:text-xs pl-2 text-[#18181B]">
                        <span className="leading-snug break-words max-w-[62%]">• {a.name}</span>
                        <span className="font-mono font-semibold shrink-0 text-right whitespace-nowrap text-[#1D4A2F]">+Rp {Number(a.price || 0).toLocaleString("id-ID")}</span>
                      </div>
                    ))}
                  </div>
                )}

                {turnaround === "express" && (
                  <div className="flex items-center justify-between gap-2 py-1 border-b border-stone-100 text-[#1D4A2F] text-xs font-medium">
                    <span className="shrink-0">{t("calc.speed_express", "Priority Express (+30%)")}:</span>
                    <span className="font-mono font-bold">Active</span>
                  </div>
                )}
              </div>

              {/* Total Price Box */}
              <div className="rounded-2xl bg-stone-100/90 backdrop-blur-md p-3 sm:p-4 border border-stone-200 text-center space-y-1 overflow-hidden">
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-stone-500 block font-semibold">
                  {t("calc.total", "Estimated Total")}
                </span>
                <div className="font-display text-lg sm:text-2xl lg:text-2xl font-extrabold text-[#1D4A2F] font-mono tracking-tight break-words">
                  {formattedTotal}
                </div>
                <p className="text-[10px] sm:text-[11px] text-stone-500 leading-tight">
                  {t("calc.summary", "Transparent estimate; finalized during consultation.")}
                </p>
              </div>

              {/* Client Details Form */}
              <form onSubmit={handleWhatsAppSend} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1 font-semibold">
                    {t("calc.name", "Full Name")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Alex Henderson"
                    className="w-full rounded-xl border border-stone-200 bg-white text-[#18181B] px-4 py-2.5 text-sm outline-none focus:border-[#1D4A2F] transition-colors placeholder:text-stone-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1 font-semibold">
                      {t("calc.company", "Company / Brand Name")}
                    </label>
                    <input
                      type="text"
                      value={clientCompany}
                      onChange={(e) => setClientCompany(e.target.value)}
                      placeholder="e.g. Horizon Labs"
                      className="w-full rounded-xl border border-stone-200 bg-white text-[#18181B] px-3.5 py-2.5 text-sm outline-none focus:border-[#1D4A2F] transition-colors placeholder:text-stone-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1 font-semibold">
                      WhatsApp
                    </label>
                    <input
                      type="text"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+62 812..."
                      className="w-full rounded-xl border border-stone-200 bg-white text-[#18181B] px-3.5 py-2.5 text-sm outline-none focus:border-[#1D4A2F] transition-colors placeholder:text-stone-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1 font-semibold">
                    {t("calc.notes", "Brief Notes / Specific Needs")}
                  </label>
                  <textarea
                    rows={2}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Tell us about your brand direction..."
                    className="w-full rounded-xl border border-stone-200 bg-white text-[#18181B] px-4 py-2.5 text-sm outline-none focus:border-[#1D4A2F] transition-colors placeholder:text-stone-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-[#1D4A2F] hover:bg-[#153823] text-white py-3.5 text-sm font-bold shadow-md shadow-[#1D4A2F]/20 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  <Send size={16} />
                  <span>{t("calc.send_brief", "Send Brief to WhatsApp")}</span>
                </button>
              </form>

              {/* Guarantees */}
              <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-[11px] text-stone-600 font-medium">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={13} className="text-[#1D4A2F]" />
                  Hak Cipta 100% Klien
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={13} className="text-[#1D4A2F]" />
                  Garansi Revisi Terarah
                </span>
              </div>

            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
