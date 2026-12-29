import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Upload, 
  FolderSync, 
  Save, 
  Sliders, 
  Sparkles, 
  CheckCircle2, 
  ArrowUp, 
  ArrowDown, 
  X, 
  Loader2, 
  Palette,
  ExternalLink,
  Layers,
  Image as ImageIcon,
  Copy,
  RotateCcw,
  Flame,
  Zap,
  Clock,
  Star,
  Gift,
  Tag,
  ShieldCheck,
  Eye,
  SlidersHorizontal,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { adminHttp } from "@/pages/Admin";
import { API, useSite } from "@/context/SiteContext";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import { GRADIENT_THEMES, HIGHLIGHT_STYLES, CTA_STYLES } from "@/components/portfolio/PromoBannerSlider";

const inputCls =
  "w-full rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#F5B301] focus:ring-2 focus:ring-[#F5B301]/20";

const Field = ({ label, helper, children }) => (
  <label className="block">
    <div className="flex items-center justify-between mb-1.5">
      <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
        {label}
      </span>
      {helper && <span className="text-[11px] text-[#A8BCB0] italic">{helper}</span>}
    </div>
    {children}
  </label>
);

const GRADIENT_PRESETS = [
  { id: "magenta-blue", name: "Magenta to Royal Blue (Standar)", class: "from-[#FF007A] via-[#8A00E6] to-[#0055FE]" },
  { id: "emerald-gold", name: "Emerald Studio to Gold", class: "from-[#081F13] via-[#143B25] to-[#D49B00]" },
  { id: "purple-cyan", name: "Cyber Purple to Cyan", class: "from-[#2A0845] via-[#6441A5] to-[#00B4D8]" },
  { id: "sunset-fire", name: "Sunset Crimson to Amber", class: "from-[#D90429] via-[#EF233C] to-[#FF9F1C]" },
  { id: "dark-gold", name: "Dark Luxury Black to Gold", class: "from-[#0A120D] via-[#152B1E] to-[#B8860B]" },
  { id: "ocean-blue", name: "Deep Ocean to Sky", class: "from-[#03045E] via-[#0077B6] to-[#00B4D8]" },
  { id: "neon-mint", name: "Midnight Black to Neon Mint", class: "from-[#051610] via-[#0D3822] to-[#10B981]" },
  { id: "hologram-pink", name: "Holographic Cyber Pink", class: "from-[#4A0E4E] via-[#8B008B] to-[#FF1493]" },
  { id: "crimson-gold", name: "Royal Crimson & Gold", class: "from-[#3A0007] via-[#7F0909] to-[#F5B301]" },
  { id: "carbon-slate", name: "Monochrome Carbon & Silver", class: "from-[#111827] via-[#1F2937] to-[#4B5563]" },
  { id: "aurora-borealis", name: "Aurora Forest Borealis", class: "from-[#051F20] via-[#0B3C5D] to-[#14532D]" },
  { id: "cyber-sunset", name: "Cyber Sunset Neon", class: "from-[#3B0066] via-[#7B1173] to-[#FF5E7E]" },
  { id: "luxury-emerald", name: "Deep Luxury Emerald Black", class: "from-[#020D08] via-[#072417] to-[#0D5C3A]" },
  { id: "electric-violet", name: "Electric Deep Violet", class: "from-[#240046] via-[#5A189A] to-[#9D4EDD]" },
];

const DEFAULT_BANNER = {
  title: "Creative Agency & Ads",
  highlight: "PASTI MEMIKAT!",
  highlightStyle: "cyan-blue",
  badge: "Khusus untuk kamu",
  badgeIcon: "Sparkles",
  tag: "GB",
  priceLabel: "Mulai dari",
  priceValue: "Update Rate",
  subtitle: "Kembangkan brand dan konversi bisnismu dengan visual berdaya pikat tinggi.",
  ctaText: "Beli sekarang",
  ctaLink: "",
  ctaStyle: "gradient-blue",
  secondaryCtaText: "",
  secondaryCtaLink: "",
  expiryText: "",
  bgType: "gradient",
  gradientTheme: "magenta-blue",
  customGradientFrom: "#081F13",
  customGradientVia: "#143B25",
  customGradientTo: "#D49B00",
  customGradientDirection: "135deg",
  solidBgColor: "#091B11",
  bgImageUrl: "",
  bgOverlayOpacity: 55,
  bgOverlayColor: "#000000",
  showPattern: true,
  patternType: "dots",
  patternOpacity: 15,
  layout: "split",
  type: "custom",
  imageUrl: "",
  isActive: true
};

