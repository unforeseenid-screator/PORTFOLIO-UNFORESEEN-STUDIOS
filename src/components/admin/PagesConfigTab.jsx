import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { 
  FileText, 
  Save, 
  Plus, 
  Trash2, 
  HelpCircle, 
  Workflow, 
  Flame, 
  Loader2, 
  Sparkles,
  Camera,
  Wand2,
  Layers,
  Palette,
  Video,
  Upload,
  FolderSync,
  ExternalLink,
  Smartphone,
  Monitor,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Clock,
  Send,
  Eye,
  X,
  Users,
  Copy,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  Edit3,
  Search,
  Tag,
  Check
} from "lucide-react";
import { adminHttp } from "@/pages/Admin";
import { API, useSite } from "@/context/SiteContext";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import axios from "axios";

const inputCls =
  "w-full rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#F5B301] focus:ring-2 focus:ring-[#F5B301]/20";

const Field = ({ label, helper, children }) => (
  <label className="block">
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-xs font-semibold text-[#1A221E] dark:text-[#F4F6F4]">
        {label}
      </span>
      {helper && (
        <span className="text-[11px] text-[#5F7067] dark:text-[#7C9487]">
          {helper}
        </span>
      )}
    </div>
    {children}
  </label>
);

function PageMediaField({ label, value, onChange, helper = "Pilih dari Asset Media Manager atau Upload berkas baru" }) {
  const { mediaUrl } = useSite();
  const [uploading, setUploading] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await axios.post(`${API}/upload`, fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      onChange(res.data.url);
      toast.success("Foto berhasil diunggah & tersimpan di Asset Media Manager!");
    } catch {
      toast.error("Gagal mengunggah foto");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <Field label={label} helper={helper}>
      <div className="space-y-2">
        <div className="flex flex-wrap sm:flex-nowrap gap-2">
          <input
            type="text"
            className={inputCls}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="URL gambar atau pilih dari Media Manager..."
          />
          <button
            type="button"
            onClick={() => setIsPickerOpen(true)}
            className="flex shrink-0 items-center gap-1.5 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white dark:bg-[#1A2E23] px-3 py-2 text-xs font-semibold hover:border-[#F5B301] hover:scale-105 transition-transform"
          >
            <FolderSync size={14} className="text-[#1D4A2F] dark:text-[#F5B301]" />
            <span>Pilih Media</span>
          </button>
          <label className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105">
            {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            <span>Upload</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </label>
        </div>

        {value && (
          <div className="relative mt-2 inline-flex items-center gap-3 p-2.5 rounded-xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/15 dark:border-white/10">
            <img
              src={mediaUrl(value)}
              alt="preview"
              className="h-14 w-24 rounded-lg object-cover border border-[#1D4A2F]/10 dark:border-white/10 shadow-xs"
            />
            <div className="text-xs">
              <span className="font-semibold text-[#1D4A2F] dark:text-[#F5B301] block">Aset Media Terpilih</span>
              <span className="text-[11px] text-[#7C8C85] dark:text-[#7C9487] line-clamp-1 max-w-[200px]">{value}</span>
            </div>
            <button
              type="button"
              onClick={() => onChange("")}
              className="ml-auto text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-500/10"
              title="Hapus gambar"
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>

      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(url) => onChange(url)}
        accept="image/*"
        currentValue={value}
      />
    </Field>
  );
}

const DEFAULT_PAGES = {
  servicesPricingPage: {
    badge: "Katalog Layanan & Investasi Resmi",
    title_lead: "Paket Layanan & Investasi",
    title_highlight: "Creative & Image Manipulation Design",
    desc: "Tingkatkan nilai dan kredibilitas visual merek Anda lewat solusi desain grafis presisi: perancangan master brand identity, manipulasi visual citra produk fotorealistik, packaging, company profile, hingga aset konten digital berstandar global.",
    hero_image: "",
    cta_whatsapp_text: "Konsultasi Kebutuhan Desain Gratis",
    proposal_url: "",
    categories: []
  },
  motionAds: {
    badge: "Studio Motion & Performance Advertising",
    title_lead: "Materi Iklan Digital Berdaya Pikat",
    title_highlight: "Tinggi & Menghentikan Scroll",
    desc: "Jangan biarkan anggaran iklan Anda terbuang sia-sia karena visual yang membosankan. Kami merancang video reels kinetik, iklan TikTok interaktif, dan materi visual yang memicu konversi serta lonjakan penjualan.",
    hero_image: "",
    cta_text: "Pesan Kampanye Iklan Studio",
    cta_link: "https://wa.me/6283188412473",
    services: []
  },
  methodology: {
    badge: "Alur Kerja 4 Fase Teruji",
    title: "Metodologi Kerja Studio",
    desc: "Dari analisis psikologi audiens hingga penyerahan master asset, setiap tahapan dirancang terstruktur demi hasil visual presisi tinggi.",
    hero_image: "",
    steps: []
  },
  helpPage: {
    badge: "Pusat Bantuan & Kebijakan Studio",
    title: "Ada Yang Bisa Kami Bantu?",
    desc: "Temukan jawaban cepat seputar proses kolaborasi desain, ketentuan pembayaran, hak kepemilikan, atau hubungi langsung meja bantuan kami.",
    hero_image: "",
    whatsapp_contact: "6283188412473",
    faqs: []
  },
  communityPage: {
    hero_badge: "KOMUNITAS KREATIF & VISUAL TERPERCAYA",
    hero_title: "Bergabung & Bertumbuh Bersama Komunitas yang Dipercaya",
    hero_subtitle: "Ruang kolaborasi lintas disiplin bagi desainer grafis, fotografer komersial, videografer drone, serta kreator brand.",
    hero_image: "",
    discord_url: "https://discord.gg/unforeseen",
    tiktok_url: "https://www.tiktok.com/@unforeseen.creative",
    whatsapp_contact: "6283188412473"
  }
};

export default function PagesConfigTab({
  servicesPricingPage = {},
  motionAds = {},
  methodology = {},
  helpPage = {},
  communityPage = {},
  onSaved,
  onNavigateTab,
  registerSaveAction
}) {
  const { mediaUrl } = useSite();
  const [activeSubTab, setActiveSubTab] = useState("pricing"); // 'pricing' | 'motion' | 'methodology' | 'help' | 'community'
  const [previewDevice, setPreviewDevice] = useState("desktop"); // 'desktop' | 'mobile'
  const [saving, setSaving] = useState(false);

  // Active Category inside pricing live preview
  const [previewActiveCategory, setPreviewActiveCategory] = useState(0);
  const [previewExpandedFaq, setPreviewExpandedFaq] = useState(0);

  // Filter & Accordion States for Pricing Editor
  const [pricingCategoryFilter, setPricingCategoryFilter] = useState("all");
  const [expandedPackageKey, setExpandedPackageKey] = useState(null);
  const [isHeroCollapsed, setIsHeroCollapsed] = useState(true);
  const [packageSearchQuery, setPackageSearchQuery] = useState("");
  const [savingPricingOnly, setSavingPricingOnly] = useState(false);

  const [pricingForm, setPricingForm] = useState({
    ...DEFAULT_PAGES.servicesPricingPage,
    ...(servicesPricingPage || {})
  });

  const [motionForm, setMotionForm] = useState({
    ...DEFAULT_PAGES.motionAds,
    ...(motionAds || {})
  });

  const [methodologyForm, setMethodologyForm] = useState({
    ...DEFAULT_PAGES.methodology,
    ...(methodology || {})
  });

  const [helpForm, setHelpForm] = useState({
    ...DEFAULT_PAGES.helpPage,
    ...(helpPage || {})
  });

  const [communityForm, setCommunityForm] = useState({
    ...DEFAULT_PAGES.communityPage,
    ...(communityPage || {})
  });

  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current) {
      isInitializedRef.current = true;
      if (servicesPricingPage && Object.keys(servicesPricingPage).length > 0) {
        setPricingForm((prev) => ({ ...prev, ...servicesPricingPage }));
      }
      if (motionAds && Object.keys(motionAds).length > 0) {
        setMotionForm((prev) => ({ ...prev, ...motionAds }));
      }
      if (methodology && Object.keys(methodology).length > 0) {
        setMethodologyForm((prev) => ({ ...prev, ...methodology }));
      }
      if (helpPage && Object.keys(helpPage).length > 0) {
        setHelpForm((prev) => ({ ...prev, ...helpPage }));
      }
      if (communityPage && Object.keys(communityPage).length > 0) {
        setCommunityForm((prev) => ({ ...prev, ...communityPage }));
      }
    }
  }, [servicesPricingPage, motionAds, methodology, helpPage, communityPage]);

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      await adminHttp.put(`${API}/pages`, {
        servicesPricingPage: pricingForm,
        motionAds: motionForm,
        methodology: methodologyForm,
        helpPage: helpForm,
        communityPage: communityForm
      });
      toast.success("Konfigurasi seluruh halaman berhasil disimpan & tersinkron!");
      isInitializedRef.current = false;
      if (onSaved) onSaved();
    } catch {
      toast.error("Gagal menyimpan konfigurasi halaman");
    } finally {
      setSaving(false);
    }
  };

  const saveAllRef = useRef(handleSaveAll);
  saveAllRef.current = handleSaveAll;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => saveAllRef.current());
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  // Pricing Handlers
  const handleUpdatePackage = (catIdx, pkgIdx, field, value) => {
    const nextCats = [...(pricingForm.categories || [])];
    const nextPkgs = [...(nextCats[catIdx].packages || [])];
    nextPkgs[pkgIdx] = { ...nextPkgs[pkgIdx], [field]: value };
    nextCats[catIdx] = { ...nextCats[catIdx], packages: nextPkgs };
    setPricingForm((prev) => ({ ...prev, categories: nextCats }));
  };

  const handleUpdatePackageFeatures = (catIdx, pkgIdx, rawText) => {
    const lines = rawText.split("\n").map((l) => l.trim()).filter(Boolean);
    handleUpdatePackage(catIdx, pkgIdx, "features", lines);
  };

  // Add Custom Package specifically to Image Manipulation, Creative Design, or other category
  const handleAddCustomPackage = (targetCatIdOrIdx = "image-manipulation") => {
    const cats = [...(pricingForm.categories || [])];
    if (cats.length === 0) return;

    let targetIdx = typeof targetCatIdOrIdx === "number" ? targetCatIdOrIdx : cats.findIndex(c => c.id === targetCatIdOrIdx);
    if (targetIdx === -1) targetIdx = 0;

    const targetCat = cats[targetIdx];
    const catId = targetCat.id;
    const randomSuffix = Math.floor(100 + Math.random() * 900);

    let newPkg;
    if (catId === "image-manipulation") {
      newPkg = {
        id: `image-manipulation-custom-${Date.now()}`,
        name: `Custom Manipulation #${randomSuffix}`,
        badge: "Custom Request",
        isPopular: false,
        price: "Update Rate",
        period: "/ proyek",
        duration: "3 — 5 Hari Kerja",
        revisions: "3x Revisi Mayor",
        tagline: "Paket kustomisasi manipulasi citra digital sesuai kebutuhan spesifik brand",
        description: "Solusi visual terkurasi khusus untuk retouching kompleks, digital composite produk, packaging, dan manipulasi gambar beresolusi tinggi.",
        features: [
          "Konsep & Moodboard Sesuai Arahan Klien",
          "Digital Composite & Retouching Fotorealistik",
          "Master File Resolusi Tinggi (PSD/TIFF 300 DPI)",
          "3x Siklus Revisi Mayor & Unlimited Minor",
          "Lisensi Penggunaan Komersial Penuh"
        ]
      };
    } else if (catId === "creative-design") {
      newPkg = {
        id: `creative-design-custom-${Date.now()}`,
        name: `Custom Brand Kit #${randomSuffix}`,
        badge: "Custom Brand",
        isPopular: false,
        price: "Update Rate",
        period: "/ paket",
        duration: "5 — 7 Hari Kerja",
        revisions: "3x Revisi Desain",
        tagline: "Perancangan identitas visual merek kustom dan terarah",
        description: "Solusi menyeluruh pembuatan identitas visual merek yang disesuaikan dengan positioning industri dan preferensi estetika brand.",
        features: [
          "2 Opsi Konsep Awal Identitas Visual",
          "Brand Guidelines Book (PDF Vector)",
          "Sistem Tipografi & Palet Warna Primer/Sekunder",
          "Template Media Sosial & Dokumen Perusahaan",
          "Master File Lengkap (AI, SVG, EPS, PDF, PNG)"
        ]
      };
    } else {
      newPkg = {
        id: `bundle-custom-${Date.now()}`,
        name: `Custom Business Bundle #${randomSuffix}`,
        badge: "Custom Bundle",
        isPopular: false,
        price: "Update Rate",
        period: "/ paket",
        duration: "7 — 10 Hari Kerja",
        revisions: "4x Revisi Desain",
        tagline: "Bundel gabungan brand design dan image manipulation khusus",
        description: "Paket komprehensif memadukan identitas visual, kemasan, manipulasi foto katalog, dan materi promosi siap rilis.",
        features: [
          "Identitas Merek Terpadu",
          "Aset Image Manipulation & Mockup Produk 3D",
          "Aset Feed Sosmed & Marketplace",
          "Sesi Konsultasi Khusus & Prioritas Tim",
          "Lisensi Komersial Lengkap"
        ]
      };
    }

    const updatedPkgs = [...(targetCat.packages || []), newPkg];
    cats[targetIdx] = { ...targetCat, packages: updatedPkgs };
    setPricingForm((prev) => ({ ...prev, categories: cats }));
    
    if (pricingCategoryFilter !== "all" && pricingCategoryFilter !== targetCat.id) {
      setPricingCategoryFilter(targetCat.id);
    }
    setExpandedPackageKey(`${targetIdx}-${updatedPkgs.length - 1}`);
    toast.success(`Paket custom "${newPkg.name}" berhasil ditambahkan ke ${targetCat.name}!`);
  };

  // Duplicate Package
  const handleDuplicatePackage = (catIdx, pkgIdx) => {
    const cats = [...(pricingForm.categories || [])];
    const targetCat = cats[catIdx];
    const sourcePkg = targetCat.packages[pkgIdx];
    const randomSuffix = Math.floor(100 + Math.random() * 900);

    const dupPkg = {
      ...JSON.parse(JSON.stringify(sourcePkg)),
      id: `${sourcePkg.id || "pkg"}-copy-${Date.now()}`,
      name: `${sourcePkg.name} (Salinan #${randomSuffix})`,
      badge: sourcePkg.badge ? `${sourcePkg.badge}` : "Salinan",
      isPopular: false
    };

    const nextPkgs = [...targetCat.packages];
    nextPkgs.splice(pkgIdx + 1, 0, dupPkg);
    cats[catIdx] = { ...targetCat, packages: nextPkgs };
    setPricingForm((prev) => ({ ...prev, categories: cats }));
    setExpandedPackageKey(`${catIdx}-${pkgIdx + 1}`);
    toast.success(`Paket "${sourcePkg.name}" berhasil diduplikasi!`);
  };

  // Delete Package
  const handleDeletePackage = (catIdx, pkgIdx) => {
    const cats = [...(pricingForm.categories || [])];
    const targetCat = cats[catIdx];
    const pkgName = targetCat.packages[pkgIdx]?.name || "Paket";
    
    const nextPkgs = targetCat.packages.filter((_, i) => i !== pkgIdx);
    cats[catIdx] = { ...targetCat, packages: nextPkgs };
    setPricingForm((prev) => ({ ...prev, categories: cats }));
    if (expandedPackageKey === `${catIdx}-${pkgIdx}`) {
      setExpandedPackageKey(null);
    }
    toast.info(`Paket "${pkgName}" telah dihapus.`);
  };

  // Move Package Up / Down
  const handleMovePackage = (catIdx, pkgIdx, direction) => {
    const cats = [...(pricingForm.categories || [])];
    const targetCat = cats[catIdx];
    const pkgs = [...targetCat.packages];
    const targetSwap = direction === "up" ? pkgIdx - 1 : pkgIdx + 1;
    if (targetSwap < 0 || targetSwap >= pkgs.length) return;

    const temp = pkgs[pkgIdx];
    pkgs[pkgIdx] = pkgs[targetSwap];
    pkgs[targetSwap] = temp;

    cats[catIdx] = { ...targetCat, packages: pkgs };
    setPricingForm((prev) => ({ ...prev, categories: cats }));
    setExpandedPackageKey(`${catIdx}-${targetSwap}`);
  };

  // Quick Append Deliverable
  const handleAppendDeliverable = (catIdx, pkgIdx, textToAdd) => {
    const cats = [...(pricingForm.categories || [])];
    const pkg = cats[catIdx].packages[pkgIdx];
    const currFeatures = pkg.features || [];
    if (currFeatures.includes(textToAdd)) {
      toast.info("Fitur sudah ada dalam daftar");
      return;
    }
    const nextFeatures = [...currFeatures, textToAdd];
    handleUpdatePackage(catIdx, pkgIdx, "features", nextFeatures);
    toast.success(`Deliverable "${textToAdd}" ditambahkan`);
  };

  // Quick Remove Deliverable
  const handleRemoveDeliverable = (catIdx, pkgIdx, featIdx) => {
    const cats = [...(pricingForm.categories || [])];
    const pkg = cats[catIdx].packages[pkgIdx];
    const nextFeatures = (pkg.features || []).filter((_, i) => i !== featIdx);
    handleUpdatePackage(catIdx, pkgIdx, "features", nextFeatures);
  };

  // Direct Save for Pricing
  const handleSavePricingOnly = async () => {
    setSavingPricingOnly(true);
    try {
      await adminHttp.put(`${API}/pages`, {
        servicesPricingPage: pricingForm,
        motionAds: motionForm,
        methodology: methodologyForm,
        helpPage: helpForm,
        communityPage: communityForm
      });
      toast.success("Perubahan Paket Layanan & Harga berhasil disimpan & aktif!");
      if (onSaved) onSaved();
    } catch {
      toast.error("Gagal menyimpan perubahan paket layanan");
    } finally {
      setSavingPricingOnly(false);
    }
  };

  // FAQ Handlers
  const handleAddFaq = () => {
    setHelpForm((prev) => ({
      ...prev,
      faqs: [
        ...(prev.faqs || []),
        { q: "Pertanyaan Baru...", a: "Jawaban penjelasan detail...", category: "Umum" }
      ]
    }));
  };

  const handleUpdateFaq = (index, field, value) => {
    const nextFaqs = [...(helpForm.faqs || [])];
    nextFaqs[index] = { ...nextFaqs[index], [field]: value };
    setHelpForm((prev) => ({ ...prev, faqs: nextFaqs }));
  };

  const handleDeleteFaq = (index) => {
    const nextFaqs = (helpForm.faqs || []).filter((_, i) => i !== index);
    setHelpForm((prev) => ({ ...prev, faqs: nextFaqs }));
  };

  // Motion Service Handlers
  const handleUpdateService = (index, field, value) => {
    const next = [...(motionForm.services || [])];
    next[index] = { ...next[index], [field]: value };
    setMotionForm((prev) => ({ ...prev, services: next }));
  };

  // Methodology Steps Handlers
  const handleUpdateStep = (index, field, value) => {
    const next = [...(methodologyForm.steps || [])];
    next[index] = { ...next[index], [field]: value };
    setMethodologyForm((prev) => ({ ...prev, steps: next }));
  };

  const handleUpdateStepDeliverables = (index, rawText) => {
    const lines = rawText.split("\n").map((l) => l.trim()).filter(Boolean);
    handleUpdateStep(index, "deliverables", lines);
  };

  // URL Target of current page
  const currentPublicUrl = 
    activeSubTab === "pricing" ? "/layanan" :
    activeSubTab === "motion" ? "/motion-ads" :
    activeSubTab === "methodology" ? "/metodologi" :
    activeSubTab === "help" ? "/bantuan" : "/komunitas";

  return (
    <div className="space-y-8" data-testid="admin-pages-config-tab">
      {/* Top Header Card */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#091B11] text-[#F5B301] border border-[#173824]">
              <FileText size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                  Kelola Konten Semua Halaman
                </h2>
                <span className="rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#1D4A2F] dark:text-[#F5B301]">
                  Live Preview Interaktif
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#5F7067] dark:text-[#A8BCB0]">
                Ubah teks, tautan URL, dan berkas foto/media untuk semua halaman. Pratinjau langsung di sisi kanan.
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="admin-save-pages-btn"
            onClick={handleSaveAll}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-all hover:scale-105 disabled:opacity-60 shadow-md self-start sm:self-auto"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            <span>Simpan Seluruh Halaman</span>
          </button>
        </div>
      </div>

      {/* Sub-Tabs Nav (Centered & Functional) */}
      <div className="flex flex-wrap justify-center items-center gap-2 p-2 rounded-2xl bg-white/70 dark:bg-[#14221A] border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 max-w-2xl mx-auto">
        <button
          type="button"
          onClick={() => setActiveSubTab("pricing")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeSubTab === "pricing"
              ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F] shadow-sm scale-105"
              : "text-[#5F7067] dark:text-[#A8BCB0] hover:text-[#1A221E] dark:hover:text-white"
          }`}
        >
          <Wand2 size={15} />
          <span>Paket Layanan &amp; Harga (/layanan)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab("community")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeSubTab === "community"
              ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F] shadow-sm scale-105"
              : "text-[#5F7067] dark:text-[#A8BCB0] hover:text-[#1A221E] dark:hover:text-white"
          }`}
        >
          <Users size={15} />
          <span>Komunitas Kreatif (/komunitas)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab("help")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeSubTab === "help"
              ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F] shadow-sm scale-105"
              : "text-[#5F7067] dark:text-[#A8BCB0] hover:text-[#1A221E] dark:hover:text-white"
          }`}
        >
          <HelpCircle size={15} />
          <span>Pusat Bantuan &amp; FAQ (/bantuan)</span>
        </button>

        {onNavigateTab && (
          <button
            type="button"
            onClick={() => onNavigateTab("payment")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#1D4A2F] dark:text-[#F5B301] border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 hover:bg-[#1D4A2F]/10 dark:hover:bg-[#F5B301]/10 transition-colors"
          >
            <span>Buka Tab Pembayaran (QRIS) →</span>
          </button>
        )}
      </div>

      {/* Main 2-Column Responsive Layout: Form on Left (7 cols), Sticky Interactive Live Preview on Right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN: FORM CONTROLS (7 COLS)                                       */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 space-y-6">

          {/* ========================================== */}
          {/* TAB 1: SERVICES & PRICING FORM             */}
          {/* ========================================== */}
          {activeSubTab === "pricing" && (
            <div className="space-y-6">
              {/* Top Action & Navigation Banner */}
              <div className="rounded-3xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-gradient-to-br from-white via-[#F9FBF9] to-white dark:from-[#14241B] dark:via-[#0E1912] dark:to-[#14241B] p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1D4A2F]/10 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#122418] shadow-sm">
                      <Wand2 size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                        <span>Kelola Paket Layanan &amp; Harga</span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 text-[#1D4A2F] dark:text-[#F5B301] font-bold">
                          {(pricingForm.categories || []).reduce((acc, c) => acc + (c.packages?.length || 0), 0)} Paket Aktif
                        </span>
                      </h3>
                      <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0]">
                        Kustomisasi paket Image Manipulation, Creative Brand Design, harga, durasi, dan deliverables.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSavePricingOnly}
                      disabled={savingPricingOnly}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#122418] bg-[#F5B301] hover:bg-[#e5a700] shadow-sm transition-all hover:scale-[1.02] disabled:opacity-50"
                    >
                      {savingPricingOnly ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
                      <span>{savingPricingOnly ? "Menyimpan..." : "Simpan Paket"}</span>
                    </button>
                  </div>
                </div>

                {/* Quick Add Custom Package Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4] mr-1 flex items-center gap-1.5">
                    <Plus size={14} className="text-[#F5B301]" /> Tambah Paket Custom:
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddCustomPackage("image-manipulation")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1D4A2F]/10 dark:bg-white/10 hover:bg-[#1D4A2F]/20 dark:hover:bg-white/20 text-[#1D4A2F] dark:text-[#F5B301] border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 transition-all hover:scale-105"
                  >
                    <Wand2 size={13} className="text-[#F5B301]" />
                    <span>+ Custom Image Manipulation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddCustomPackage("creative-design")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1D4A2F]/10 dark:bg-white/10 hover:bg-[#1D4A2F]/20 dark:hover:bg-white/20 text-[#1D4A2F] dark:text-[#F5B301] border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 transition-all hover:scale-105"
                  >
                    <Palette size={13} className="text-[#F5B301]" />
                    <span>+ Custom Creative Brand</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddCustomPackage("bundle-solution")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1D4A2F]/10 dark:bg-white/10 hover:bg-[#1D4A2F]/20 dark:hover:bg-white/20 text-[#1D4A2F] dark:text-[#F5B301] border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 transition-all hover:scale-105"
                  >
                    <Sparkles size={13} className="text-[#F5B301]" />
                    <span>+ Custom Bundle Bisnis</span>
                  </button>
                </div>
              </div>

              {/* Collapsible Hero & Pengantar Banner */}
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] overflow-hidden shadow-sm transition-all">
                <button
                  type="button"
                  onClick={() => setIsHeroCollapsed(!isHeroCollapsed)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#F5B301]/15 text-[#F5B301]">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <h4 className="font-display text-sm sm:text-base font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                        Hero &amp; Pengantar Banner Katalog Layanan
                      </h4>
                      <p className="text-xs text-[#5F7067] dark:text-[#7C9487]">
                        {isHeroCollapsed ? "Klik untuk membuka & mengubah teks headline, badge, dan cover" : "Ubah judul utama, deskripsi, foto cover, dan CTA WhatsApp"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301]">
                      {isHeroCollapsed ? "Buka Pengaturan" : "Tutup"}
                    </span>
                    {isHeroCollapsed ? <ChevronDown size={18} className="text-[#F5B301]" /> : <ChevronUp size={18} className="text-[#F5B301]" />}
                  </div>
                </button>

                {!isHeroCollapsed && (
                  <div className="p-5 sm:p-6 border-t border-[#1D4A2F]/10 dark:border-white/10 space-y-4 bg-[#FBFBFA] dark:bg-[#101C15]">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Field label="Badge Pengantar">
                        <input
                          type="text"
                          className={inputCls}
                          value={pricingForm.badge || ""}
                          onChange={(e) => setPricingForm({ ...pricingForm, badge: e.target.value })}
                        />
                      </Field>

                      <Field label="Judul Sorotan Kuning">
                        <input
                          type="text"
                          className={inputCls}
                          value={pricingForm.title_highlight || ""}
                          onChange={(e) => setPricingForm({ ...pricingForm, title_highlight: e.target.value })}
                        />
                      </Field>
                    </div>

                    <Field label="Judul Utama (Lead Title)">
                      <input
                        type="text"
                        className={inputCls}
                        value={pricingForm.title_lead || ""}
                        onChange={(e) => setPricingForm({ ...pricingForm, title_lead: e.target.value })}
                      />
                    </Field>

                    <Field label="Deskripsi Pengantar Layanan">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={pricingForm.desc || ""}
                        onChange={(e) => setPricingForm({ ...pricingForm, desc: e.target.value })}
                      />
                    </Field>

                    <PageMediaField
                      label="Foto Banner / Cover Header Layanan"
                      value={pricingForm.hero_image}
                      onChange={(url) => setPricingForm({ ...pricingForm, hero_image: url })}
                      helper="Foto banner tersimpan di Asset Manager File & Media"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      <Field label="Teks Tombol CTA WhatsApp">
                        <input
                          type="text"
                          className={inputCls}
                          value={pricingForm.cta_whatsapp_text || ""}
                          onChange={(e) => setPricingForm({ ...pricingForm, cta_whatsapp_text: e.target.value })}
                          placeholder="Konsultasi Kebutuhan Desain Gratis"
                        />
                      </Field>

                      <Field label="Link Unduh Proposal / PDF (Opsional)">
                        <input
                          type="text"
                          className={inputCls}
                          value={pricingForm.proposal_url || ""}
                          onChange={(e) => setPricingForm({ ...pricingForm, proposal_url: e.target.value })}
                          placeholder="https://... atau /api/files/..."
                        />
                      </Field>
                    </div>
                  </div>
                )}
              </div>

              {/* Category Filter Tabs & Search Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setPricingCategoryFilter("all")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      pricingCategoryFilter === "all"
                        ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#122418] shadow-xs"
                        : "text-[#5F7067] dark:text-[#A8BCB0] hover:text-[#1A221E] dark:hover:text-white"
                    }`}
                  >
                    Semua ({ (pricingForm.categories || []).reduce((acc, c) => acc + (c.packages?.length || 0), 0) })
                  </button>
                  {(pricingForm.categories || []).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setPricingCategoryFilter(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        pricingCategoryFilter === cat.id
                          ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#122418] shadow-xs"
                          : "text-[#5F7067] dark:text-[#A8BCB0] hover:text-[#1A221E] dark:hover:text-white"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-md bg-black/10 dark:bg-white/10">
                        {cat.packages?.length || 0}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="relative min-w-[200px]">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={packageSearchQuery}
                    onChange={(e) => setPackageSearchQuery(e.target.value)}
                    placeholder="Cari nama paket..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white dark:bg-[#0E1812] outline-none focus:border-[#F5B301]"
                  />
                  {packageSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setPackageSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Main List of Categories & Packages */}
              <div className="space-y-6">
                {(pricingForm.categories || []).map((cat, catIdx) => {
                  if (pricingCategoryFilter !== "all" && pricingCategoryFilter !== cat.id) {
                    return null;
                  }

                  const filteredPackages = (cat.packages || []).filter((p) => {
                    if (!packageSearchQuery) return true;
                    const q = packageSearchQuery.toLowerCase();
                    return (
                      (p.name || "").toLowerCase().includes(q) ||
                      (p.tagline || "").toLowerCase().includes(q) ||
                      (p.price || "").toLowerCase().includes(q) ||
                      (p.badge || "").toLowerCase().includes(q)
                    );
                  });

                  return (
                    <div
                      key={cat.id || catIdx}
                      className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-5 sm:p-6 shadow-sm space-y-4"
                    >
                      {/* Category Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#1D4A2F]/10 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                          <div className="grid h-8 w-8 place-items-center rounded-xl bg-[#F5B301]/20 text-[#F5B301]">
                            {cat.id === "image-manipulation" ? <Wand2 size={16} /> : cat.id === "creative-design" ? <Palette size={16} /> : <Sparkles size={16} />}
                          </div>
                          <div>
                            <h4 className="font-display text-base font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                              {cat.name}
                            </h4>
                            <p className="text-xs text-[#5F7067] dark:text-[#7C9487]">
                              {cat.desc}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAddCustomPackage(cat.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] bg-[#1D4A2F]/10 dark:bg-[#F5B301]/15 hover:bg-[#1D4A2F]/20 dark:hover:bg-[#F5B301]/25 transition-all"
                          >
                            <Plus size={13} />
                            <span>Tambah Paket Custom</span>
                          </button>
                          <span className="text-xs font-mono text-[#F5B301] px-2 py-0.5 rounded bg-black/5 dark:bg-white/5">
                            {cat.packages?.length || 0} Paket
                          </span>
                        </div>
                      </div>

                      {/* Category Editable Meta */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <Field label="Nama Kategori">
                          <input
                            type="text"
                            className={inputCls}
                            value={cat.name || ""}
                            onChange={(e) => {
                              const next = [...(pricingForm.categories || [])];
                              next[catIdx] = { ...next[catIdx], name: e.target.value };
                              setPricingForm({ ...pricingForm, categories: next });
                            }}
                          />
                        </Field>
                        <Field label="Deskripsi Ringkas Kategori">
                          <input
                            type="text"
                            className={inputCls}
                            value={cat.desc || ""}
                            onChange={(e) => {
                              const next = [...(pricingForm.categories || [])];
                              next[catIdx] = { ...next[catIdx], desc: e.target.value };
                              setPricingForm({ ...pricingForm, categories: next });
                            }}
                          />
                        </Field>
                      </div>

                      {/* Package Cards List */}
                      <div className="space-y-3 pt-2">
                        {filteredPackages.length === 0 ? (
                          <div className="text-center py-6 px-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-dashed border-stone-300 dark:border-stone-700">
                            <p className="text-xs text-stone-500">Tidak ada paket yang cocok dengan pencarian.</p>
                          </div>
                        ) : (
                          filteredPackages.map((pkg, origPkgIdx) => {
                            // Find real index in cat.packages
                            const pkgIdx = cat.packages.findIndex((p) => (p.id ? p.id === pkg.id : p.name === pkg.name));
                            const actualIdx = pkgIdx !== -1 ? pkgIdx : origPkgIdx;
                            const isExpanded = expandedPackageKey === `${catIdx}-${actualIdx}`;

                            return (
                              <div
                                key={pkg.id || actualIdx}
                                className={`rounded-2xl transition-all duration-200 border ${
                                  pkg.isPopular
                                    ? "border-[#F5B301] bg-[#FFFDF5] dark:bg-[#132219] shadow-sm"
                                    : isExpanded
                                    ? "border-[#1D4A2F]/30 dark:border-[#F5B301]/40 bg-[#FAF9F5] dark:bg-[#101D16]"
                                    : "border-[#1D4A2F]/15 dark:border-white/10 bg-[#FBFBFA] dark:bg-[#0E1812] hover:border-[#1D4A2F]/30 dark:hover:border-white/20"
                                }`}
                              >
                                {/* Compact Card Header (Click to toggle) */}
                                <div
                                  className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
                                  onClick={() =>
                                    setExpandedPackageKey(isExpanded ? null : `${catIdx}-${actualIdx}`)
                                  }
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span className="font-mono text-xs font-bold text-[#F5B301] w-6 shrink-0">
                                      #{String(actualIdx + 1).padStart(2, "0")}
                                    </span>
                                    
                                    <div className="min-w-0">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <h5 className="font-display text-sm font-bold text-[#1A221E] dark:text-[#F4F6F4] truncate">
                                          {pkg.name || "Nama Paket Kosong"}
                                        </h5>
                                        {pkg.badge && (
                                          <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-[#F5B301] text-[#122418]">
                                            {pkg.badge}
                                          </span>
                                        )}
                                        {pkg.isPopular && !pkg.badge && (
                                          <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-[#F5B301] text-[#122418]">
                                            POPULER
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[11px] text-[#5F7067] dark:text-[#7C9487] truncate max-w-sm sm:max-w-md">
                                        {pkg.tagline || pkg.description || "Tanpa ringkasan"}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-black/5 dark:border-white/5">
                                    <div className="text-left sm:text-right">
                                      <div className="text-xs font-extrabold text-[#1D4A2F] dark:text-[#F5B301]">
                                        {pkg.price || "Update Rate"}
                                      </div>
                                      <div className="text-[10px] text-[#7C9487]">
                                        {pkg.duration || "Fleksibel"} • {(pkg.features || []).length} Fitur
                                      </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                      <button
                                        type="button"
                                        title="Ubah Urutan Naik"
                                        disabled={actualIdx === 0}
                                        onClick={() => handleMovePackage(catIdx, actualIdx, "up")}
                                        className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 dark:hover:text-white disabled:opacity-20 hover:bg-black/5 dark:hover:bg-white/5"
                                      >
                                        <ArrowUp size={13} />
                                      </button>
                                      <button
                                        type="button"
                                        title="Ubah Urutan Turun"
                                        disabled={actualIdx === cat.packages.length - 1}
                                        onClick={() => handleMovePackage(catIdx, actualIdx, "down")}
                                        className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 dark:hover:text-white disabled:opacity-20 hover:bg-black/5 dark:hover:bg-white/5"
                                      >
                                        <ArrowDown size={13} />
                                      </button>
                                      <button
                                        type="button"
                                        title="Duplikat Paket Ini"
                                        onClick={() => handleDuplicatePackage(catIdx, actualIdx)}
                                        className="p-1.5 rounded-lg text-[#1D4A2F] dark:text-[#F5B301] hover:bg-black/5 dark:hover:bg-white/5"
                                      >
                                        <Copy size={13} />
                                      </button>
                                      <button
                                        type="button"
                                        title="Hapus Paket"
                                        onClick={() => handleDeletePackage(catIdx, actualIdx)}
                                        className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                                      >
                                        <Trash2 size={13} />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setExpandedPackageKey(isExpanded ? null : `${catIdx}-${actualIdx}`)
                                        }
                                        className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                                      >
                                        {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                {/* Expanded Form Details */}
                                {isExpanded && (
                                  <div className="p-4 sm:p-5 border-t border-[#1D4A2F]/10 dark:border-white/10 space-y-4 bg-white/50 dark:bg-black/20">
                                    <div className="flex items-center justify-between pb-2 border-b border-black/5 dark:border-white/5">
                                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B301]">
                                        Rincian Detail Paket #{actualIdx + 1}
                                      </span>
                                      <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer text-[#1A221E] dark:text-[#F4F6F4]">
                                        <input
                                          type="checkbox"
                                          checked={Boolean(pkg.isPopular)}
                                          onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "isPopular", e.target.checked)}
                                          className="rounded accent-[#F5B301]"
                                        />
                                        <span>Highlight Populer (Glow Kuning)</span>
                                      </label>
                                    </div>

                                    {/* Grid 1: Basic Info */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                      <div className="sm:col-span-2">
                                        <Field label="Nama Paket Layanan">
                                          <input
                                            type="text"
                                            className={inputCls}
                                            value={pkg.name || ""}
                                            onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "name", e.target.value)}
                                            placeholder="misal: Company Profile Design"
                                          />
                                        </Field>
                                      </div>

                                      <Field label="Label / Badge Khusus">
                                        <input
                                          type="text"
                                          className={inputCls}
                                          value={pkg.badge || ""}
                                          onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "badge", e.target.value)}
                                          placeholder="misal: Terpopuler, Custom"
                                        />
                                      </Field>
                                    </div>

                                    {/* Grid 2: Price & Timeline */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                      <Field label="Harga Investasi (IDR)">
                                        <input
                                          type="text"
                                          className={inputCls}
                                          value={pkg.price || ""}
                                          onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "price", e.target.value)}
                                          placeholder="misal: Update Rate"
                                        />
                                      </Field>

                                      <Field label="Satuan / Periode">
                                        <input
                                          type="text"
                                          className={inputCls}
                                          value={pkg.period || ""}
                                          onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "period", e.target.value)}
                                          placeholder="/ proyek, / paket"
                                        />
                                      </Field>

                                      <Field label="Estimasi Durasi Kerja">
                                        <input
                                          type="text"
                                          className={inputCls}
                                          value={pkg.duration || ""}
                                          onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "duration", e.target.value)}
                                          placeholder="3 — 5 Hari Kerja"
                                        />
                                      </Field>
                                    </div>

                                    {/* Tagline */}
                                    <Field label="Tagline / Ringkasan Penawaran (1 Kalimat Menarik)">
                                      <input
                                        type="text"
                                        className={inputCls}
                                        value={pkg.tagline || ""}
                                        onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "tagline", e.target.value)}
                                        placeholder="Ringkasan singkat memikat klien..."
                                      />
                                    </Field>

                                    {/* Description */}
                                    <Field label="Deskripsi Detail Lengkap Paket">
                                      <textarea
                                        rows={2}
                                        className={inputCls}
                                        value={pkg.description || ""}
                                        onChange={(e) => handleUpdatePackage(catIdx, actualIdx, "description", e.target.value)}
                                        placeholder="Jelaskan secara mendalam nilai dan hasil yang akan didapatkan klien..."
                                      />
                                    </Field>

                                    {/* Features & Deliverables Section */}
                                    <div className="space-y-2 pt-1">
                                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                        <span className="text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                                          Fitur &amp; Deliverables Paket (1 baris per item):
                                        </span>
                                        <span className="text-[11px] text-[#7C9487]">
                                          {(pkg.features || []).length} item checklist
                                        </span>
                                      </div>

                                      {/* Quick Preset Buttons for common deliverables */}
                                      <div className="flex flex-wrap items-center gap-1.5 py-1">
                                        <span className="text-[10px] uppercase font-bold text-stone-500 mr-1">
                                          + Tambah Cepat:
                                        </span>
                                        {[
                                          "Master File Asli (PSD/AI)",
                                          "Lisensi Komersial Lengkap",
                                          "Siap Cetak 300 DPI (CMYK)",
                                          "3D Mockup Realistis",
                                          "Revisi Minor Unlimited",
                                          "Export PNG/JPG/WebP",
                                          "Brand Guidelines PDF"
                                        ].map((preset, prIdx) => (
                                          <button
                                            key={prIdx}
                                            type="button"
                                            onClick={() => handleAppendDeliverable(catIdx, actualIdx, preset)}
                                            className="px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-[#1D4A2F]/10 dark:bg-white/10 hover:bg-[#F5B301]/20 hover:text-[#122418] dark:hover:text-[#F5B301] transition-all"
                                          >
                                            + {preset}
                                          </button>
                                        ))}
                                      </div>

                                      <textarea
                                        rows={4}
                                        className={inputCls}
                                        value={(pkg.features || []).join("\n")}
                                        onChange={(e) => handleUpdatePackageFeatures(catIdx, actualIdx, e.target.value)}
                                        placeholder="Ketik deliverables, pisahkan dengan baris baru..."
                                      />

                                      {/* Active deliverables chips */}
                                      <div className="flex flex-wrap gap-1.5 pt-1">
                                        {(pkg.features || []).map((feat, fIdx) => (
                                          <span
                                            key={fIdx}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] bg-[#1D4A2F]/5 dark:bg-white/5 border border-[#1D4A2F]/10 dark:border-white/10 text-[#2A3831] dark:text-[#D1DCD6]"
                                          >
                                            <CheckCircle2 size={11} className="text-[#F5B301]" />
                                            <span>{feat}</span>
                                            <button
                                              type="button"
                                              onClick={() => handleRemoveDeliverable(catIdx, actualIdx, fIdx)}
                                              className="ml-1 text-stone-400 hover:text-red-500"
                                            >
                                              <X size={10} />
                                            </button>
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Action Footers inside expanded card */}
                                    <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/5">
                                      <button
                                        type="button"
                                        onClick={() => handleDeletePackage(catIdx, actualIdx)}
                                        className="inline-flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400 hover:underline"
                                      >
                                        <Trash2 size={12} /> Hapus Paket Ini
                                      </button>

                                      <div className="flex items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={() => handleDuplicatePackage(catIdx, actualIdx)}
                                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-black/5 dark:bg-white/5 hover:bg-black/10 text-stone-700 dark:text-stone-300"
                                        >
                                          <Copy size={12} /> Duplikat
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setExpandedPackageKey(null)}
                                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#122418]"
                                        >
                                          Selesai &amp; Tutup
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Bottom Add Custom Package button for this category */}
                      <button
                        type="button"
                        onClick={() => handleAddCustomPackage(cat.id)}
                        className="w-full py-3 rounded-2xl border-2 border-dashed border-[#1D4A2F]/20 dark:border-[#F5B301]/30 hover:border-[#F5B301] dark:hover:border-[#F5B301] bg-[#1D4A2F]/5 dark:bg-[#F5B301]/5 text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] flex items-center justify-center gap-2 transition-all hover:scale-[1.005]"
                      >
                        <Plus size={15} />
                        <span>+ Tambah Paket Custom ke {cat.name}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* TAB 2: MOTION & ADS FORM                   */}
          {/* ========================================== */}
          {activeSubTab === "motion" && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <Flame size={18} className="text-[#F5B301]" />
                  <span>Banner &amp; Hero Halaman Motion &amp; Ads</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Badge Hero">
                    <input
                      type="text"
                      className={inputCls}
                      value={motionForm.badge || ""}
                      onChange={(e) => setMotionForm({ ...motionForm, badge: e.target.value })}
                    />
                  </Field>

                  <Field label="Teks Tombol CTA">
                    <input
                      type="text"
                      className={inputCls}
                      value={motionForm.cta_text || ""}
                      onChange={(e) => setMotionForm({ ...motionForm, cta_text: e.target.value })}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Judul Utama">
                    <input
                      type="text"
                      className={inputCls}
                      value={motionForm.title_lead || ""}
                      onChange={(e) => setMotionForm({ ...motionForm, title_lead: e.target.value })}
                    />
                  </Field>

                  <Field label="Judul Sorotan (Aksen Kuning)">
                    <input
                      type="text"
                      className={inputCls}
                      value={motionForm.title_highlight || ""}
                      onChange={(e) => setMotionForm({ ...motionForm, title_highlight: e.target.value })}
                    />
                  </Field>
                </div>

                <Field label="Deskripsi Hero Motion & Ads">
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={motionForm.desc || ""}
                    onChange={(e) => setMotionForm({ ...motionForm, desc: e.target.value })}
                  />
                </Field>

                <PageMediaField
                  label="Foto Poster / Banner Cover Video Ads"
                  value={motionForm.hero_image}
                  onChange={(url) => setMotionForm({ ...motionForm, hero_image: url })}
                  helper="Foto cover atau poster showreel tersimpan di Asset Manager"
                />

                <Field label="Link URL Tombol CTA (WhatsApp / Pesan)">
                  <input
                    type="text"
                    className={inputCls}
                    value={motionForm.cta_link || ""}
                    onChange={(e) => setMotionForm({ ...motionForm, cta_link: e.target.value })}
                    placeholder="https://wa.me/6283188412473?text=Halo%20Studio"
                  />
                </Field>
              </div>

              {/* 4 Format Cards */}
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                  Format Layanan Video &amp; Motion Ads
                </h3>

                <div className="space-y-4">
                  {(motionForm.services || []).map((srv, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-alt text-[11px] font-bold uppercase text-[#F5B301]">
                          Format 0{idx + 1}: {srv.title}
                        </span>
                      </div>

                      <Field label="Judul Format Layanan">
                        <input
                          type="text"
                          className={inputCls}
                          value={srv.title || ""}
                          onChange={(e) => handleUpdateService(idx, "title", e.target.value)}
                        />
                      </Field>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Platform Target">
                          <input
                            type="text"
                            className={inputCls}
                            value={srv.platform || ""}
                            onChange={(e) => handleUpdateService(idx, "platform", e.target.value)}
                          />
                        </Field>
                        <Field label="Statistik / Highlight">
                          <input
                            type="text"
                            className={inputCls}
                            value={srv.stat || ""}
                            onChange={(e) => handleUpdateService(idx, "stat", e.target.value)}
                          />
                        </Field>
                      </div>

                      <Field label="Deskripsi Detail">
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={srv.desc || ""}
                          onChange={(e) => handleUpdateService(idx, "desc", e.target.value)}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* TAB 3: METHODOLOGY FORM                    */}
          {/* ========================================== */}
          {activeSubTab === "methodology" && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <Workflow size={18} className="text-[#F5B301]" />
                  <span>Header Metodologi Kerja 4 Fase</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Badge Header">
                    <input
                      type="text"
                      className={inputCls}
                      value={methodologyForm.badge || ""}
                      onChange={(e) => setMethodologyForm({ ...methodologyForm, badge: e.target.value })}
                    />
                  </Field>

                  <Field label="Judul Metodologi">
                    <input
                      type="text"
                      className={inputCls}
                      value={methodologyForm.title || ""}
                      onChange={(e) => setMethodologyForm({ ...methodologyForm, title: e.target.value })}
                    />
                  </Field>
                </div>

                <Field label="Deskripsi Alur Kerja">
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={methodologyForm.desc || ""}
                    onChange={(e) => setMethodologyForm({ ...methodologyForm, desc: e.target.value })}
                  />
                </Field>

                <PageMediaField
                  label="Diagram / Gambar Infografis Alur Kerja (Opsional)"
                  value={methodologyForm.hero_image}
                  onChange={(url) => setMethodologyForm({ ...methodologyForm, hero_image: url })}
                  helper="Gambar alur kerja terintegrasi di Asset Manager"
                />
              </div>

              {/* 4 Steps */}
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                  Daftar 4 Tahapan Kerja Eksekusi
                </h3>

                <div className="space-y-4">
                  {(methodologyForm.steps || []).map((st, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-alt text-[11px] font-bold uppercase text-[#F5B301]">
                          Fase {st.step || `0${idx + 1}`}: {st.title}
                        </span>
                        <span className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                          {st.duration}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Judul Fase">
                          <input
                            type="text"
                            className={inputCls}
                            value={st.title || ""}
                            onChange={(e) => handleUpdateStep(idx, "title", e.target.value)}
                          />
                        </Field>
                        <Field label="Subtitle / Kategori">
                          <input
                            type="text"
                            className={inputCls}
                            value={st.subtitle || ""}
                            onChange={(e) => handleUpdateStep(idx, "subtitle", e.target.value)}
                          />
                        </Field>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Durasi / Waktu">
                          <input
                            type="text"
                            className={inputCls}
                            value={st.duration || ""}
                            onChange={(e) => handleUpdateStep(idx, "duration", e.target.value)}
                            placeholder="Hari 1 — 3"
                          />
                        </Field>
                        <Field label="Nomor Urut Step">
                          <input
                            type="text"
                            className={inputCls}
                            value={st.step || ""}
                            onChange={(e) => handleUpdateStep(idx, "step", e.target.value)}
                            placeholder={`0${idx + 1}`}
                          />
                        </Field>
                      </div>

                      <Field label="Deskripsi Tahapan">
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={st.desc || ""}
                          onChange={(e) => handleUpdateStep(idx, "desc", e.target.value)}
                        />
                      </Field>

                      <Field label="Deliverables / Hasil Akhir (1 baris per item)">
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={(st.deliverables || []).join("\n")}
                          onChange={(e) => handleUpdateStepDeliverables(idx, e.target.value)}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* TAB 4: HELP & FAQ FORM                     */}
          {/* ========================================== */}
          {activeSubTab === "help" && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <HelpCircle size={18} className="text-[#F5B301]" />
                  <span>Header Pusat Bantuan &amp; FAQ (/bantuan)</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Badge Header">
                    <input
                      type="text"
                      className={inputCls}
                      value={helpForm.badge || ""}
                      onChange={(e) => setHelpForm({ ...helpForm, badge: e.target.value })}
                    />
                  </Field>

                  <Field label="Judul Halaman Bantuan">
                    <input
                      type="text"
                      className={inputCls}
                      value={helpForm.title || ""}
                      onChange={(e) => setHelpForm({ ...helpForm, title: e.target.value })}
                    />
                  </Field>
                </div>

                <Field label="Deskripsi Pengantar Bantuan">
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={helpForm.desc || ""}
                    onChange={(e) => setHelpForm({ ...helpForm, desc: e.target.value })}
                  />
                </Field>

                <PageMediaField
                  label="Foto Banner Support / Help Desk (Opsional)"
                  value={helpForm.hero_image}
                  onChange={(url) => setHelpForm({ ...helpForm, hero_image: url })}
                  helper="Foto tersimpan di Asset Manager File & Media"
                />

                <Field label="Nomor WhatsApp CS Bantuan (Format: 628xxx)">
                  <input
                    type="text"
                    className={inputCls}
                    value={helpForm.whatsapp_contact || ""}
                    onChange={(e) => setHelpForm({ ...helpForm, whatsapp_contact: e.target.value })}
                    placeholder="6283188412473"
                  />
                </Field>
              </div>

              {/* List FAQ */}
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-[#1D4A2F]/10 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                      Daftar Pertanyaan &amp; Jawaban (FAQ)
                    </h3>
                    <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                      {(helpForm.faqs || []).length} pertanyaan aktif
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddFaq}
                    className="flex items-center gap-1.5 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-4 py-1.5 text-xs font-bold text-white dark:text-[#1D4A2F] hover:scale-105 transition-transform"
                  >
                    <Plus size={14} />
                    <span>Tambah FAQ</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {(helpForm.faqs || []).map((faq, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-alt text-[11px] font-bold uppercase text-[#F5B301]">
                          FAQ #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteFaq(idx)}
                          className="text-red-500 hover:text-red-700 text-xs flex items-center gap-1"
                        >
                          <Trash2 size={13} />
                          <span>Hapus</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <Field label="Pertanyaan">
                            <input
                              type="text"
                              className={inputCls}
                              value={faq.q || ""}
                              onChange={(e) => handleUpdateFaq(idx, "q", e.target.value)}
                            />
                          </Field>
                        </div>
                        <div>
                          <Field label="Kategori Tag">
                            <input
                              type="text"
                              className={inputCls}
                              value={faq.category || ""}
                              onChange={(e) => handleUpdateFaq(idx, "category", e.target.value)}
                              placeholder="Pengerjaan / Revisi"
                            />
                          </Field>
                        </div>
                      </div>

                      <Field label="Jawaban Detail">
                        <textarea
                          rows={3}
                          className={inputCls}
                          value={faq.a || ""}
                          onChange={(e) => handleUpdateFaq(idx, "a", e.target.value)}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* TAB 5: COMMUNITY PAGE FORM                 */}
          {/* ========================================== */}
          {activeSubTab === "community" && (
            <div className="space-y-6">
              {/* Header & Hero Settings */}
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <Users size={18} className="text-[#F5B301]" />
                  <span>Hero &amp; Pengantar Komunitas (/komunitas)</span>
                </h3>

                <Field label="Badge Pengantar Komunitas">
                  <input
                    type="text"
                    className={inputCls}
                    value={communityForm.hero_badge || ""}
                    onChange={(e) => setCommunityForm({ ...communityForm, hero_badge: e.target.value })}
                  />
                </Field>

                <Field label="Judul Utama Komunitas">
                  <input
                    type="text"
                    className={inputCls}
                    value={communityForm.hero_title || ""}
                    onChange={(e) => setCommunityForm({ ...communityForm, hero_title: e.target.value })}
                  />
                </Field>

                <Field label="Subjudul / Deskripsi Komunitas">
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={communityForm.hero_subtitle || ""}
                    onChange={(e) => setCommunityForm({ ...communityForm, hero_subtitle: e.target.value })}
                  />
                </Field>

                <PageMediaField
                  label="Banner / Foto Hero Komunitas (Asset Media Manager)"
                  value={communityForm.hero_image || ""}
                  onChange={(url) => setCommunityForm({ ...communityForm, hero_image: url })}
                  helper="Foto tersimpan di Asset Media Manager dan dapat dipakai di halaman komunitas"
                />
              </div>

              {/* Channel & Links */}
              <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 shadow-sm space-y-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <Sparkles size={18} className="text-[#F5B301]" />
                  <span>Tautan Channel &amp; Media Sosial Komunitas</span>
                </h3>

                <Field label="URL Discord Server Invite" helper="Contoh: https://discord.gg/unforeseen">
                  <input
                    type="text"
                    className={inputCls}
                    value={communityForm.discord_url || ""}
                    onChange={(e) => setCommunityForm({ ...communityForm, discord_url: e.target.value })}
                    placeholder="https://discord.gg/..."
                  />
                </Field>

                <Field label="URL Akun TikTok Komunitas" helper="Contoh: https://www.tiktok.com/@unforeseen.creative">
                  <input
                    type="text"
                    className={inputCls}
                    value={communityForm.tiktok_url || ""}
                    onChange={(e) => setCommunityForm({ ...communityForm, tiktok_url: e.target.value })}
                    placeholder="https://www.tiktok.com/@..."
                  />
                </Field>

                <Field label="Nomor WhatsApp Hub / Kontak Admin" helper="Format: 628xxxx (tanpa tanda + atau spasi)">
                  <input
                    type="text"
                    className={inputCls}
                    value={communityForm.whatsapp_contact || ""}
                    onChange={(e) => setCommunityForm({ ...communityForm, whatsapp_contact: e.target.value })}
                    placeholder="6283188412473"
                  />
                </Field>
              </div>
            </div>
          )}

          {/* Bottom Save Action */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/15 dark:border-[#F5B301]/20">
            <span className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
              Semua teks dan foto tersinkron otomatis ke Asset Manager
            </span>
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-all hover:scale-105 disabled:opacity-60 shadow-md"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: STICKY INTERACTIVE LIVE PREVIEW PANE (5 COLS)                */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 sticky top-24 space-y-4">
          <div className="rounded-3xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white dark:bg-[#14221A] shadow-xl overflow-hidden">
            
            {/* Live Preview Header Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0A160F] border-b border-[#1D4A2F]/30 text-white">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono font-bold tracking-wider text-[#F5B301]">
                  LIVE PREVIEW
                </span>
                <span className="text-[10px] text-gray-400 hidden sm:inline">
                  • {currentPublicUrl}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Device Mode Toggle */}
                <div className="flex items-center bg-[#122418] rounded-lg p-0.5 border border-[#173824]">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("desktop")}
                    title="Pratinjau Layar Desktop"
                    className={`p-1.5 rounded-md transition-colors ${
                      previewDevice === "desktop"
                        ? "bg-[#1D4A2F] text-[#F5B301]"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Monitor size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("mobile")}
                    title="Pratinjau Layar Smartphone (Mobile)"
                    className={`p-1.5 rounded-md transition-colors ${
                      previewDevice === "mobile"
                        ? "bg-[#1D4A2F] text-[#F5B301]"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Smartphone size={14} />
                  </button>
                </div>

                {/* Direct Link to Real Page */}
                <a
                  href={currentPublicUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Buka halaman asli di tab baru"
                  className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#F5B301] text-[#0A160F] hover:bg-[#ffc82e] transition-colors"
                >
                  <span>Buka</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Viewport Simulation Frame */}
            <div className={`p-4 bg-[#09150E] overflow-y-auto max-h-[750px] transition-all ${
              previewDevice === "mobile" ? "max-w-[360px] mx-auto my-3 rounded-2xl border-4 border-[#173824] shadow-2xl" : ""
            }`}>

              {/* ----------------------------------------------------------------- */}
              {/* SUB-TAB 1 PREVIEW: PAKET LAYANAN & HARGA                          */}
              {/* ----------------------------------------------------------------- */}
              {activeSubTab === "pricing" && (
                <div className="space-y-4 text-white text-xs">
                  {/* Hero Box */}
                  <div className="rounded-2xl bg-gradient-to-b from-[#112419] to-[#0A150E] border border-[#173824] p-4 text-center space-y-2 relative overflow-hidden">
                    {pricingForm.hero_image && (
                      <div className="relative h-24 w-full rounded-xl overflow-hidden mb-2 border border-[#1D4A2F]/40">
                        <img
                          src={mediaUrl(pricingForm.hero_image)}
                          alt="Hero cover"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A150E] via-transparent to-transparent" />
                      </div>
                    )}

                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5B301]/10 text-[#F5B301] border border-[#F5B301]/30">
                      {pricingForm.badge || "Katalog Layanan & Investasi Resmi"}
                    </span>

                    <h3 className="font-display font-bold text-sm sm:text-base leading-snug">
                      <span>{pricingForm.title_lead || "Paket Layanan & Investasi"} </span>
                      <span className="text-[#F5B301]">{pricingForm.title_highlight || "Creative & Image Manipulation Design"}</span>
                    </h3>

                    <p className="text-[11px] text-[#A8BCB0] line-clamp-3">
                      {pricingForm.desc}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-2 justify-center">
                      <span className="px-3 py-1.5 rounded-full bg-[#F5B301] text-[#0A150E] font-bold text-[11px] inline-flex items-center gap-1 shadow-sm">
                        <Send size={11} /> {pricingForm.cta_whatsapp_text || "Konsultasi WhatsApp"}
                      </span>
                    </div>
                  </div>

                  {/* Category Pills Navigation Simulation */}
                  <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {(pricingForm.categories || []).map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setPreviewActiveCategory(i)}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all ${
                          previewActiveCategory === i
                            ? "bg-[#F5B301] text-[#0A150E]"
                            : "bg-[#112419] text-[#A8BCB0] hover:text-white border border-[#173824]"
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>

                  {/* Active Category Packages Preview */}
                  {pricingForm.categories?.[previewActiveCategory] && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[11px] px-1">
                        <span className="font-bold text-[#F5B301]">
                          {pricingForm.categories[previewActiveCategory].name}
                        </span>
                        <span className="text-gray-400 text-[10px]">
                          {pricingForm.categories[previewActiveCategory].packages?.length || 0} Paket
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        {(pricingForm.categories[previewActiveCategory].packages || []).map((pkg, pIdx) => (
                          <div
                            key={pIdx}
                            className={`p-3.5 rounded-xl border relative ${
                              pkg.isPopular
                                ? "bg-gradient-to-br from-[#122b1e] to-[#0A170F] border-[#F5B301]/60 shadow-md"
                                : "bg-[#0E1D14] border-[#173824]"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-display font-bold text-xs text-white">
                                  {pkg.name}
                                </h4>
                                <p className="text-[10px] text-[#A8BCB0] line-clamp-1 mt-0.5">
                                  {pkg.tagline}
                                </p>
                              </div>

                              {pkg.isPopular && (
                                <span className="px-2 py-0.5 text-[9px] font-extrabold rounded bg-[#F5B301] text-[#0A160F] shrink-0">
                                  BEST VALUE
                                </span>
                              )}
                            </div>

                            <div className="mt-2 flex items-baseline gap-1">
                              <span className="text-sm font-extrabold text-[#F5B301]">
                                {pkg.price}
                              </span>
                              <span className="text-[10px] text-gray-400">
                                {pkg.period}
                              </span>
                            </div>

                            <div className="text-[10px] text-[#7C9487] flex items-center gap-1 mt-1">
                              <Clock size={10} className="text-[#F5B301]" />
                              <span>{pkg.duration}</span>
                            </div>

                            {/* Features Preview */}
                            <div className="mt-2.5 pt-2 border-t border-[#173824] space-y-1">
                              {(pkg.features || []).slice(0, 3).map((f, fIdx) => (
                                <div key={fIdx} className="flex items-center gap-1.5 text-[10px] text-[#D1DCD6]">
                                  <CheckCircle2 size={11} className="text-[#F5B301] shrink-0" />
                                  <span className="line-clamp-1">{f}</span>
                                </div>
                              ))}
                              {(pkg.features || []).length > 3 && (
                                <span className="text-[9px] text-gray-400 italic block">
                                  +{(pkg.features || []).length - 3} fitur lainnya
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ----------------------------------------------------------------- */}
              {/* SUB-TAB 2 PREVIEW: MOTION & ADS                                   */}
              {/* ----------------------------------------------------------------- */}
              {activeSubTab === "motion" && (
                <div className="space-y-4 text-white text-xs">
                  {/* Hero */}
                  <div className="rounded-2xl bg-gradient-to-b from-[#112419] to-[#0A150E] border border-[#173824] p-4 text-center space-y-2">
                    {motionForm.hero_image && (
                      <div className="relative h-24 w-full rounded-xl overflow-hidden mb-2 border border-[#1D4A2F]/40">
                        <img
                          src={mediaUrl(motionForm.hero_image)}
                          alt="Motion banner"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A150E] via-transparent to-transparent" />
                      </div>
                    )}

                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5B301]/10 text-[#F5B301] border border-[#F5B301]/30">
                      {motionForm.badge || "Studio Motion & Ads"}
                    </span>

                    <h3 className="font-display font-bold text-sm sm:text-base leading-snug">
                      <span>{motionForm.title_lead} </span>
                      <span className="text-[#F5B301]">{motionForm.title_highlight}</span>
                    </h3>

                    <p className="text-[11px] text-[#A8BCB0] line-clamp-3">
                      {motionForm.desc}
                    </p>

                    <div className="pt-2">
                      <span className="px-4 py-1.5 rounded-full bg-[#F5B301] text-[#0A150E] font-bold text-[11px] inline-flex items-center gap-1 shadow-sm">
                        <Flame size={12} /> {motionForm.cta_text || "Pesan Kampanye Iklan"}
                      </span>
                    </div>
                  </div>

                  {/* Format Services Cards */}
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#F5B301] block px-1">
                      Format Layanan ({motionForm.services?.length || 0}):
                    </span>

                    {(motionForm.services || []).map((srv, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#0E1D14] border border-[#173824] space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-white">
                            {srv.title}
                          </span>
                          <span className="text-[9px] px-2 py-0.5 rounded bg-[#1A3324] text-[#F5B301] font-mono">
                            {srv.platform}
                          </span>
                        </div>

                        <p className="text-[10px] text-[#A8BCB0] line-clamp-2">
                          {srv.desc}
                        </p>

                        <div className="text-[10px] font-bold text-[#F5B301] pt-0.5">
                          ★ {srv.stat}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------------- */}
              {/* SUB-TAB 3 PREVIEW: METODOLOGI KERJA STUDIO                         */}
              {/* ----------------------------------------------------------------- */}
              {activeSubTab === "methodology" && (
                <div className="space-y-4 text-white text-xs">
                  {/* Hero */}
                  <div className="rounded-2xl bg-gradient-to-b from-[#112419] to-[#0A150E] border border-[#173824] p-4 text-center space-y-2">
                    {methodologyForm.hero_image && (
                      <div className="relative h-24 w-full rounded-xl overflow-hidden mb-2 border border-[#1D4A2F]/40">
                        <img
                          src={mediaUrl(methodologyForm.hero_image)}
                          alt="Roadmap"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5B301]/10 text-[#F5B301] border border-[#F5B301]/30">
                      {methodologyForm.badge || "Alur Kerja 4 Fase"}
                    </span>

                    <h3 className="font-display font-bold text-sm sm:text-base text-[#F5B301]">
                      {methodologyForm.title}
                    </h3>

                    <p className="text-[11px] text-[#A8BCB0] line-clamp-3">
                      {methodologyForm.desc}
                    </p>
                  </div>

                  {/* 4 Steps Timeline */}
                  <div className="space-y-2.5">
                    {(methodologyForm.steps || []).map((st, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#0E1D14] border border-[#173824] space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#F5B301] text-[#0A160F] font-bold text-[10px]">
                              {st.step || `0${idx + 1}`}
                            </span>
                            <span className="font-bold text-xs text-white">
                              {st.title}
                            </span>
                          </div>
                          <span className="text-[10px] text-[#F5B301] font-mono">
                            {st.duration}
                          </span>
                        </div>

                        <p className="text-[10px] text-[#A8BCB0] line-clamp-2">
                          {st.desc}
                        </p>

                        {st.deliverables && st.deliverables.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {st.deliverables.map((d, dIdx) => (
                              <span
                                key={dIdx}
                                className="px-1.5 py-0.5 rounded text-[9px] bg-[#14291D] text-[#D1DCD6] border border-[#173824]"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------------- */}
              {/* SUB-TAB 4 PREVIEW: HELP & FAQ                                      */}
              {/* ----------------------------------------------------------------- */}
              {activeSubTab === "help" && (
                <div className="space-y-4 text-white text-xs">
                  {/* Hero */}
                  <div className="rounded-2xl bg-gradient-to-b from-[#112419] to-[#0A150E] border border-[#173824] p-4 text-center space-y-2">
                    {helpForm.hero_image && (
                      <div className="relative h-24 w-full rounded-xl overflow-hidden mb-2 border border-[#1D4A2F]/40">
                        <img
                          src={mediaUrl(helpForm.hero_image)}
                          alt="Help hero"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5B301]/10 text-[#F5B301] border border-[#F5B301]/30">
                      {helpForm.badge || "Pusat Bantuan"}
                    </span>

                    <h3 className="font-display font-bold text-sm sm:text-base text-white">
                      {helpForm.title}
                    </h3>

                    <p className="text-[11px] text-[#A8BCB0] line-clamp-3">
                      {helpForm.desc}
                    </p>

                    {helpForm.whatsapp_contact && (
                      <div className="pt-1">
                        <span className="inline-flex items-center gap-1 text-[10px] text-[#F5B301] font-semibold">
                          <Send size={10} /> WhatsApp Support: +{helpForm.whatsapp_contact}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* FAQ Accordion Simulation */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#F5B301] block px-1">
                      Pertanyaan Umum FAQ (Klik untuk Tes):
                    </span>

                    {(helpForm.faqs || []).map((faq, idx) => {
                      const isExpanded = previewExpandedFaq === idx;
                      return (
                        <div
                          key={idx}
                          onClick={() => setPreviewExpandedFaq(isExpanded ? null : idx)}
                          className="p-3 rounded-xl bg-[#0E1D14] border border-[#173824] cursor-pointer hover:border-[#F5B301]/40 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-xs text-white">
                              {faq.q}
                            </span>
                            <ChevronDown
                              size={14}
                              className={`text-[#F5B301] shrink-0 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </div>

                          {isExpanded && (
                            <p className="text-[11px] text-[#A8BCB0] mt-2 pt-2 border-t border-[#173824] leading-relaxed">
                              {faq.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------------- */}
              {/* SUB-TAB 5 PREVIEW: KOMUNITAS & SOSIAL MEDIA                       */}
              {/* ----------------------------------------------------------------- */}
              {activeSubTab === "community" && (
                <div className="space-y-4 text-white text-xs">
                  {/* Hero Box */}
                  <div className="rounded-2xl bg-gradient-to-b from-[#112419] to-[#0A150E] border border-[#173824] p-4 text-center space-y-2.5 relative overflow-hidden">
                    {communityForm.hero_image && (
                      <div className="relative h-24 w-full rounded-xl overflow-hidden mb-2 border border-[#1D4A2F]/40">
                        <img
                          src={mediaUrl(communityForm.hero_image)}
                          alt="Hero Community"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A150E] via-transparent to-transparent" />
                      </div>
                    )}

                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5B301]/10 text-[#F5B301] border border-[#F5B301]/30">
                      {communityForm.hero_badge || "KOMUNITAS KREATIF & VISUAL TERPERCAYA"}
                    </span>

                    <h3 className="font-display font-bold text-sm sm:text-base text-white leading-snug">
                      {communityForm.hero_title || "Bergabung & Bertumbuh Bersama Komunitas yang Dipercaya"}
                    </h3>

                    <p className="text-[11px] text-[#A8BCB0] line-clamp-3 leading-relaxed">
                      {communityForm.hero_subtitle}
                    </p>

                    {/* Direct Community Action Buttons */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                      {communityForm.discord_url && (
                        <a
                          href={communityForm.discord_url}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#5865F2] text-white font-bold text-[11px] inline-flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <span>Discord Server</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                      {communityForm.tiktok_url && (
                        <a
                          href={communityForm.tiktok_url}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-black text-white border border-white/20 font-bold text-[11px] inline-flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <span>Follow TikTok</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                      {communityForm.whatsapp_contact && (
                        <span className="px-3 py-1.5 rounded-lg bg-[#2BB36A] text-white font-bold text-[11px] inline-flex items-center justify-center gap-1 shadow-sm">
                          <Send size={11} /> WhatsApp Hub
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Brand Partners Badge Simulation */}
                  <div className="p-3 rounded-xl bg-[#0E1D14] border border-[#173824] space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5B301] block">
                      Didukung oleh Brand Mitra:
                    </span>
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                      <div className="p-2 rounded-lg bg-[#142E1F] border border-[#1D4A2F]/40 font-bold text-white">Adobe Creative</div>
                      <div className="p-2 rounded-lg bg-[#142E1F] border border-[#1D4A2F]/40 font-bold text-white">Sony Cinema</div>
                      <div className="p-2 rounded-lg bg-[#142E1F] border border-[#1D4A2F]/40 font-bold text-white">DJI Aerial 4K</div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Live Preview Footer Indicator */}
            <div className="p-3 bg-[#0A160F] border-t border-[#1D4A2F]/30 text-center">
              <span className="text-[10px] font-mono text-gray-400">
                Pratinjau otomatis tersinkron saat Anda mengetik atau memilih foto
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