export default function BannersTab({ onSaved, registerSaveAction }) {
  const { data, mediaUrl, refresh, updateData, waLink } = useSite();
  const [banners, setBanners] = useState([]);
  const [settings, setSettings] = useState({
    enabled: true,
    autoPlay: true,
    interval: 4500,
    showArrows: true,
    showDots: true,
    showProgressBar: true,
    showCounter: true,
    bannerHeight: "standard",
    borderRadius: "standard",
    pauseOnHover: true,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [currentEdit, setCurrentEdit] = useState(null);
  const [saving, setSaving] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerTarget, setPickerTarget] = useState("imageUrl");
  const [uploading, setUploading] = useState(false);
  const isInitializedRef = useRef(false);

  // Sync state once from site context
  useEffect(() => {
    if (!isInitializedRef.current && data) {
      isInitializedRef.current = true;
      if (Array.isArray(data.banners)) {
        setBanners(data.banners);
      }
      if (data.bannerSettings) {
        setSettings((prev) => ({ ...prev, ...data.bannerSettings }));
      }
    }
  }, [data]);

  const bannersRef = useRef(banners);
  bannersRef.current = banners;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  // Save all banners and slider settings to backend
  const saveAll = async (newBanners, newSettings) => {
    setSaving(true);
    const bToSave = newBanners !== undefined ? newBanners : bannersRef.current;
    const sToSave = newSettings !== undefined ? newSettings : settingsRef.current;

    try {
      const res = await adminHttp.put(`${API}/banners`, {
        banners: bToSave,
        bannerSettings: sToSave,
      });

      if (res.data) {
        if (Array.isArray(res.data.banners)) setBanners(res.data.banners);
        if (res.data.bannerSettings) setSettings(res.data.bannerSettings);
        if (updateData) {
          updateData({
            banners: res.data.banners || bToSave,
            bannerSettings: res.data.bannerSettings || sToSave,
          });
        }
      }

      toast.success("Pengaturan banner promo & slider berhasil disimpan!");
      if (onSaved) onSaved();
      else if (refresh) refresh();
      return true;
    } catch (err) {
      console.error("Save banners error:", err);
      toast.error(err.response?.data?.detail || err.message || "Gagal menyimpan data banner");
      throw err;
    } finally {
      setSaving(false);
    }
  };

  const saveAllRef = useRef(saveAll);
  saveAllRef.current = saveAll;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => saveAllRef.current());
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  // Open modal to add new banner
  const handleAddNew = () => {
    setCurrentEdit({
      ...DEFAULT_BANNER,
      id: `banner-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      order: banners.length + 1,
    });
    setIsEditing(true);
  };

  // Open modal to edit existing banner
  const handleEdit = (banner) => {
    setCurrentEdit({
      ...DEFAULT_BANNER,
      ...banner,
    });
    setIsEditing(true);
  };

  // Duplicate existing banner
  const handleDuplicate = async (banner) => {
    const duplicated = {
      ...DEFAULT_BANNER,
      ...banner,
      id: `banner-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      title: `${banner.title || "Banner"} (Salinan)`,
      order: banners.length + 1,
    };
    const updated = [...banners, duplicated];
    setBanners(updated);
    await saveAll(updated, settings);
    toast.success("Banner berhasil disalin!");
  };

  // Delete banner
  const handleDelete = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus banner ini?")) return;
    const updated = banners.filter((b) => b.id !== id);
    setBanners(updated);
    await saveAll(updated, settings);
  };

  // Toggle active banner
  const handleToggleActive = async (id) => {
    const updated = banners.map((b) => (b.id === id ? { ...b, isActive: b.isActive === false } : b));
    setBanners(updated);
    await saveAll(updated, settings);
  };

  // Move banner up / down
  const handleMove = async (index, direction) => {
    const newIdx = index + direction;
    if (newIdx < 0 || newIdx >= banners.length) return;
    const updated = [...banners];
    const temp = updated[index];
    updated[index] = updated[newIdx];
    updated[newIdx] = temp;
    const reordered = updated.map((item, idx) => ({ ...item, order: idx + 1 }));
    setBanners(reordered);
    await saveAll(reordered, settings);
  };

  // Save currently edited banner in modal
  const handleSaveModal = async () => {
    if (!currentEdit) return;
    let updated;
    const exists = banners.some((b) => b.id === currentEdit.id);
    if (exists) {
      updated = banners.map((b) => (b.id === currentEdit.id ? currentEdit : b));
    } else {
      updated = [...banners, currentEdit];
    }
    setBanners(updated);
    setIsEditing(false);
    setCurrentEdit(null);
    await saveAll(updated, settings);
  };

  // Direct file upload for banner
  const handleDirectUpload = async (e, targetField = "imageUrl") => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await adminHttp.post(`${API}/upload`, fd);
      if (currentEdit) {
        setCurrentEdit((prev) => ({ ...prev, [targetField]: res.data.url }));
      }
      toast.success("Berkas gambar berhasil diunggah!");
    } catch {
      toast.error("Gagal mengunggah berkas gambar");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Helper for live preview in modal
  const resolvePreviewBg = (b) => {
    if (!b) return {};
    const bgType = b.bgType || "gradient";
    if (bgType === "custom_gradient") {
      const direction = b.customGradientDirection || "135deg";
      const from = b.customGradientFrom || "#081F13";
      const via = b.customGradientVia ? `${b.customGradientVia}, ` : "";
      const to = b.customGradientTo || "#F5B301";
      return { background: `linear-gradient(${direction}, ${from}, ${via}${to})` };
    }
    if (bgType === "solid") {
      return { backgroundColor: b.solidBgColor || "#091B11" };
    }
    if (bgType === "image_bg" && b.bgImageUrl) {
      return {
        backgroundImage: `url(${mediaUrl(b.bgImageUrl) || b.bgImageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    }
    if (bgType === "mesh_glow") {
      return {
        backgroundColor: "#060F0A",
        backgroundImage: `radial-gradient(at 0% 0%, #153E26 0px, transparent 50%), radial-gradient(at 100% 100%, #8A5A00 0px, transparent 50%)`,
      };
    }
    return {};
  };

  // Badge icon helper for preview
  const renderBadgeIcon = (iconName) => {
    if (iconName === "Flame") return <Flame size={12} className="text-[#FF4500]" />;
    if (iconName === "Zap") return <Zap size={12} className="text-[#F5B301]" />;
    if (iconName === "Clock") return <Clock size={12} className="text-[#00D2FF]" />;
    if (iconName === "Star") return <Star size={12} className="text-[#F5B301] fill-[#F5B301]" />;
    if (iconName === "Gift") return <Gift size={12} className="text-[#EC4899]" />;
    if (iconName === "Tag") return <Tag size={12} className="text-[#10B981]" />;
    if (iconName === "ShieldCheck") return <ShieldCheck size={12} className="text-[#10B981]" />;
    return <Sparkles size={12} className="text-[#F5B301]" />;
  };

  return (
    <div className="space-y-8" data-testid="banners-tab-content">
      
      {/* ========================================================================= */}
      {/* 1. SLIDER SETTINGS CARD                                                   */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1D4A2F]/10 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <Sliders size={20} className="text-[#F5B301]" />
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                Pengaturan Banner Promo &amp; Slider Otomatis
              </h3>
            </div>
            <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] mt-1">
              Banner tampil di atas bagian Creative Agency dengan sudut melengkung halus (radius) dan hampir memenuhi layar (hampir full).
            </p>
          </div>
          <button
            type="button"
            data-testid="admin-save-banner-settings-btn"
            onClick={() => saveAll()}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-6 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-all hover:scale-105 disabled:opacity-60 shadow-md shrink-0 cursor-pointer"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            <span>Simpan Pengaturan</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pt-6">
          {/* Toggle Banner Aktif */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-[#1A221E] dark:text-[#F4F6F4]">Tampilkan Banner</p>
              <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">On / Off di website</p>
            </div>
            <input
              type="checkbox"
              data-testid="banner-enable-toggle"
              checked={settings.enabled !== false}
              onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
              className="w-5 h-5 accent-[#F5B301] cursor-pointer"
            />
          </div>

          {/* Toggle Auto-Play */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-[#1A221E] dark:text-[#F4F6F4]">Auto Swipe</p>
              <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">Geser slide otomatis</p>
            </div>
            <input
              type="checkbox"
              data-testid="banner-autoplay-toggle"
              checked={settings.autoPlay !== false}
              onChange={(e) => setSettings({ ...settings, autoPlay: e.target.checked })}
              className="w-5 h-5 accent-[#F5B301] cursor-pointer"
            />
          </div>

          {/* Pause on Hover */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-[#1A221E] dark:text-[#F4F6F4]">Pause Saat Disorot</p>
              <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">Jeda saat mouse hover</p>
            </div>
            <input
              type="checkbox"
              checked={settings.pauseOnHover !== false}
              onChange={(e) => setSettings({ ...settings, pauseOnHover: e.target.checked })}
              className="w-5 h-5 accent-[#F5B301] cursor-pointer"
            />
          </div>

          {/* Interval Swipe */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
            <Field label="Durasi Slide">
              <select
                className={inputCls}
                value={settings.interval || 4500}
                onChange={(e) => setSettings({ ...settings, interval: Number(e.target.value) })}
              >
                <option value={3000}>3 Detik (Cepat)</option>
                <option value={4500}>4.5 Detik (Ideal Rekomendasi)</option>
                <option value={6000}>6 Detik (Santai)</option>
                <option value={8000}>8 Detik (Lambat)</option>
              </select>
            </Field>
          </div>

          {/* Ketinggian Banner */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
            <Field label="Tinggi Banner">
              <select
                className={inputCls}
                value={settings.bannerHeight || "standard"}
                onChange={(e) => setSettings({ ...settings, bannerHeight: e.target.value })}
              >
                <option value="compact">Ringkas (220px - 260px)</option>
                <option value="standard">Standar Ideal (260px - 320px)</option>
                <option value="hero">Hero Luas (320px - 400px)</option>
              </select>
            </Field>
          </div>

          {/* Lengkungan Sudut / Radius */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
            <Field label="Sudut Melengkung (Radius)">
              <select
                className={inputCls}
                value={settings.borderRadius || "standard"}
                onChange={(e) => setSettings({ ...settings, borderRadius: e.target.value })}
              >
                <option value="subtle">Sedang (16px / rounded-2xl)</option>
                <option value="standard">Halus Elegan (24px - 36px / rounded-3xl)</option>
                <option value="extra">Ekstra Melengkung (36px - 42px)</option>
              </select>
            </Field>
          </div>

          {/* Toggle Arrows & Dots */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-2.5">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold">Tombol Panah &lt; &gt;</span>
              <input
                type="checkbox"
                checked={settings.showArrows !== false}
                onChange={(e) => setSettings({ ...settings, showArrows: e.target.checked })}
                className="w-4 h-4 accent-[#F5B301] cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold">Titik Indikator Paginate</span>
              <input
                type="checkbox"
                checked={settings.showDots !== false}
                onChange={(e) => setSettings({ ...settings, showDots: e.target.checked })}
                className="w-4 h-4 accent-[#F5B301] cursor-pointer"
              />
            </label>
          </div>

          {/* Toggle Progress Bar & Counter */}
          <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-2.5">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold">Garis Waktu (Progress Bar)</span>
              <input
                type="checkbox"
                checked={settings.showProgressBar !== false}
                onChange={(e) => setSettings({ ...settings, showProgressBar: e.target.checked })}
                className="w-4 h-4 accent-[#F5B301] cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold">Angka Slide (01 / 03)</span>
              <input
                type="checkbox"
                checked={settings.showCounter !== false}
                onChange={(e) => setSettings({ ...settings, showCounter: e.target.checked })}
                className="w-4 h-4 accent-[#F5B301] cursor-pointer"
              />
            </label>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. DAFTAR BANNER AKTIF & MANAJEMEN                                        */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1D4A2F]/10 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-[#F5B301]" />
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                Daftar Slide Banner ({banners.length})
              </h3>
            </div>
            <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] mt-1">
              Tambahkan slide banner promosi, atur gaya background (gradien, solid, gambar, atau mesh), kustomisasi highlight 3D, dan atur urutan swipe.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="admin-add-banner-btn"
              onClick={handleAddNew}
              className="flex items-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-all hover:scale-105 shadow-md cursor-pointer"
            >
              <Plus size={16} />
              <span>Tambah Banner Baru</span>
            </button>
          </div>
        </div>

        {banners.length === 0 ? (
          <div className="text-center py-16 text-[#7C8C85] dark:text-[#7C9487] space-y-3">
            <ImageIcon size={48} className="mx-auto text-gray-400" />
            <p className="font-semibold text-sm">Belum ada slide banner yang dibuat</p>
            <button
              type="button"
              onClick={handleAddNew}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5B301] hover:underline cursor-pointer"
            >
              + Klik di sini untuk membuat banner pertama
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 pt-6">
            {banners.map((b, index) => {
              const bgType = b.bgType || "gradient";
              const gradPreset = GRADIENT_PRESETS.find((g) => g.id === b.gradientTheme);
              const gradClass = gradPreset ? gradPreset.class : GRADIENT_PRESETS[0].class;
              const cardBgStyle = resolvePreviewBg(b);

              return (
                <div
                  key={b.id || index}
                  data-testid={`admin-banner-card-${index}`}
                  className={`rounded-2xl border ${
                    b.isActive !== false
                      ? "border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-[#F9F8F3] dark:bg-[#0E1812]"
                      : "border-gray-300 dark:border-gray-800 bg-gray-100 dark:bg-black/30 opacity-60"
                  } p-5 transition-all shadow-sm`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    
                    {/* MINI PREVIEW */}
                    <div className="w-full lg:w-3/5">
                      <div 
                        style={cardBgStyle}
                        className={`w-full rounded-2xl ${
                          bgType === "gradient" ? `bg-gradient-to-r ${gradClass}` : ""
                        } p-4 sm:p-5 text-white relative overflow-hidden shadow-md min-h-[140px] flex items-center`}
                      >
                        {/* Background Overlay if image_bg */}
                        {bgType === "image_bg" && (
                          <div 
                            className="absolute inset-0 pointer-events-none" 
                            style={{ 
                              backgroundColor: b.bgOverlayColor || "#000000",
                              opacity: (b.bgOverlayOpacity ?? 55) / 100 
                            }} 
                          />
                        )}

                        {/* Full Image Banner Preview */}
                        {b.type === "image" && b.imageUrl ? (
                          <div className="w-full h-28 rounded-xl overflow-hidden relative z-10">
                            <img 
                              src={mediaUrl(b.imageUrl) || b.imageUrl} 
                              alt={b.title} 
                              className="w-full h-full object-cover" 
                            />
                          </div>
                        ) : (
                          <div className="w-full flex items-center justify-between gap-4 relative z-10">
                            <div className="space-y-1.5 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                {b.badge && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 border border-white/20">
                                    {renderBadgeIcon(b.badgeIcon)}
                                    {b.badge}
                                  </span>
                                )}
                                {b.tag && (
                                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-black/40 text-[#F5B301]">
                                    {b.tag}
                                  </span>
                                )}
                                {b.expiryText && (
                                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-red-600 text-white animate-pulse">
                                    {b.expiryText}
                                  </span>
                                )}
                              </div>
                              <p className="font-display font-black text-lg text-white leading-tight">
                                {b.title || "Creative Agency"}
                              </p>
                              {b.highlight && (
                                <div className="inline-block px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-[#00D2FF] to-[#0066FF] text-[11px] font-black uppercase text-white shadow-sm">
                                  {b.highlight}
                                </div>
                              )}
                              <p className="text-[11px] text-white/80 line-clamp-1">{b.subtitle}</p>
                            </div>

                            {/* Right Mockup Graphic or Image */}
                            <div className="shrink-0 hidden sm:flex items-center justify-center">
                              {b.imageUrl ? (
                                <img 
                                  src={mediaUrl(b.imageUrl) || b.imageUrl} 
                                  alt={b.title} 
                                  className="h-20 w-auto rounded-lg object-contain shadow-md" 
                                />
                              ) : (
                                <div className="w-20 h-16 rounded-xl bg-blue-600/80 border border-white/40 flex flex-col items-center justify-center text-center p-1 text-[9px] shadow-lg">
                                  <span className="text-white/70 font-semibold">{b.priceLabel || "Mulai"}</span>
                                  <span className="text-white font-black text-xs truncate max-w-full px-1">{b.priceValue || "Update Rate"}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Small Info Pills under card */}
                      <div className="flex items-center gap-2 mt-2 text-[11px] text-[#7C8C85] dark:text-[#7C9487]">
                        <span className="font-medium">Tipe: <b className="text-[#1A221E] dark:text-[#F4F6F4]">{b.type === "image" ? "Poster Penuh" : "Desain Teks & 3D"}</b></span>
                        <span>•</span>
                        <span className="font-medium">Latar: <b className="text-[#1A221E] dark:text-[#F4F6F4]">{bgType}</b></span>
                        {b.ctaText && (
                          <>
                            <span>•</span>
                            <span className="font-medium">CTA: <b className="text-[#1A221E] dark:text-[#F4F6F4]">{b.ctaText}</b></span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* ACTIONS & CONTROLS */}
                    <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5 w-full lg:w-2/5">
                      {/* Active toggle */}
                      <button
                        type="button"
                        onClick={() => handleToggleActive(b.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          b.isActive !== false
                            ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                            : "bg-gray-400/20 text-gray-500 border border-gray-400/30"
                        }`}
                      >
                        {b.isActive !== false ? "● Aktif di Website" : "○ Disembunyikan"}
                      </button>

                      {/* Order buttons */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => handleMove(index, -1)}
                          className="p-2 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/15 dark:border-white/10 hover:text-[#F5B301] disabled:opacity-30 cursor-pointer"
                          title="Geser ke Atas"
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          type="button"
                          disabled={index === banners.length - 1}
                          onClick={() => handleMove(index, 1)}
                          className="p-2 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/15 dark:border-white/10 hover:text-[#F5B301] disabled:opacity-30 cursor-pointer"
                          title="Geser ke Bawah"
                        >
                          <ArrowDown size={14} />
                        </button>
                      </div>

                      {/* Duplicate Button */}
                      <button
                        type="button"
                        onClick={() => handleDuplicate(b)}
                        className="p-2 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/15 dark:border-white/10 hover:text-[#F5B301] transition-colors cursor-pointer"
                        title="Salin / Duplikat Banner"
                      >
                        <Copy size={14} />
                      </button>

                      {/* Edit Button */}
                      <button
                        type="button"
                        data-testid={`admin-banner-edit-btn-${index}`}
                        onClick={() => handleEdit(b)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D4A2F]/10 dark:bg-[#F5B301]/15 text-[#1D4A2F] dark:text-[#F5B301] font-bold text-xs hover:scale-105 transition-all cursor-pointer"
                      >
                        <Pencil size={13} />
                        <span>Edit</span>
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        data-testid={`admin-banner-delete-btn-${index}`}
                        onClick={() => handleDelete(b.id)}
                        className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Hapus Banner"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 3. MODAL EDIT / TAMBAH BANNER LENGKAP                                     */}
      {/* ========================================================================= */}
      {isEditing && currentEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-3xl my-6 rounded-3xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white dark:bg-[#14221A] shadow-2xl p-5 sm:p-8 space-y-6 max-h-[92vh] overflow-y-auto">
            
            {/* Header Modal */}
            <div className="flex items-center justify-between pb-4 border-b border-[#1D4A2F]/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles size={22} className="text-[#F5B301]" />
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                    {banners.some((b) => b.id === currentEdit.id) ? "Edit Slide Banner Promo" : "Tambah Slide Banner Baru"}
                  </h3>
                  <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                    Kustomisasi background, teks highlight 3D, tombol CTA, dan grafis visual.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-gray-500 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* LIVE PREVIEW OF CURRENT EDIT IN MODAL */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-alt text-[11px] uppercase tracking-widest text-[#7C8C85] dark:text-[#7C9487] flex items-center gap-1.5">
                  <Eye size={13} className="text-[#F5B301]" />
                  Live Preview Desain Banner
                </span>
                <span className="text-[11px] text-[#A8BCB0]">Sesuai tampilan website</span>
              </div>

              <div 
                style={resolvePreviewBg(currentEdit)}
                className={`w-full rounded-2xl ${
                  currentEdit.bgType === "gradient" 
                    ? `bg-gradient-to-r ${GRADIENT_PRESETS.find((g) => g.id === currentEdit.gradientTheme)?.class || GRADIENT_PRESETS[0].class}` 
                    : ""
                } p-5 text-white shadow-xl overflow-hidden relative min-h-[160px] flex items-center`}
              >
                {/* Background Image Overlay Tint */}
                {currentEdit.bgType === "image_bg" && (
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{ 
                      backgroundColor: currentEdit.bgOverlayColor || "#000000",
                      opacity: (currentEdit.bgOverlayOpacity ?? 55) / 100 
                    }}
                  />
                )}

                {/* Pattern Overlay in Preview */}
                {currentEdit.showPattern !== false && (
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage: currentEdit.patternType === "grid"
                        ? `linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)`
                        : currentEdit.patternType === "lines"
                        ? `repeating-linear-gradient(45deg, rgba(255,255,255,0.15), rgba(255,255,255,0.15) 1px, transparent 1px, transparent 14px)`
                        : `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
                      backgroundSize: currentEdit.patternType === "grid" ? "28px 28px" : "24px 24px",
                      opacity: (currentEdit.patternOpacity ?? 15) / 100
                    }}
                  />
                )}

                {/* Preview Content */}
                {currentEdit.type === "image" && currentEdit.imageUrl ? (
                  <div className="w-full h-36 rounded-xl overflow-hidden relative z-10">
                    <img 
                      src={mediaUrl(currentEdit.imageUrl) || currentEdit.imageUrl} 
                      alt={currentEdit.title} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                ) : (
                  <div className={`w-full flex ${
                    currentEdit.layout === "centered" 
                      ? "flex-col items-center text-center justify-center" 
                      : currentEdit.layout === "reversed"
                      ? "flex-row-reverse items-center justify-between gap-4"
                      : "flex-row items-center justify-between gap-4"
                  } relative z-10`}>
                    
                    <div className="space-y-2 flex-1">
                      <div className={`flex items-center gap-2 flex-wrap ${currentEdit.layout === "centered" ? "justify-center" : "justify-start"}`}>
                        {currentEdit.badge && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 border border-white/20">
                            {renderBadgeIcon(currentEdit.badgeIcon)}
                            {currentEdit.badge}
                          </span>
                        )}
                        {currentEdit.tag && (
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-black/40 text-[#F5B301]">
                            {currentEdit.tag}
                          </span>
                        )}
                        {currentEdit.expiryText && (
                          <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-red-600 text-white animate-pulse">
                            {currentEdit.expiryText}
                          </span>
                        )}
                      </div>

                      <p className="font-display font-black text-xl sm:text-2xl text-white leading-tight">
                        {currentEdit.title || "Judul Banner"}
                      </p>

                      {currentEdit.highlight && (
                        <div className="inline-block">
                          <div className={`px-3 py-1 rounded-xl bg-gradient-to-r ${
                            HIGHLIGHT_STYLES[currentEdit.highlightStyle] || HIGHLIGHT_STYLES["cyan-blue"]
                          } text-xs sm:text-sm font-black uppercase text-white shadow-sm`}>
                            {currentEdit.highlight}
                          </div>
                        </div>
                      )}

                      <p className="text-xs text-white/85 line-clamp-2 max-w-md">{currentEdit.subtitle}</p>

                      {/* CTA Buttons in preview */}
                      <div className={`flex items-center gap-2 pt-1 flex-wrap ${currentEdit.layout === "centered" ? "justify-center" : "justify-start"}`}>
                        <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase ${
                          CTA_STYLES[currentEdit.ctaStyle] || CTA_STYLES["gradient-blue"]
                        }`}>
                          {currentEdit.ctaText || "Beli sekarang"}
                        </div>
                        {currentEdit.secondaryCtaText && (
                          <div className="px-3 py-1.5 rounded-full text-xs font-bold bg-white/15 text-white">
                            {currentEdit.secondaryCtaText}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right / Left Image Preview */}
                    <div className="shrink-0 flex items-center justify-center">
                      {currentEdit.imageUrl ? (
                        <img 
                          src={mediaUrl(currentEdit.imageUrl) || currentEdit.imageUrl} 
                          alt="Preview" 
                          className="h-24 w-auto rounded-xl object-contain shadow-md" 
                        />
                      ) : (
                        <div className="w-24 h-20 rounded-2xl bg-blue-600 border border-white/40 flex flex-col items-center justify-center text-center p-1 shadow-lg">
                          <span className="text-white/70 text-[9px]">{currentEdit.priceLabel || "Mulai"}</span>
                          <span className="text-white font-black text-xs truncate max-w-full px-1">{currentEdit.priceValue || "Update Rate"}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* TAB-LIKE SECTIONS FOR EDITING */}
            <div className="space-y-6 pt-2">
              
              {/* 1. MODE TAMPILAN & LAYOUT */}
              <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-4">
                <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
                  1. Mode Tampilan &amp; Tata Letak
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentEdit({ ...currentEdit, type: "custom" })}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      currentEdit.type !== "image"
                        ? "border-[#F5B301] bg-[#F5B301]/10 font-bold"
                        : "border-gray-300 dark:border-gray-800"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4]">Desain Banner Teks &amp; Grafis</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Teks 3D, badge, harga, ilustrasi tiket/mockup &amp; tombol CTA</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentEdit({ ...currentEdit, type: "image" })}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      currentEdit.type === "image"
                        ? "border-[#F5B301] bg-[#F5B301]/10 font-bold"
                        : "border-gray-300 dark:border-gray-800"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4]">Poster Gambar Lanskap Penuh</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Upload poster gambar utuh landscape siap pakai</p>
                  </button>
                </div>

                {currentEdit.type !== "image" && (
                  <div>
                    <Field label="Tata Letak (Layout)">
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "split", label: "Split (Kiri Teks, Kanan Visual)" },
                          { id: "centered", label: "Terpusat (Teks di Tengah)" },
                          { id: "reversed", label: "Terbalik (Kiri Visual, Kanan Teks)" },
                        ].map((l) => (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() => setCurrentEdit({ ...currentEdit, layout: l.id })}
                            className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                              (currentEdit.layout || "split") === l.id
                                ? "border-[#F5B301] bg-[#F5B301]/15 text-[#1A221E] dark:text-white"
                                : "border-gray-300 dark:border-gray-800 text-gray-500"
                            }`}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>
                    </Field>
                  </div>
                )}
              </div>

              {/* 2. PENGATURAN LATAR BELAKANG / BACKGROUND */}
              <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
                    2. Pilihan Latar Belakang (Background)
                  </span>
                  <span className="text-[11px] text-[#A8BCB0]">Gradien, Solid, atau Gambar</span>
                </div>

                {/* Tipe Background Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "gradient", label: "Gradien Preset" },
                    { id: "custom_gradient", label: "Kustom Gradien" },
                    { id: "solid", label: "Warna Solid" },
                    { id: "image_bg", label: "Gambar Latar" },
                  ].map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setCurrentEdit({ ...currentEdit, bgType: bg.id })}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                        (currentEdit.bgType || "gradient") === bg.id
                          ? "border-[#F5B301] bg-[#F5B301]/15 text-[#1A221E] dark:text-white"
                          : "border-gray-300 dark:border-gray-800 text-gray-500"
                      }`}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>

                {/* Background Sub-Options */}
                {currentEdit.bgType === "gradient" && (
                  <div>
                    <Field label="Pilih Tema Warna Gradien">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                        {GRADIENT_PRESETS.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setCurrentEdit({ ...currentEdit, gradientTheme: p.id })}
                            className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              currentEdit.gradientTheme === p.id
                                ? "border-[#F5B301] bg-[#F5B301]/10"
                                : "border-gray-200 dark:border-gray-800 hover:border-[#F5B301]/50"
                            }`}
                          >
                            <span className={`w-8 h-8 rounded-lg bg-gradient-to-r ${p.class} shadow-sm shrink-0`} />
                            <span className="text-xs font-semibold truncate text-[#1A221E] dark:text-[#F4F6F4]">{p.name}</span>
                          </button>
                        ))}
                      </div>
                    </Field>
                  </div>
                )}

                {currentEdit.bgType === "custom_gradient" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Field label="Warna Dari (From)">
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={currentEdit.customGradientFrom || "#081F13"}
                            onChange={(e) => setCurrentEdit({ ...currentEdit, customGradientFrom: e.target.value })}
                            className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                          />
                          <input
                            type="text"
                            value={currentEdit.customGradientFrom || "#081F13"}
                            onChange={(e) => setCurrentEdit({ ...currentEdit, customGradientFrom: e.target.value })}
                            className={inputCls}
                          />
                        </div>
                      </Field>

                      <Field label="Warna Tengah (Via - Opsional)">
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={currentEdit.customGradientVia || "#143B25"}
                            onChange={(e) => setCurrentEdit({ ...currentEdit, customGradientVia: e.target.value })}
                            className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                          />
                          <input
                            type="text"
                            value={currentEdit.customGradientVia || ""}
                            onChange={(e) => setCurrentEdit({ ...currentEdit, customGradientVia: e.target.value })}
                            placeholder="(Kosongkan jika 2 warna)"
                            className={inputCls}
                          />
                        </div>
                      </Field>

                      <Field label="Warna Sampai (To)">
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={currentEdit.customGradientTo || "#D49B00"}
                            onChange={(e) => setCurrentEdit({ ...currentEdit, customGradientTo: e.target.value })}
                            className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                          />
                          <input
                            type="text"
                            value={currentEdit.customGradientTo || "#D49B00"}
                            onChange={(e) => setCurrentEdit({ ...currentEdit, customGradientTo: e.target.value })}
                            className={inputCls}
                          />
                        </div>
                      </Field>
                    </div>

                    <Field label="Arah Sudut Gradien">
                      <select
                        className={inputCls}
                        value={currentEdit.customGradientDirection || "135deg"}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, customGradientDirection: e.target.value })}
                      >
                        <option value="135deg">Diagonal Miring (135°)</option>
                        <option value="to right">Horizontal (Kiri ke Kanan)</option>
                        <option value="to bottom">Vertikal (Atas ke Bawah)</option>
                        <option value="45deg">Diagonal Naik (45°)</option>
                      </select>
                    </Field>
                  </div>
                )}

                {currentEdit.bgType === "solid" && (
                  <div>
                    <Field label="Warna Solid Background">
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={currentEdit.solidBgColor || "#091B11"}
                          onChange={(e) => setCurrentEdit({ ...currentEdit, solidBgColor: e.target.value })}
                          className="w-12 h-12 rounded-xl cursor-pointer bg-transparent border-0"
                        />
                        <input
                          type="text"
                          value={currentEdit.solidBgColor || "#091B11"}
                          onChange={(e) => setCurrentEdit({ ...currentEdit, solidBgColor: e.target.value })}
                          className={inputCls}
                          placeholder="#091B11"
                        />
                        <button
                          type="button"
                          onClick={() => setCurrentEdit({ ...currentEdit, solidBgColor: "#081F13" })}
                          className="px-3 py-2 rounded-xl text-xs bg-black/10 dark:bg-white/10 shrink-0"
                        >
                          Emerald Studio
                        </button>
                        <button
                          type="button"
                          onClick={() => setCurrentEdit({ ...currentEdit, solidBgColor: "#0A0E1A" })}
                          className="px-3 py-2 rounded-xl text-xs bg-black/10 dark:bg-white/10 shrink-0"
                        >
                          Midnight Navy
                        </button>
                      </div>
                    </Field>
                  </div>
                )}

                {currentEdit.bgType === "image_bg" && (
                  <div className="space-y-4">
                    <Field label="Gambar Latar Belakang (Landscape/Tekstur)">
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="flex items-center gap-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-4 py-2 text-xs font-bold text-white dark:text-[#1D4A2F] cursor-pointer hover:scale-105 transition-all">
                          {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                          <span>Upload Gambar Latar</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleDirectUpload(e, "bgImageUrl")}
                            className="hidden"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => {
                            setPickerTarget("bgImageUrl");
                            setIsPickerOpen(true);
                          }}
                          className="flex items-center gap-2 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 px-4 py-2 text-xs font-bold hover:border-[#F5B301] transition-colors cursor-pointer"
                        >
                          <FolderSync size={14} />
                          <span>Pilih dari Media Manajer</span>
                        </button>

                        {currentEdit.bgImageUrl && (
                          <button
                            type="button"
                            onClick={() => setCurrentEdit({ ...currentEdit, bgImageUrl: "" })}
                            className="text-xs text-red-500 hover:underline cursor-pointer"
                          >
                            Hapus Gambar Latar
                          </button>
                        )}
                      </div>

                      {currentEdit.bgImageUrl && (
                        <div className="flex items-center gap-3 mt-2 p-2 rounded-xl bg-black/5 dark:bg-white/5">
                          <img
                            src={mediaUrl(currentEdit.bgImageUrl) || currentEdit.bgImageUrl}
                            alt="Background preview"
                            className="w-16 h-10 rounded-lg object-cover"
                          />
                          <p className="text-xs text-gray-500 truncate max-w-sm">{currentEdit.bgImageUrl}</p>
                        </div>
                      )}
                    </Field>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label={`Tingkat Kegelapan Overlay (${currentEdit.bgOverlayOpacity ?? 55}%)`}>
                        <input
                          type="range"
                          min="0"
                          max="95"
                          step="5"
                          value={currentEdit.bgOverlayOpacity ?? 55}
                          onChange={(e) => setCurrentEdit({ ...currentEdit, bgOverlayOpacity: Number(e.target.value) })}
                          className="w-full accent-[#F5B301] cursor-pointer mt-2"
                        />
                      </Field>

                      <Field label="Warna Tint Overlay">
                        <select
                          className={inputCls}
                          value={currentEdit.bgOverlayColor || "#000000"}
                          onChange={(e) => setCurrentEdit({ ...currentEdit, bgOverlayColor: e.target.value })}
                        >
                          <option value="#000000">Hitam Pekat (Netral)</option>
                          <option value="#081F13">Hijau Studio Emerald</option>
                          <option value="#050C1A">Biru Gelap Midnight</option>
                          <option value="#220526">Ungu Cyber Deep</option>
                        </select>
                      </Field>
                    </div>
                  </div>
                )}

                {/* Pola / Pattern Overlay */}
                <div className="pt-3 border-t border-black/10 dark:border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                      Tekstur Pola Geometris (Pattern Overlay)
                    </span>
                    <input
                      type="checkbox"
                      checked={currentEdit.showPattern !== false}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, showPattern: e.target.checked })}
                      className="w-4 h-4 accent-[#F5B301] cursor-pointer"
                    />
                  </div>

                  {currentEdit.showPattern !== false && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Field label="Pilihan Bentuk Pola">
                        <select
                          className={inputCls}
                          value={currentEdit.patternType || "dots"}
                          onChange={(e) => setCurrentEdit({ ...currentEdit, patternType: e.target.value })}
                        >
                          <option value="dots">Titik Polkadot Halus (Dots)</option>
                          <option value="grid">Kisi Grid Arsitektur (Grid)</option>
                          <option value="lines">Garis Miring Diagonal (Lines)</option>
                        </select>
                      </Field>

                      <Field label={`Opacity Pola (${currentEdit.patternOpacity ?? 15}%)`}>
                        <input
                          type="range"
                          min="5"
                          max="40"
                          step="5"
                          value={currentEdit.patternOpacity ?? 15}
                          onChange={(e) => setCurrentEdit({ ...currentEdit, patternOpacity: Number(e.target.value) })}
                          className="w-full accent-[#F5B301] cursor-pointer mt-2"
                        />
                      </Field>
                    </div>
                  )}
                </div>

              </div>

              {/* 3. TEKS HEADLINE, HIGHLIGHT & BADGE */}
              {currentEdit.type !== "image" && (
                <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-4">
                  <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
                    3. Teks Headline &amp; Highlight 3D Glossy
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Judul Utama Banner" helper="Contoh: Creative Agency &amp; Ads">
                      <input
                        type="text"
                        data-testid="banner-title-input"
                        className={inputCls}
                        value={currentEdit.title || ""}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, title: e.target.value })}
                        placeholder="Creative Agency & Ads"
                      />
                    </Field>

                    <Field label="Teks Highlight 3D Glossy" helper="Contoh: PASTI MEMIKAT!">
                      <input
                        type="text"
                        data-testid="banner-highlight-input"
                        className={inputCls}
                        value={currentEdit.highlight || ""}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, highlight: e.target.value })}
                        placeholder="PASTI MEMIKAT!"
                      />
                    </Field>
                  </div>

                  <Field label="Gaya Warna Highlight 3D Glossy">
                    <select
                      className={inputCls}
                      value={currentEdit.highlightStyle || "cyan-blue"}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, highlightStyle: e.target.value })}
                    >
                      <option value="cyan-blue">Cyan to Royal Blue 3D Glossy</option>
                      <option value="gold-amber">Gold Amber Luxury Glossy</option>
                      <option value="emerald-neon">Emerald Neon Green High-Contrast</option>
                      <option value="ruby-red">Ruby Crimson Fire 3D Glossy</option>
                      <option value="purple-violet">Cyber Purple Violet Glossy</option>
                      <option value="sunset-orange">Sunset Orange Flame 3D</option>
                    </select>
                  </Field>

                  <Field label="Deskripsi Singkat / Sub-Judul">
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={currentEdit.subtitle || ""}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, subtitle: e.target.value })}
                      placeholder="Kembangkan brand dan konversi bisnismu dengan visual berdaya pikat tinggi."
                    />
                  </Field>

                  {/* Badges & Urgency */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Field label="Badge Atas" helper="Contoh: Khusus untuk kamu">
                      <input
                        type="text"
                        className={inputCls}
                        value={currentEdit.badge || ""}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, badge: e.target.value })}
                        placeholder="Khusus untuk kamu"
                      />
                    </Field>

                    <Field label="Ikon Badge">
                      <select
                        className={inputCls}
                        value={currentEdit.badgeIcon || "Sparkles"}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, badgeIcon: e.target.value })}
                      >
                        <option value="Sparkles">Sparkles (Kilau)</option>
                        <option value="Flame">Flame (Api Promo Hot)</option>
                        <option value="Zap">Zap (Petir Kilat)</option>
                        <option value="Clock">Clock (Jam Waktu)</option>
                        <option value="Star">Star (Bintang)</option>
                        <option value="Gift">Gift (Hadiah)</option>
                        <option value="Tag">Tag (Label Harga)</option>
                        <option value="ShieldCheck">ShieldCheck (Garansi)</option>
                      </select>
                    </Field>

                    <Field label="Tag Samping" helper="Contoh: HOT / FREE">
                      <input
                        type="text"
                        className={inputCls}
                        value={currentEdit.tag || ""}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, tag: e.target.value })}
                        placeholder="GB"
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Field label="Tag Urgensi (Animasi Berkedip)" helper="Contoh: Sisa 2 Slot!">
                      <input
                        type="text"
                        className={inputCls}
                        value={currentEdit.expiryText || ""}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, expiryText: e.target.value })}
                        placeholder="Berakhir dlm 3 hari!"
                      />
                    </Field>

                    <Field label="Label Penawaran" helper="Contoh: Mulai dari">
                      <input
                        type="text"
                        className={inputCls}
                        value={currentEdit.priceLabel || ""}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, priceLabel: e.target.value })}
                        placeholder="Mulai dari"
                      />
                    </Field>

                    <Field label="Nilai Penawaran" helper="Contoh: Update Rate / Diskon 30%">
                      <input
                        type="text"
                        className={inputCls}
                        value={currentEdit.priceValue || ""}
                        onChange={(e) => setCurrentEdit({ ...currentEdit, priceValue: e.target.value })}
                        placeholder="Update Rate"
                      />
                    </Field>
                  </div>

                </div>
              )}

              {/* 4. TOMBOL CTA & TAUTAN */}
              <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-4">
                <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
                  4. Tombol Aksi (Call To Action / CTA)
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Field label="Teks Tombol CTA Utama" helper="Contoh: Beli sekarang">
                    <input
                      type="text"
                      data-testid="banner-cta-text-input"
                      className={inputCls}
                      value={currentEdit.ctaText || ""}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, ctaText: e.target.value })}
                      placeholder="Beli sekarang"
                    />
                  </Field>

                  <Field label="Tautan / Link CTA Utama" helper="Link WA atau halaman web">
                    <input
                      type="text"
                      data-testid="banner-cta-link-input"
                      className={inputCls}
                      value={currentEdit.ctaLink || ""}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, ctaLink: e.target.value })}
                      placeholder="https://wa.me/... atau /layanan"
                    />
                  </Field>

                  <Field label="Gaya Tombol CTA Utama">
                    <select
                      className={inputCls}
                      value={currentEdit.ctaStyle || "gradient-blue"}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, ctaStyle: e.target.value })}
                    >
                      <option value="gradient-blue">Royal Blue Gradient</option>
                      <option value="gold">Gold Emas Studio</option>
                      <option value="emerald">Emerald Neon Green</option>
                      <option value="white-glass">White Glassmorphism</option>
                      <option value="ruby">Ruby Red Velvet</option>
                      <option value="dark-glow">Dark Slate Gold Glow</option>
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <Field label="Teks Tombol Kedua (Opsional)" helper="Contoh: Lihat Detail">
                    <input
                      type="text"
                      className={inputCls}
                      value={currentEdit.secondaryCtaText || ""}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, secondaryCtaText: e.target.value })}
                      placeholder="Lihat Detail Paket"
                    />
                  </Field>

                  <Field label="Tautan / Link Tombol Kedua" helper="Contoh: /layanan">
                    <input
                      type="text"
                      className={inputCls}
                      value={currentEdit.secondaryCtaLink || ""}
                      onChange={(e) => setCurrentEdit({ ...currentEdit, secondaryCtaLink: e.target.value })}
                      placeholder="/layanan atau /kalkulator"
                    />
                  </Field>
                </div>
              </div>

              {/* 5. GAMBAR POSTER / ILUSTRASI KANAN */}
              <div className="p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 space-y-3">
                <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
                  5. {currentEdit.type === "image" ? "Gambar Poster Banner Lanskap" : "Gambar / Ilustrasi Mockup (Opsional)"}
                </span>

                <p className="text-xs text-gray-500">
                  {currentEdit.type === "image" 
                    ? "Upload gambar poster lanskap utuh. Jika diklik, banner akan membuka tautan CTA."
                    : "Jika dikosongkan, banner otomatis merender grafis 3D ticket dispenser mesin penawaran yang menarik!"}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-4 py-2 text-xs font-bold text-white dark:text-[#1D4A2F] cursor-pointer hover:scale-105 transition-all">
                    {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                    <span>Upload Gambar Baru</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleDirectUpload(e, "imageUrl")}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setPickerTarget("imageUrl");
                      setIsPickerOpen(true);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 px-4 py-2 text-xs font-bold hover:border-[#F5B301] transition-colors cursor-pointer"
                  >
                    <FolderSync size={14} />
                    <span>Pilih dari Media Manajer</span>
                  </button>

                  {currentEdit.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setCurrentEdit({ ...currentEdit, imageUrl: "" })}
                      className="text-xs text-red-500 hover:underline cursor-pointer"
                    >
                      Hapus Gambar (Gunakan Grafis Default 3D)
                    </button>
                  )}
                </div>

                {currentEdit.imageUrl && (
                  <div className="flex items-center gap-3 pt-2">
                    <img
                      src={mediaUrl(currentEdit.imageUrl) || currentEdit.imageUrl}
                      alt="Preview terpilih"
                      className="w-16 h-16 rounded-xl object-contain bg-black/10 p-1 border border-black/10"
                    />
                    <div className="text-xs truncate text-[#7C8C85] dark:text-[#7C9487]">
                      <p className="font-semibold text-[#1A221E] dark:text-[#F4F6F4]">Gambar Terpilih</p>
                      <p className="truncate max-w-xs">{currentEdit.imageUrl}</p>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Bottom Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1D4A2F]/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-5 py-2.5 rounded-full text-xs font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                data-testid="banner-save-modal-btn"
                onClick={handleSaveModal}
                className="flex items-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-6 py-2.5 text-xs font-bold text-white dark:text-[#1D4A2F] shadow-lg hover:scale-105 transition-all cursor-pointer"
              >
                <Save size={15} />
                <span>Simpan Slide Banner</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(url) => {
          if (currentEdit) {
            setCurrentEdit({ ...currentEdit, [pickerTarget]: url });
          }
        }}
        accept="image/*"
        currentValue={currentEdit ? currentEdit[pickerTarget] : ""}
      />

    </div>
  );
}
