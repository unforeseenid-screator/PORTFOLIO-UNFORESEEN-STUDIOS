import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { API, useSite } from "@/context/SiteContext";
import { 
  ArrowLeft, 
  Plus, 
  Pencil, 
  Trash2, 
  Upload, 
  Star, 
  X, 
  Loader2, 
  Lock, 
  LogOut, 
  Palette, 
  Check, 
  ChevronUp, 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  RotateCcw, 
  Building2, 
  ExternalLink, 
  Save, 
  FolderSync, 
  HardDrive, 
  Images, 
  Image as ImageIcon,
  Copy,
  Search,
  Sliders,
  Sparkles,
  Globe,
  CheckCircle2,
  MessageSquare,
  Eye,
  Link2,
  Briefcase,
  Calendar,
  Layers,
  HelpCircle,
  FileText,
  Share2,
  Send,
  Smartphone,
  Mail,
  Phone,
  ArrowRight,
  Tag,
  SlidersHorizontal
} from "lucide-react";
import { Stars } from "@/components/portfolio/Testimonials";
import { ToolLogo } from "@/components/portfolio/ToolLogo";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import MediaManager from "@/components/admin/MediaManager";
import AgencySosmedTab from "@/components/admin/AgencySosmedTab";
import NavbarBrandingTab from "@/components/admin/NavbarBrandingTab";
import PagesConfigTab from "@/components/admin/PagesConfigTab";
import BannersTab from "@/components/admin/BannersTab";
import TeamManagementTab from "@/components/admin/TeamManagementTab";
import PaymentConfigTab from "@/components/admin/PaymentConfigTab";
import ProjectTrackerTab from "@/components/admin/ProjectTrackerTab";

const inputCls =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-[#18181B] placeholder-stone-400 outline-none transition-colors focus:border-[#1D4A2F] focus:ring-1 focus:ring-[#1D4A2F]";

const DEFAULT_PORTFOLIO_CATEGORIES = [
  "Design Grafis",
  "Motion Grafis",
  "Editing Komersil",
  "Brand Identity",
  "Visual Event",
  "Illustration & Print",
  "Wireframe Design"
];
const ICON_OPTIONS = ["Palette", "LayoutDashboard", "Globe", "Smartphone", "Clapperboard", "PenTool", "Map", "Play"];

export const adminHttp = axios.create();
adminHttp.interceptors.request.use((cfg) => {
  const t = typeof window !== "undefined" ? localStorage.getItem("ALIF-admin-token") : null;
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
adminHttp.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("ALIF-admin-token");
    }
    return Promise.reject(err);
  }
);

function AdminLogin({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API}/admin/login`, { password });
      localStorage.setItem("ALIF-admin-token", res.data.token);
      toast.success("Login berhasil");
      onSuccess();
    } catch (err) {
      const d = err.response?.data?.detail;
      toast.error(typeof d === "string" ? d : "Login gagal");
    }
    setLoading(false);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-white text-[#18181B] px-6 relative design-canvas-bg" data-testid="admin-login-screen">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white/90 backdrop-blur-2xl p-8 shadow-xl">
        <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#1D4A2F] text-white shadow-lg shadow-[#1D4A2F]/20">
          <Lock size={22} />
        </div>
        <h1 className="text-center font-display text-2xl font-bold text-[#18181B]">Admin Panel</h1>
        <p className="mt-1 mb-6 text-center text-sm text-[#A8BCB0]">
          Masukkan password untuk mengelola konten
        </p>
        <input
          data-testid="admin-login-password-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password admin"
          className={inputCls}
          autoFocus
        />
        <button
          data-testid="admin-login-submit-button"
          type="submit"
          disabled={loading || !password}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] py-3 text-sm font-bold text-[#07120B] transition-transform hover:scale-[1.02] disabled:opacity-60 shadow-lg shadow-[#F5B301]/20 cursor-pointer"
        >
          {loading && <Loader2 size={15} className="animate-spin" />}
          Masuk
        </button>
        <Link to="/" className="mt-4 block text-center text-xs text-[#7C9487] transition-colors hover:text-[#F5B301]">
          ← Kembali ke website
        </Link>
      </form>
    </div>
  );
}

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1.5 block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
      {label}
    </span>
    {children}
  </label>
);

function MediaField({ label, value, onChange, accept = "image/*,video/*", helper }) {
  const { mediaUrl } = useSite();
  const [uploading, setUploading] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const upload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", f);
      const res = await adminHttp.post(`${API}/upload`, fd);
      onChange(res.data.url);
      toast.success("Upload & sinkronisasi berhasil!");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Upload gagal");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const isImage = value && (accept.includes("image") || (!accept.includes("video") && !value.endsWith(".mp4")));
  const isVideo = value && accept.includes("video") && (value.endsWith(".mp4") || value.endsWith(".webm") || value.includes("video"));

  return (
    <Field label={label} helper={helper}>
      <div className="space-y-2">
        <div className="flex flex-wrap sm:flex-nowrap gap-2">
          <input
            data-testid={`${label}-url-input`}
            className={inputCls}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="URL media (/api/files/... atau https://...)"
          />
          <button
            type="button"
            data-testid={`${label}-picker-button`}
            onClick={() => setIsPickerOpen(true)}
            title="Pilih dari Media Library Server"
            className="flex shrink-0 items-center gap-1.5 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white dark:bg-[#1A2E23] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1A221E] dark:text-[#F4F6F4] hover:border-[#F5B301] hover:scale-105 transition-all cursor-pointer shadow-xs"
          >
            <FolderSync size={15} className="text-[#1D4A2F] dark:text-[#F5B301]" />
            <span>Pilih Media</span>
          </button>
          <label
            data-testid={`${label}-upload-button`}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 shadow-xs"
          >
            {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            <span>Upload</span>
            <input type="file" accept={accept} className="hidden" onChange={upload} />
          </label>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              title="Hapus / Kosongkan media ini"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>

        {/* Thumbnail Preview Box with direct remove and external view */}
        {value && (
          <div className="relative group/thumb mt-1.5 inline-flex items-center gap-3 p-2 rounded-xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/20 max-w-full">
            {isImage && (
              <img
                src={mediaUrl(value)}
                alt="preview"
                className="h-14 w-20 rounded-lg object-cover border border-[#1D4A2F]/10 dark:border-white/10 shadow-sm shrink-0"
              />
            )}
            {isVideo && (
              <video
                src={mediaUrl(value)}
                controls
                className="h-14 w-24 rounded-lg object-cover border border-[#1D4A2F]/10 dark:border-white/10 shadow-sm shrink-0"
              />
            )}
            <div className="min-w-0 pr-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F5B301] block">
                {value.startsWith("/api/files") ? "Media Lokal Server" : "Media Eksternal URL"}
              </span>
              <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0] truncate max-w-xs sm:max-w-md">
                {value}
              </p>
              <div className="flex items-center gap-3 mt-0.5">
                <a
                  href={mediaUrl(value)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] hover:underline"
                >
                  <span>Buka Gambar Asli</span>
                  <ExternalLink size={10} />
                </a>
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="text-[11px] text-red-500 hover:underline cursor-pointer"
                >
                  Hapus Media
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(url) => onChange(url)}
        accept={accept}
        currentValue={value}
      />
    </Field>
  );
}

function ContentTab({ content, onSaved, onNavigateTab, registerSaveAction }) {
  const { mediaUrl, waLink } = useSite();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [contentSubTab, setContentSubTab] = useState("hero"); // "hero" | "media" | "about" | "stats_services" | "links"
  const saveRef = useRef(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (content && !isInitializedRef.current) {
      isInitializedRef.current = true;
      setForm({
        ...content,
        marqueeText: (content.marquee || []).join(", "),
        skillsText: (content.skills || []).join(", "),
        toolsText: (content.tools || [])
          .map((t) => (typeof t === "string" ? t : t?.name || ""))
          .filter(Boolean)
          .join(", "),
      });
    }
  }, [content]);

  const save = async () => {
    if (!form) return;
    setSaving(true);
    try {
      const { marqueeText, skillsText, toolsText, key, ...rest } = form;
      const split = (t) => (t || "").split(",").map((s) => s.trim()).filter(Boolean);
      const existingTools = content?.tools || [];
      const updatedTools = split(toolsText).map((name) => {
        const found = existingTools.find((et) => (typeof et === "string" ? et : et?.name) === name);
        if (found && typeof found === "object") return found;
        return { name, logo: "" };
      });

      await adminHttp.put(`${API}/content`, {
        ...rest,
        marquee: split(marqueeText),
        skills: split(skillsText),
        tools: updatedTools,
      });
      toast.success("Pengaturan website, media & link berhasil disimpan!");
      isInitializedRef.current = false;
      if (onSaved) onSaved();
    } catch {
      toast.error("Gagal menyimpan konten, media & link");
    } finally {
      setSaving(false);
    }
  };

  saveRef.current = save;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => {
        if (saveRef.current) return saveRef.current();
      });
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  if (!form) return null;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const setStat = (i, k, v) => {
    const stats = (form.stats || []).map((s, idx) => (idx === i ? { ...s, [k]: k === "value" ? Number(v) || 0 : v } : s));
    setForm({ ...form, stats });
  };

  const setService = (i, k, v) => {
    const services = (form.services || []).map((s, idx) => (idx === i ? { ...s, [k]: v } : s));
    setForm({ ...form, services });
  };

  const SUB_TABS = [
    { id: "hero", label: "Teks & Headline Hero", icon: Sparkles, count: "Hero & Teks" },
    { id: "media", label: "Asset Media & Logo", icon: ImageIcon, count: "Logo & Foto" },
    { id: "about", label: "Tentang, Marquee & Skills", icon: FileText, count: "Profil & Tools" },
    { id: "stats_services", label: "Statistik & Layanan", icon: Layers, count: `${(form.services || []).length} Layanan` },
    { id: "links", label: "Kontak & Tautan Terintegrasi", icon: Globe, count: "Link & WA" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto" data-testid="admin-content-tab">
      {/* Top Banner with Navigation & Direct Save */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-white dark:bg-[#14221A] p-6 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Konten, Media Visual &amp; Link Website
            </h2>
            <span className="rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#1D4A2F] dark:text-[#F5B301]">
              Live Sync
            </span>
          </div>
          <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
            Kelola teks hero, logo website, foto aset, informasi tentang studio, dan tautan sosial terintegrasi.
          </p>
        </div>
        <button
          type="button"
          data-testid="admin-save-settings-top-button"
          onClick={save}
          disabled={saving}
          className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-6 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 disabled:opacity-60 shadow-md cursor-pointer"
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          <span>Simpan Perubahan</span>
        </button>
      </div>

      {/* Subtab Segmented Switcher */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-stone-200/60 dark:bg-[#0A160F] border border-[#1D4A2F]/10 dark:border-[#F5B301]/20">
        {SUB_TABS.map((st) => {
          const Icon = st.icon;
          const isActive = contentSubTab === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setContentSubTab(st.id)}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? "bg-white dark:bg-[#1D4A2F] text-[#1D4A2F] dark:text-[#F5B301] shadow-sm scale-[1.02]"
                  : "text-stone-600 dark:text-[#8AA394] hover:text-[#1A221E] dark:hover:text-white"
              }`}
            >
              <Icon size={14} className={isActive ? "text-[#F5B301]" : ""} />
              <span className="truncate">{st.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full hidden md:inline-block font-mono ${
                isActive ? "bg-[#1D4A2F]/10 dark:bg-black/30 text-current" : "opacity-60"
              }`}>
                {st.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: TEKS & HEADLINE HERO */}
      {contentSubTab === "hero" && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-3">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <Sparkles size={18} className="text-[#F5B301]" />
                  <span>Identitas Brand &amp; Headline Utama Beranda</span>
                </h3>
                <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] mt-0.5">
                  Teks headline yang menyambut klien saat pertama kali membuka website studio.
                </p>
              </div>
              <span className="text-xs font-mono text-[#F5B301] font-bold hidden sm:inline-block">Section: Hero</span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Nama Brand / Studio">
                <input
                  data-testid="admin-brand-input"
                  className={inputCls}
                  value={form.brand || ""}
                  onChange={set("brand")}
                  placeholder="UnForeSeen Studio"
                />
              </Field>

              <Field label="Badge Header Hero (Pill Atas)">
                <input
                  data-testid="admin-hero-badge-input"
                  className={inputCls}
                  value={form.hero_badge || ""}
                  onChange={set("hero_badge")}
                  placeholder="CREATIVE DESIGN AGENCY"
                />
              </Field>

              <Field label="Headline Baris 1 (Highlight Kuning / Emas)">
                <input
                  data-testid="admin-hero-name-input"
                  className={inputCls}
                  value={form.hero_name || ""}
                  onChange={set("hero_name")}
                  placeholder="UnForeSeen Studio"
                />
              </Field>

              <Field label="Headline Baris 2">
                <input
                  data-testid="admin-hero-line2-input"
                  className={inputCls}
                  value={form.hero_line2 || ""}
                  onChange={set("hero_line2")}
                  placeholder="High-Impact Visuals"
                />
              </Field>

              <Field label="Headline Baris 3">
                <input
                  data-testid="admin-hero-line3-input"
                  className={inputCls}
                  value={form.hero_line3 || ""}
                  onChange={set("hero_line3")}
                  placeholder="Built for Unstoppable Brands"
                />
              </Field>

              <Field label="Nomor WhatsApp Admin (Format 628xxx)">
                <input
                  data-testid="admin-whatsapp-input"
                  className={inputCls}
                  value={form.whatsapp || ""}
                  onChange={set("whatsapp")}
                  placeholder="6283188412473"
                />
              </Field>
            </div>

            <Field label="Deskripsi Pengantar Hero">
              <textarea
                data-testid="admin-hero-desc-input"
                rows={3}
                className={inputCls}
                value={form.hero_desc || ""}
                onChange={set("hero_desc")}
                placeholder="Studio desain kreatif spesialis brand identity, kemasan produk, dan manipulasi visual komersial..."
              />
            </Field>

            <Field label="Template Pesan WhatsApp Otomatis (Saat Klien Klik Tombol WA)">
              <textarea
                data-testid="admin-whatsapp-message-input"
                rows={2}
                className={inputCls}
                value={form.whatsapp_message || ""}
                onChange={set("whatsapp_message")}
                placeholder="Halo UnForeSeen Studio, saya ingin konsultasi proyek desain visual dan branding..."
              />
            </Field>

            {/* Quick Live Preview Box for Hero */}
            <div className="p-4 rounded-2xl bg-[#091B11] border border-[#173824] text-white space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5B301] block">
                Simulasi Headline di Beranda:
              </span>
              <div className="flex flex-wrap items-baseline gap-2 font-display text-xl sm:text-2xl font-black">
                <span className="text-[#F5B301]">{form.hero_name || "UnForeSeen Studio"}</span>
                <span>{form.hero_line2 || "High-Impact Visuals"}</span>
                <span className="text-white/80">{form.hero_line3 || "Built for Brands"}</span>
              </div>
              <p className="text-xs text-[#A8BCB0] line-clamp-2">{form.hero_desc}</p>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: ASSET MEDIA & LOGO WEBSITE */}
      {contentSubTab === "media" && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-3">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <ImageIcon size={18} className="text-[#F5B301]" />
                  <span>Manajemen Logo Resmi Website (Navbar, Favicon, Footer &amp; Loader)</span>
                </h3>
                <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                  Unggah file logo atau gunakan tautan URL eksternal. Gambar disimpan secara aman di server.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* 1. Logo Website Utama (Favicon & Meta) */}
              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">1. Logo Website Utama</span>
                  <span className="text-[10px] uppercase font-mono text-[#7C8C85]">Favicon &amp; Meta</span>
                </div>
                <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">
                  Logo utama untuk favicon browser dan kartu share media sosial.
                </p>
                <MediaField label="logo-website-utama" value={form.logo_image} onChange={(v) => setForm({ ...form, logo_image: v })} accept="image/*" />
              </div>

              {/* 2. Logo Khusus Navbar (Header Bar) */}
              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">2. Logo Khusus Navbar</span>
                  <span className="text-[10px] uppercase font-mono text-[#7C8C85]">Header Bar</span>
                </div>
                <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">
                  Logo spesifik yang tampil di bilah navigasi atas (desktop &amp; mobile).
                </p>
                <MediaField label="logo-khusus-navbar" value={form.navbar_logo} onChange={(v) => setForm({ ...form, navbar_logo: v })} accept="image/*" />
                {form.logo_image && form.navbar_logo !== form.logo_image && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, navbar_logo: form.logo_image })}
                    className="text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] hover:underline block pt-1"
                  >
                    Gunakan Logo Website Utama
                  </button>
                )}
              </div>

              {/* 3. Logo Khusus Footer */}
              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">3. Logo Khusus Footer</span>
                  <span className="text-[10px] uppercase font-mono text-[#7C8C85]">Footer Bawah</span>
                </div>
                <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">
                  Logo spesifik yang tampil di bagian footer paling bawah website.
                </p>
                <MediaField label="logo-khusus-footer" value={form.footer_logo} onChange={(v) => setForm({ ...form, footer_logo: v })} accept="image/*" />
                {form.logo_image && form.footer_logo !== form.logo_image && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, footer_logo: form.logo_image })}
                    className="text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] hover:underline block pt-1"
                  >
                    Gunakan Logo Website Utama
                  </button>
                )}
              </div>

              {/* 4. Logo Loading Website (Studio Loader) */}
              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">4. Logo Loading Website</span>
                  <span className="text-[10px] uppercase font-mono text-[#7C8C85]">Studio Loader</span>
                </div>
                <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">
                  Logo khusus yang tampil pada animasi loading awal saat web dibuka.
                </p>
                <MediaField label="logo-loading-website" value={form.loading_logo} onChange={(v) => setForm({ ...form, loading_logo: v })} accept="image/*" />
                {form.logo_image && form.loading_logo !== form.logo_image && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, loading_logo: form.logo_image })}
                    className="text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] hover:underline block pt-1"
                  >
                    Gunakan Logo Website Utama
                  </button>
                )}
              </div>
            </div>

            {/* FOTO HERO, ABOUT & FOUNDER */}
            <div className="pt-4 border-t border-[#1D4A2F]/10 dark:border-[#F5B301]/10">
              <h4 className="font-display text-sm font-bold text-[#1A221E] dark:text-[#F4F6F4] mb-3">
                Foto Profil Banner, About Us &amp; Di Balik Layar Studio
              </h4>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] block">Foto Hero Profil (Banner Depan)</span>
                  <MediaField label="foto-hero" value={form.hero_image} onChange={(v) => setForm({ ...form, hero_image: v })} accept="image/*" />
                </div>
                <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] block">Foto Tentang Studio (About Us)</span>
                  <MediaField label="foto-tentang" value={form.about_image} onChange={(v) => setForm({ ...form, about_image: v })} accept="image/*" />
                </div>
                <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] block">Di Balik Layar Studio (Founder / Team)</span>
                  <MediaField label="foto-di-balik-layar" value={form.founder_image} onChange={(v) => setForm({ ...form, founder_image: v })} accept="image/*" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: TENTANG, MARQUEE & SKILLS */}
      {contentSubTab === "about" && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-3">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                  <FileText size={18} className="text-[#F5B301]" />
                  <span>Tentang Studio, Running Marquee &amp; Keahlian Desain</span>
                </h3>
                <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                  Ubah narasi profil studio, teks ticker animasi berjalan, dan keahlian perangkat lunak.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Heading Tentang (Awal)">
                <input
                  data-testid="admin-about-who-input"
                  className={inputCls}
                  value={form.about_heading_who || ""}
                  onChange={set("about_heading_who")}
                  placeholder="Siapa Kami?"
                />
              </Field>

              <Field label="Heading Tentang (Nama Studio)">
                <input
                  data-testid="admin-about-name-input"
                  className={inputCls}
                  value={form.about_heading_name || ""}
                  onChange={set("about_heading_name")}
                  placeholder="UnForeSeen Studio"
                />
              </Field>
            </div>

            <Field label="Deskripsi Filosofi &amp; Visi Studio (About Us)">
              <textarea
                data-testid="admin-about-desc-input"
                rows={3}
                className={inputCls}
                value={form.about_desc || ""}
                onChange={set("about_desc")}
                placeholder="Kami adalah agensi desain independen yang mengabungkan seni manipulasi gambar, identitas visual merek..."
              />
            </Field>

            <div className="grid gap-5 md:grid-cols-3">
              <Field label="Running Marquee (Pisahkan Koma)">
                <textarea
                  data-testid="admin-marquee-input"
                  rows={3}
                  className={inputCls}
                  value={form.marqueeText}
                  onChange={set("marqueeText")}
                  placeholder="Brand Identity, Visual Manipulation, Packaging Design, Motion Graphics"
                />
                <span className="text-[10px] text-[#7C8C85] mt-1 block">Tampil berputar di ticker beranda</span>
              </Field>

              <Field label="Skills / Keahlian (Pisahkan Koma)">
                <textarea
                  data-testid="admin-skills-input"
                  rows={3}
                  className={inputCls}
                  value={form.skillsText}
                  onChange={set("skillsText")}
                  placeholder="Visual Art Direction, Typography Architecture, Commercial Retouching"
                />
                <span className="text-[10px] text-[#7C8C85] mt-1 block">Tampil di badge keahlian profil</span>
              </Field>

              <Field label="Tools &amp; Software (Pisahkan Koma)">
                <textarea
                  data-testid="admin-tools-input"
                  rows={3}
                  className={inputCls}
                  value={form.toolsText}
                  onChange={set("toolsText")}
                  placeholder="Photoshop, Illustrator, Figma, Blender, After Effects"
                />
                <span className="text-[10px] text-[#7C8C85] mt-1 block">Tampil di deretan software agensi</span>
              </Field>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: STATISTIK & LAYANAN */}
      {contentSubTab === "stats_services" && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-3">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                <Layers size={18} className="text-[#F5B301]" />
                <span>Statistik Pencapaian &amp; Pilar Layanan Studio</span>
              </h3>
              <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                Atur angka pencapaian proyek dan daftar layanan utama yang tampil di beranda.
              </p>
            </div>

            {/* Statistik Counters */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301]">
                3 Counter Statistik Utama
              </span>
              <div className="grid gap-4 md:grid-cols-3">
                {(form.stats || []).map((s, i) => (
                  <div key={i} className="rounded-2xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/10 p-4 space-y-2 bg-[#F9F8F3] dark:bg-[#0E1812]">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#F5B301]">Metrik #{i + 1}</span>
                    <input
                      data-testid={`admin-stat-value-${i}`}
                      className={inputCls}
                      type="number"
                      value={s.value}
                      onChange={(e) => setStat(i, "value", e.target.value)}
                      placeholder="Nilai angka (e.g. 150)"
                    />
                    <input
                      data-testid={`admin-stat-suffix-${i}`}
                      className={inputCls}
                      value={s.suffix}
                      onChange={(e) => setStat(i, "suffix", e.target.value)}
                      placeholder="Suffix (e.g. + atau %)"
                    />
                    <input
                      data-testid={`admin-stat-label-${i}`}
                      className={inputCls}
                      value={s.label}
                      onChange={(e) => setStat(i, "label", e.target.value)}
                      placeholder="Label (e.g. Proyek Selesai)"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Services List */}
            <div className="pt-4 border-t border-[#1D4A2F]/10 dark:border-[#F5B301]/10 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301]">
                    Pilar Layanan Utama Studio ({form.services?.length || 0} Layanan)
                  </span>
                  <p className="text-[11px] text-[#7C8C85]">Tampil pada grid pilar layanan beranda</p>
                </div>
                <button
                  type="button"
                  data-testid="admin-add-service-button"
                  onClick={() => setForm({
                    ...form,
                    services: [
                      ...(form.services || []),
                      { icon: "PenTool", title: "Layanan Baru", desc: "Deskripsi kapabilitas layanan baru..." }
                    ]
                  })}
                  className="flex items-center gap-1.5 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] px-4 py-1.5 text-xs font-bold transition-transform hover:scale-105 cursor-pointer shadow-sm"
                >
                  <Plus size={13} />
                  <span>Tambah Layanan</span>
                </button>
              </div>

              <div className="space-y-3">
                {(form.services || []).map((s, i) => (
                  <div key={i} className="rounded-2xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/10 p-4 bg-[#F9F8F3] dark:bg-[#0E1812] space-y-3">
                    <div className="grid gap-3 md:grid-cols-[140px_1fr_40px]">
                      <select
                        data-testid={`admin-service-icon-${i}`}
                        className={inputCls}
                        value={s.icon}
                        onChange={(e) => setService(i, "icon", e.target.value)}
                      >
                        {ICON_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                      <input
                        data-testid={`admin-service-title-${i}`}
                        className={inputCls}
                        value={s.title}
                        onChange={(e) => setService(i, "title", e.target.value)}
                        placeholder="Judul layanan"
                      />
                      <button
                        type="button"
                        data-testid={`admin-service-delete-${i}`}
                        onClick={() => setForm({ ...form, services: form.services.filter((_, idx) => idx !== i) })}
                        aria-label="Hapus layanan"
                        className="grid h-10 w-10 place-items-center rounded-xl text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Hapus layanan"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <textarea
                      data-testid={`admin-service-desc-${i}`}
                      rows={2}
                      className={inputCls}
                      value={s.desc}
                      onChange={(e) => setService(i, "desc", e.target.value)}
                      placeholder="Deskripsi pengerjaan layanan..."
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 5: KONTAK & TAUTAN TERINTEGRASI */}
      {contentSubTab === "links" && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-3">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
                <Globe size={18} className="text-[#F5B301]" />
                <span>Tautan Media Sosial, Portfolio &amp; Jalur Kontak Resmi</span>
              </h3>
              <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                Seluruh tautan ini terhubung ke tombol aksi di header, footer, dan menu kontak.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">Link UpWork / Marketplace</span>
                  {form.social_upwork && (
                    <a
                      href={form.social_upwork}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Buka Link</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
                <input
                  data-testid="admin-social-upwork-input"
                  className={inputCls}
                  value={form.social_upwork || ""}
                  onChange={set("social_upwork")}
                  placeholder="https://upwork.com/freelancers/~01xxx"
                />
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">Link Website / Domain Resmi</span>
                  {form.social_website && (
                    <a
                      href={form.social_website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Buka Link</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
                <input
                  data-testid="admin-social-Website-input"
                  className={inputCls}
                  value={form.social_website || ""}
                  onChange={set("social_website")}
                  placeholder="https://unforeseen.agency"
                />
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">Link Instagram Studio</span>
                  {form.social_instagram && (
                    <a
                      href={form.social_instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Buka IG</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
                <input
                  className={inputCls}
                  value={form.social_instagram || ""}
                  onChange={set("social_instagram")}
                  placeholder="https://instagram.com/unforeseen.studioo"
                />
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">Link WhatsApp Direct</span>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Test Chat WA</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
                <input
                  className={inputCls}
                  value={form.whatsapp || ""}
                  onChange={set("whatsapp")}
                  placeholder="6283188412473"
                />
              </div>
            </div>

            {/* Client Portal Link Shortcut */}
            <div className="p-4 rounded-2xl bg-[#091B11] border border-[#173824] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-white">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-[#F5B301]">Client Portal Lacak Progres:</span>
                <p className="text-[11px] text-[#A8BCB0]">Halaman khusus klien untuk melihat progres dan briefing proyek mereka.</p>
              </div>
              <a
                href="/portal-progres"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5B301] text-[#123320] text-xs font-bold hover:scale-105 transition-transform shrink-0"
              >
                <span>Buka /portal-progres</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Save Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pt-6">
        <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
          Semua perubahan teks, media aset, dan link akan langsung disinkronkan ke seluruh halaman website.
        </p>
        <button
          data-testid="admin-save-changes-button"
          onClick={save}
          disabled={saving}
          className="flex items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-8 py-3 text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 disabled:opacity-60 shadow-lg cursor-pointer"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          <span>Save Setting (Simpan Semua Perubahan)</span>
        </button>
      </div>

      {/* Sticky Floating Save Bar on viewport */}
      <div className="sticky bottom-4 sm:bottom-6 z-30 flex justify-center pointer-events-auto">
        <div className="flex items-center gap-3 sm:gap-4 rounded-full border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-white/95 dark:bg-[#14221A]/95 px-5 py-2.5 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-[#1A221E] dark:text-[#F4F6F4]">
              Data, Media &amp; Link Siap Disimpan
            </span>
          </div>
          <button
            type="button"
            data-testid="admin-floating-save-button"
            onClick={save}
            disabled={saving}
            className="flex items-center gap-1.5 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-1.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 disabled:opacity-60 shadow cursor-pointer"
          >
            {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
            <span>Save Setting</span>
          </button>
        </div>
      </div>
    </div>
  );
}



const EMPTY_CLIENT = {
  name: "",
  category: "Brand Identity",
  logo: "",
  website: "",
  description: "",
};

function TopClientBrandTab({ items, onSaved, registerSaveAction }) {
  const { mediaUrl } = useSite();
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [clientSearch, setClientSearch] = useState("");

  // Sorted items
  const clientList = [...(items || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  const filteredClients = clientList.filter((c) =>
    (c.name || "").toLowerCase().includes(clientSearch.toLowerCase()) ||
    (c.category || "").toLowerCase().includes(clientSearch.toLowerCase())
  );

  const save = async () => {
    if (!editing || !editing.name.trim()) return toast.error("Nama brand wajib diisi");
    setSaving(true);
    try {
      if (editing.id) {
        await adminHttp.put(`${API}/clients/${editing.id}`, editing);
      } else {
        await adminHttp.post(`${API}/clients`, {
          ...editing,
          order: clientList.length + 1,
        });
      }
      toast.success("Brand klien tersimpan");
      setEditing(null);
      onSaved();
    } catch {
      toast.error("Gagal menyimpan brand klien");
    } finally {
      setSaving(false);
    }
  };

  const editingRef = useRef(editing);
  editingRef.current = editing;
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => {
        if (editingRef.current) return saveRef.current();
        toast.info("Perubahan brand klien tersimpan secara otomatis.");
      });
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  const remove = async (id) => {
    if (!window.confirm("Hapus brand klien ini?")) return;
    try {
      await adminHttp.delete(`${API}/clients/${id}`);
      toast.success("Brand klien dihapus");
      onSaved();
    } catch {
      toast.error("Gagal menghapus brand klien");
    }
  };

  const move = async (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= clientList.length) return;
    const newItems = [...clientList];
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    const updated = newItems.map((item, idx) => ({ ...item, order: idx + 1 }));

    setReordering(true);
    try {
      await adminHttp.put(`${API}/clients`, { clients: updated });
      toast.success("Urutan brand klien diperbarui");
      onSaved();
    } catch {
      toast.error("Gagal mengubah urutan");
    } finally {
      setReordering(false);
    }
  };

  return (
    <div className="space-y-6" data-testid="admin-clients-manager">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/15 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Kelola Top Client Brand
            </h2>
            <span className="rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#1D4A2F] dark:text-[#F5B301]">
              Total {clientList.length} Brand
            </span>
          </div>
          <p className="mt-1 text-xs text-[#7C8C85] dark:text-[#7C9487]">
            Tambah, atur urutan, dan kelola logo brand atau partner bisnis yang Anda tampilkan di menu Brand Klien beranda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[180px] sm:min-w-[220px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7C8C85]" />
            <input
              type="text"
              value={clientSearch}
              onChange={(e) => setClientSearch(e.target.value)}
              placeholder="Cari brand klien..."
              className="w-full rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] pl-8 pr-3 py-1.5 text-xs outline-none focus:border-[#F5B301]"
            />
          </div>

          <button
            data-testid="admin-add-client-button"
            onClick={() => setEditing({ ...EMPTY_CLIENT })}
            className="flex shrink-0 items-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 shadow-sm cursor-pointer"
          >
            <Plus size={15} /> Tambah Brand Klien
          </button>
        </div>
      </div>

      {filteredClients.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#1D4A2F]/20 dark:border-[#F5B301]/20 p-12 text-center">
          <Building2 size={36} className="mx-auto mb-3 text-[#7C8C85] opacity-50" />
          <p className="font-semibold text-sm text-[#1A221E] dark:text-[#F4F6F4]">
            {clientSearch ? `Tidak ditemukan brand dengan kata "${clientSearch}"` : "Belum ada brand klien"}
          </p>
          <p className="mt-1 text-xs text-[#7C8C85]">
            {clientSearch ? "Coba ubah kata kunci pencarian" : "Klik tombol di atas untuk menambahkan brand klien pertama Anda."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client, i) => (
            <div
              key={client.id || i}
              data-testid={`admin-client-item-${i}`}
              className="flex flex-col justify-between rounded-2xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 bg-white dark:bg-[#14221A] p-5 shadow-sm space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 text-[11px] font-bold text-[#1D4A2F] dark:text-[#F5B301]">
                      #{i + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-[#7C8C85] dark:text-[#7C9487] uppercase tracking-wider">
                      {client.category || "Client Brand"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      data-testid={`admin-client-move-up-${i}`}
                      title="Pindah ke Atas"
                      onClick={() => move(i, -1)}
                      disabled={i === 0 || reordering}
                      className="grid h-7 w-7 place-items-center rounded-lg border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 text-xs transition-colors hover:bg-[#F5B301]/10 disabled:opacity-30"
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button
                      type="button"
                      data-testid={`admin-client-move-down-${i}`}
                      title="Pindah ke Bawah"
                      onClick={() => move(i, 1)}
                      disabled={i === clientList.length - 1 || reordering}
                      className="grid h-7 w-7 place-items-center rounded-lg border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 text-xs transition-colors hover:bg-[#F5B301]/10 disabled:opacity-30"
                    >
                      <ChevronDown size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/25 overflow-hidden shadow-inner">
                    {client.logo ? (
                      <img src={mediaUrl(client.logo)} alt={client.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="font-display font-extrabold text-base text-[#1D4A2F] dark:text-[#F5B301]">
                        {client.name ? client.name.slice(0, 2).toUpperCase() : "CB"}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display font-bold text-base truncate text-[#1A221E] dark:text-[#F4F6F4]">
                      {client.name}
                    </h4>
                    {client.website ? (
                      <a
                        href={client.website}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#1D4A2F] dark:text-[#F5B301] hover:underline truncate max-w-full"
                      >
                        <span className="truncate">{client.website.replace(/^https?:\/\//, "")}</span>
                        <ExternalLink size={10} className="shrink-0" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-[#7C8C85]">Tanpa website</span>
                    )}
                  </div>
                </div>

                {client.description && (
                  <p className="text-xs leading-relaxed text-[#5F7067] dark:text-[#A8BCB0] line-clamp-2">
                    {client.description}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#1D4A2F]/10 dark:border-[#F5B301]/10">
                <button
                  type="button"
                  data-testid={`admin-edit-client-button-${client.id}`}
                  onClick={() => setEditing({ ...client })}
                  className="flex items-center gap-1.5 rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 px-3.5 py-1.5 text-xs font-semibold transition-colors hover:border-[#F5B301]"
                >
                  <Pencil size={12} /> Edit
                </button>
                <button
                  type="button"
                  data-testid={`admin-delete-client-button-${client.id}`}
                  onClick={() => remove(client.id)}
                  className="flex items-center gap-1.5 rounded-full border border-red-500/30 px-3.5 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500/10"
                >
                  <Trash2 size={12} /> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Add / Edit Client Brand */}
      {editing && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setEditing(null)}
        >
          <div
            data-testid="admin-client-modal"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#F9F8F3] dark:bg-[#14221A] p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">
                {editing.id ? "Edit Top Client Brand" : "Tambah Top Client Brand"}
              </h3>
              <button
                data-testid="admin-client-modal-close"
                onClick={() => setEditing(null)}
                aria-label="Tutup"
                className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-[#F5B301]/20"
              >
                <X size={17} />
              </button>
            </div>

            <div className="space-y-4">
              <Field label="Nama Brand">
                <input
                  data-testid="admin-client-name-input"
                  className={inputCls}
                  value={editing.name || ""}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  placeholder="Contoh: Jawak Flower, Radol Store"
                />
              </Field>

              <Field label="Kategori / Industri">
                <input
                  data-testid="admin-client-category-input"
                  className={inputCls}
                  value={editing.category || ""}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  placeholder="Contoh: Florist & Lifestyle, Gaming, Web3 Art"
                />
              </Field>

              <MediaField
                label="logo-client"
                value={editing.logo || ""}
                onChange={(v) => setEditing({ ...editing, logo: v })}
                accept="image/*"
              />

              <Field label="Link Website / Media Sosial">
                <input
                  data-testid="admin-client-website-input"
                  className={inputCls}
                  value={editing.website || ""}
                  onChange={(e) => setEditing({ ...editing, website: e.target.value })}
                  placeholder="https://instagram.com/brand atau https://brand.com"
                />
              </Field>

              <Field label="Deskripsi / Layanan yang Dikerjakan">
                <textarea
                  data-testid="admin-client-desc-input"
                  rows={3}
                  className={inputCls}
                  value={editing.description || ""}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  placeholder="Contoh: Desain identitas visual menyeluruh, label kemasan produk, dan materi promosi digital."
                />
              </Field>

              <button
                type="button"
                data-testid="admin-client-save-button"
                onClick={save}
                disabled={saving}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] py-3 text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                Simpan Brand Klien
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const EMPTY_PROJECT = { title: "", category: "Design Grafis", type: "image", url: "", videoUrl: "", description: "", images: [], link: "" };

function PortfolioTab({ items, categories, onSaved, registerSaveAction }) {
  const { mediaUrl } = useSite();
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [isGalleryPickerOpen, setIsGalleryPickerOpen] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [portfolioSearch, setPortfolioSearch] = useState("");
  const [portfolioCategory, setPortfolioCategory] = useState("all");

  // Category Management State
  const [newCategoryName, setNewCategoryName] = useState("");
  const [savingCategory, setSavingCategory] = useState(false);
  const [renamingCat, setRenamingCat] = useState(null); // { oldName, value }
  const [confirmDeleteCat, setConfirmDeleteCat] = useState(null);
  const [showModalNewCat, setShowModalNewCat] = useState(false);
  const [modalNewCatName, setModalNewCatName] = useState("");

  const categoryList = (() => {
    const base = Array.isArray(categories) && categories.length > 0 ? [...categories] : [...DEFAULT_PORTFOLIO_CATEGORIES];
    (items || []).forEach((item) => {
      const cat = typeof item?.category === "string" ? item.category.trim() : "";
      if (cat && !base.some((c) => c.toLowerCase() === cat.toLowerCase())) {
        base.push(cat);
      }
    });
    return base;
  })();

  const handleAddCategory = async (nameToAdd = newCategoryName, fromModal = false) => {
    const trimmed = (nameToAdd || "").trim();
    if (!trimmed) return toast.error("Nama kategori baru wajib diisi");
    if (categoryList.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      return toast.error(`Kategori "${trimmed}" sudah ada`);
    }
    setSavingCategory(true);
    try {
      await adminHttp.post(`${API}/portfolio-categories`, { name: trimmed });
      toast.success(`Kategori "${trimmed}" berhasil ditambahkan!`);
      if (fromModal) {
        setModalNewCatName("");
        setShowModalNewCat(false);
        if (editing) setEditing({ ...editing, category: trimmed });
      } else {
        setNewCategoryName("");
      }
      onSaved();
    } catch (err) {
      toast.error(err?.response?.data?.error || "Gagal menambahkan kategori");
    }
    setSavingCategory(false);
  };

  const handleMoveCategory = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= categoryList.length) return;
    const nextList = [...categoryList];
    const [moved] = nextList.splice(index, 1);
    nextList.splice(target, 0, moved);
    setSavingCategory(true);
    try {
      await adminHttp.put(`${API}/portfolio-categories`, { categories: nextList });
      toast.success("Urutan baris kategori diperbarui");
      onSaved();
    } catch {
      toast.error("Gagal mengubah urutan kategori");
    }
    setSavingCategory(false);
  };

  const handleRenameCategory = async () => {
    if (!renamingCat) return;
    const oldName = renamingCat.oldName;
    const newName = (renamingCat.value || "").trim();
    if (!newName) return toast.error("Nama kategori tidak boleh kosong");
    if (newName === oldName) {
      setRenamingCat(null);
      return;
    }
    setSavingCategory(true);
    try {
      await adminHttp.put(`${API}/portfolio-categories/rename`, { oldName, newName });
      toast.success(`Kategori "${oldName}" diubah menjadi "${newName}"`);
      if (portfolioCategory === oldName) setPortfolioCategory(newName);
      setRenamingCat(null);
      onSaved();
    } catch (err) {
      toast.error(err?.response?.data?.error || "Gagal mengganti nama kategori");
    }
    setSavingCategory(false);
  };

  const handleDeleteCategory = async (catName) => {
    const count = (items || []).filter((i) => i.category === catName).length;
    if (count > 0 && confirmDeleteCat !== catName) {
      setConfirmDeleteCat(catName);
      toast.info(`Kategori "${catName}" masih memiliki ${count} proyek. Klik ikon hapus sekali lagi untuk konfirmasi.`);
      return;
    }
    setSavingCategory(true);
    try {
      await adminHttp.delete(`${API}/portfolio-categories/${encodeURIComponent(catName)}`);
      toast.success(`Kategori "${catName}" dihapus dari daftar baris`);
      setConfirmDeleteCat(null);
      if (portfolioCategory === catName) setPortfolioCategory("all");
      onSaved();
    } catch {
      toast.error("Gagal menghapus kategori");
    }
    setSavingCategory(false);
  };

  const filteredProjects = (items || []).filter((item) => {
    const matchSearch =
      (item.title || "").toLowerCase().includes(portfolioSearch.toLowerCase()) ||
      (item.description || "").toLowerCase().includes(portfolioSearch.toLowerCase()) ||
      (item.category || "").toLowerCase().includes(portfolioSearch.toLowerCase());
    const matchCategory = portfolioCategory === "all" || item.category === portfolioCategory;
    return matchSearch && matchCategory;
  });

  const save = async () => {
    if (!editing || !editing.title.trim()) return toast.error("Judul wajib diisi");
    setSaving(true);
    try {
      const payload = {
        ...editing,
        images: Array.isArray(editing.images) ? editing.images : [],
      };
      if (editing.id) await adminHttp.put(`${API}/portfolio/${editing.id}`, payload);
      else await adminHttp.post(`${API}/portfolio`, { ...payload, order: items.length + 1 });
      toast.success("Proyek, galeri media & tautan berhasil tersimpan!");
      setEditing(null);
      onSaved();
    } catch {
      toast.error("Gagal menyimpan proyek");
    }
    setSaving(false);
  };

  const editingRef = useRef(editing);
  editingRef.current = editing;
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => {
        if (editingRef.current) return saveRef.current();
        toast.info("Perubahan portofolio tersimpan secara otomatis.");
      });
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  const remove = async (id) => {
    if (!window.confirm("Hapus proyek ini?")) return;
    try {
      await adminHttp.delete(`${API}/portfolio/${id}`);
      toast.success("Proyek dihapus");
      onSaved();
    } catch {
      toast.error("Gagal menghapus");
    }
  };

  const handleGalleryUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingGallery(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await adminHttp.post(`${API}/upload`, fd);
      const curImages = editing.images || [];
      setEditing({ ...editing, images: [...curImages, res.data.url] });
      toast.success("Foto tambahan berhasil diunggah!");
    } catch {
      toast.error("Gagal mengunggah foto tambahan");
    } finally {
      setUploadingGallery(false);
      e.target.value = "";
    }
  };

  const addManualImageUrl = () => {
    if (!newImageUrl.trim()) return;
    const curImages = editing.images || [];
    if (!curImages.includes(newImageUrl.trim())) {
      setEditing({ ...editing, images: [...curImages, newImageUrl.trim()] });
      setNewImageUrl("");
      toast.success("Foto ditambahkan ke galeri");
    }
  };

  return (
    <div className="space-y-6" data-testid="admin-portfolio-manager">
      {/* Top Header & Search Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/15 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Portfolio Karya &amp; Galeri Media
            </h2>
            <span className="rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#1D4A2F] dark:text-[#F5B301]">
              Total {(items || []).length} Karya
            </span>
          </div>
          <p className="mt-1 text-xs text-[#7C8C85] dark:text-[#7C9487]">
            Kelola foto cover, video, multi-foto dalam satu popup, dan tautan eksternal (Behance/Demo).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[170px] sm:min-w-[210px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7C8C85]" />
            <input
              type="text"
              value={portfolioSearch}
              onChange={(e) => setPortfolioSearch(e.target.value)}
              placeholder="Cari karya..."
              className="w-full rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] pl-8 pr-3 py-1.5 text-xs outline-none focus:border-[#F5B301]"
            />
          </div>

          <select
            value={portfolioCategory}
            onChange={(e) => setPortfolioCategory(e.target.value)}
            className="rounded-full border border-[#1D4A2F]/20 bg-white px-3 py-1.5 text-xs text-[#18181B] outline-none focus:border-[#F5B301]"
          >
            <option value="all">Semua Kategori</option>
            {categoryList.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <button
            data-testid="admin-add-project-button"
            onClick={() => setEditing({ ...EMPTY_PROJECT, category: categoryList[0] || "Design Grafis" })}
            className="flex items-center gap-2 rounded-full bg-[#1D4A2F] px-5 py-2 text-xs sm:text-sm font-bold text-white transition-transform hover:scale-105 cursor-pointer shadow-sm"
          >
            <Plus size={15} /> Tambah Proyek
          </button>
        </div>
      </div>

      {/* Category Rows Manager & Tambah Kategori Baru */}
      <div className="rounded-2xl border border-stone-200 bg-stone-50/90 p-4 sm:p-5 space-y-4 shadow-xs" data-testid="admin-portfolio-categories-manager">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Tag size={15} className="text-[#1D4A2F]" />
              <h3 className="font-display text-sm sm:text-base font-bold text-[#18181B]">
                Kelola Baris Kategori Featured Projects
              </h3>
              <span className="rounded-full bg-[#F5B301]/20 px-2 py-0.5 text-[10px] font-bold text-[#1D4A2F]">
                {categoryList.length} Baris Aktif
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Setiap kategori tampil sebagai baris slider horizontal dengan garis pembatas di halaman Featured Projects.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddCategory(newCategoryName, false);
            }}
            className="flex items-center gap-2 w-full md:w-auto"
          >
            <input
              type="text"
              data-testid="admin-new-category-input"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Nama kategori baru..."
              className="flex-1 md:w-56 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs text-[#18181B] placeholder-stone-400 outline-none focus:border-[#1D4A2F]"
            />
            <button
              type="submit"
              data-testid="admin-add-category-button"
              disabled={savingCategory}
              className="shrink-0 flex items-center gap-1.5 rounded-full bg-[#F5B301] hover:bg-[#e5a800] px-4 py-2 text-xs font-bold text-[#122418] transition-transform hover:scale-105 cursor-pointer shadow-xs disabled:opacity-60"
            >
              {savingCategory ? <Loader2 size={13} className="animate-spin" /> : <Plus size={14} />}
              <span>Tambah Kategori</span>
            </button>
          </form>
        </div>

        {/* Interactive Category Chips with Reorder, Rename, Delete */}
        <div className="flex flex-wrap items-center gap-2">
          {categoryList.map((cat, idx) => {
            const count = (items || []).filter((i) => i.category === cat).length;
            const isRenaming = renamingCat?.oldName === cat;
            const isConfirmingDel = confirmDeleteCat === cat;

            if (isRenaming) {
              return (
                <div
                  key={cat}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1D4A2F] bg-white px-2.5 py-1 shadow-xs"
                >
                  <input
                    type="text"
                    autoFocus
                    value={renamingCat.value}
                    onChange={(e) => setRenamingCat({ ...renamingCat, value: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleRenameCategory();
                      } else if (e.key === "Escape") {
                        setRenamingCat(null);
                      }
                    }}
                    className="w-32 text-xs font-semibold text-[#18181B] outline-none bg-transparent"
                  />
                  <button
                    type="button"
                    onClick={handleRenameCategory}
                    className="grid h-5 w-5 place-items-center rounded-full bg-[#1D4A2F] text-white cursor-pointer"
                    title="Simpan Nama"
                  >
                    <Check size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenamingCat(null)}
                    className="grid h-5 w-5 place-items-center rounded-full bg-stone-200 text-stone-700 cursor-pointer"
                    title="Batal"
                  >
                    <X size={11} />
                  </button>
                </div>
              );
            }

            return (
              <div
                key={cat}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all shadow-2xs ${
                  isConfirmingDel
                    ? "border-red-400 bg-red-50 text-red-700"
                    : "border-stone-200 bg-white text-[#18181B]"
                }`}
              >
                <button
                  type="button"
                  disabled={idx === 0 || savingCategory}
                  onClick={() => handleMoveCategory(idx, -1)}
                  className="text-stone-400 hover:text-[#1D4A2F] disabled:opacity-25 cursor-pointer disabled:cursor-default"
                  title="Geser urutan ke kiri"
                >
                  <ChevronLeft size={13} />
                </button>
                <button
                  type="button"
                  disabled={idx === categoryList.length - 1 || savingCategory}
                  onClick={() => handleMoveCategory(idx, 1)}
                  className="text-stone-400 hover:text-[#1D4A2F] disabled:opacity-25 cursor-pointer disabled:cursor-default"
                  title="Geser urutan ke kanan"
                >
                  <ChevronRight size={13} />
                </button>

                <span
                  onClick={() => setPortfolioCategory(portfolioCategory === cat ? "all" : cat)}
                  className="cursor-pointer hover:text-[#1D4A2F] pl-0.5"
                  title="Klik untuk filter proyek dalam kategori ini"
                >
                  {cat}
                </span>
                <span className="rounded-full bg-[#1D4A2F]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#1D4A2F]">
                  {count}
                </span>

                <button
                  type="button"
                  onClick={() => setRenamingCat({ oldName: cat, value: cat })}
                  className="ml-0.5 text-stone-400 hover:text-[#1D4A2F] cursor-pointer"
                  title="Ubah nama kategori"
                >
                  <Pencil size={11} />
                </button>
                <button
                  type="button"
                  disabled={savingCategory}
                  onClick={() => handleDeleteCategory(cat)}
                  className={`cursor-pointer transition-colors ${
                    isConfirmingDel ? "text-red-600 font-bold" : "text-stone-400 hover:text-red-500"
                  }`}
                  title={isConfirmingDel ? "Klik lagi untuk konfirmasi hapus" : "Hapus kategori"}
                >
                  {isConfirmingDel ? <Check size={12} /> : <X size={12} />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#1D4A2F]/20 dark:border-[#F5B301]/20 p-12 text-center">
          <Images size={36} className="mx-auto mb-3 text-[#7C8C85] opacity-50" />
          <p className="font-semibold text-sm text-[#1A221E] dark:text-[#F4F6F4]">
            {portfolioSearch || portfolioCategory !== "all" ? "Tidak ada karya yang sesuai filter" : "Belum ada karya portofolio"}
          </p>
          <p className="mt-1 text-xs text-[#7C8C85]">
            Klik tombol Tambah Proyek di atas untuk membuat karya baru.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((item, idx) => (
            <div key={item.id ? `${item.id}-${idx}` : idx} className="overflow-hidden rounded-2xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/10 bg-white dark:bg-[#1A2E23] shadow-xs flex flex-col justify-between">
              <div>
                <div className="relative h-44 bg-black/40">
                  <img src={mediaUrl(item.url)} alt={item.title} className="h-full w-full object-cover" />
                  <div className="absolute left-3 top-3 flex items-center gap-1.5 flex-wrap">
                    <span className="rounded-full bg-[#F5B301] px-2.5 py-0.5 text-[10px] font-bold text-[#1D4A2F] shadow-xs">
                      {item.type === "video" ? "Video" : "Gambar"}
                    </span>
                    {item.images && item.images.length > 0 && (
                      <span className="rounded-full bg-black/75 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white border border-white/20 shadow-xs flex items-center gap-1">
                        <Images size={11} className="text-[#F5B301]" />
                        <span>{item.images.length + 1} Foto</span>
                      </span>
                    )}
                  </div>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute right-3 top-3 rounded-full bg-black/75 backdrop-blur-md p-1.5 text-white hover:text-[#F5B301] border border-white/20 shadow-xs"
                      title="Buka Tautan Eksternal"
                    >
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-display font-bold text-sm line-clamp-1 text-[#1A221E] dark:text-[#F4F6F4]">{item.title}</p>
                  <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] mt-0.5">{item.category}</p>
                  {item.description && (
                    <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0] line-clamp-2 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="p-4 pt-0 border-t border-stone-100 dark:border-white/5 flex items-center justify-between mt-2">
                <span className="text-[10px] font-mono text-[#7C8C85]">
                  {item.link ? "Ada Link Demo" : "Tanpa Link"}
                </span>
                <div className="flex gap-2">
                  <button
                    data-testid={`admin-edit-project-button-${item.id}`}
                    onClick={() => setEditing({ ...item, images: item.images || [] })}
                    className="flex items-center gap-1.5 rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 px-3.5 py-1.5 text-xs font-semibold transition-colors hover:border-[#F5B301] cursor-pointer"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    data-testid={`admin-delete-project-button-${item.id}`}
                    onClick={() => remove(item.id)}
                    className="flex items-center gap-1.5 rounded-full border border-red-500/30 px-3.5 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 size={12} /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Add Modal */}
      {editing && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setEditing(null)}>
          <div
            data-testid="admin-project-modal"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-[#F9F8F3] dark:bg-[#14221A] p-6 sm:p-8 border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#1D4A2F]/10 dark:border-white/10 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold">{editing.id ? "Edit Proyek, Media & Tautan" : "Proyek Baru"}</h3>
                <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] mt-0.5">
                  Dapat memuat banyak foto yang tampil bersamaan dalam 1 kotak saat pengunjung menekan "Lihat Detail".
                </p>
              </div>
              <button data-testid="admin-project-modal-close" onClick={() => setEditing(null)} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-[#F5B301]/20 cursor-pointer">
                <X size={17} />
              </button>
            </div>

            <div className="space-y-4">
              <Field label="Judul Proyek"><input data-testid="admin-project-title-input" className={inputCls} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Contoh: Brand Identity Jawak Coffee" /></Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-[#18181B]">Kategori</label>
                    <button
                      type="button"
                      onClick={() => setShowModalNewCat((prev) => !prev)}
                      className="text-[11px] font-bold text-[#1D4A2F] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Plus size={11} />
                      <span>{showModalNewCat ? "Batal" : "Kategori Baru"}</span>
                    </button>
                  </div>
                  {showModalNewCat ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={modalNewCatName}
                        onChange={(e) => setModalNewCatName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddCategory(modalNewCatName, true);
                          }
                        }}
                        placeholder="Nama kategori..."
                        className={inputCls}
                      />
                      <button
                        type="button"
                        disabled={savingCategory}
                        onClick={() => handleAddCategory(modalNewCatName, true)}
                        className="shrink-0 rounded-xl bg-[#F5B301] px-3 py-2.5 text-xs font-bold text-[#122418] cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  ) : (
                    <select data-testid="admin-project-category-select" className={inputCls} value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                      {categoryList.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  )}
                </div>
                <Field label="Tipe Utama">
                  <select data-testid="admin-project-type-select" className={inputCls} value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })}>
                    <option value="image">Gambar / Galeri Foto</option>
                    <option value="video">Video + Galeri</option>
                  </select>
                </Field>
              </div>

              {/* 1. Foto Cover Utama */}
              <div className="rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white/60 dark:bg-black/20 p-4 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301] block">
                  Foto Utama / Cover Proyek (Tampil di Grid &amp; Thumbnail)
                </span>
                <MediaField label="cover-proyek" value={editing.url} onChange={(v) => setEditing({ ...editing, url: v })} accept="image/*" />
              </div>

              {/* 2. File Video (Opsional jika Tipe Video) */}
              {editing.type === "video" && (
                <div className="rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white/60 dark:bg-black/20 p-4 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301] block">
                    File Video Utama (MP4 / WebM)
                  </span>
                  <MediaField label="file-video" value={editing.videoUrl} onChange={(v) => setEditing({ ...editing, videoUrl: v })} accept="video/*" />
                </div>
              )}

              {/* 3. GALERI FOTO TAMBAHAN (BANYAK FOTO DALAM 1 KOTAK MODAL) */}
              <div className="rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-white/80 dark:bg-black/30 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Images size={16} className="text-[#1D4A2F] dark:text-[#F5B301]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301]">
                      Foto Tambahan dalam 1 Kotak ({((editing.images || []).length + (editing.url ? 1 : 0))} Foto Aktif)
                    </span>
                  </div>
                  <span className="text-[10px] text-[#7C8C85] dark:text-[#7C9487]">Swipeable di Detail</span>
                </div>

                <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487]">
                  Tambahkan foto detail, mockup kemasan, atau variasi desain lainnya untuk proyek ini. Seluruh foto akan muncul dalam 1 kotak pop-up dengan tombol geser dan thumbnail di beranda.
                </p>

                {/* Previews of added gallery images */}
                {(editing.images || []).length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 pt-1">
                    {(editing.images || []).map((imgUrl, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden aspect-square border border-[#1D4A2F]/20 dark:border-white/20 bg-black/40 shadow-xs">
                        <img src={mediaUrl(imgUrl)} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            const newImgs = (editing.images || []).filter((_, i) => i !== idx);
                            setEditing({ ...editing, images: newImgs });
                            toast.info("Foto dihapus dari galeri");
                          }}
                          className="absolute top-1 right-1 h-6 w-6 rounded-full bg-red-600/90 hover:bg-red-700 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-sm cursor-pointer"
                          title="Hapus foto ini"
                        >
                          <Trash2 size={12} />
                        </button>
                        <span className="absolute bottom-1 left-1 bg-black/75 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-white">
                          #{idx + 2}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Actions to add more photos */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsGalleryPickerOpen(true)}
                    className="flex items-center gap-1.5 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white dark:bg-[#1A2E23] px-3.5 py-2 text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4] hover:border-[#F5B301] transition-colors cursor-pointer"
                  >
                    <FolderSync size={13} className="text-[#1D4A2F] dark:text-[#F5B301]" />
                    <span>Pilih dari Galeri Media</span>
                  </button>

                  <label className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-3.5 py-2 text-xs font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105">
                    {uploadingGallery ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
                    <span>Upload Foto Tambahan</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleGalleryUpload} />
                  </label>
                </div>

                {/* Manual URL input fallback */}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Atau tempel URL gambar (/api/files/... atau https://...)"
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={addManualImageUrl}
                    disabled={!newImageUrl.trim()}
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-stone-200 dark:bg-stone-800 text-xs font-bold hover:bg-[#F5B301] hover:text-[#122418] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    + Tambah
                  </button>
                </div>

                <MediaPickerModal
                  isOpen={isGalleryPickerOpen}
                  onClose={() => setIsGalleryPickerOpen(false)}
                  onSelect={(url) => {
                    const cur = editing.images || [];
                    if (!cur.includes(url)) {
                      setEditing({ ...editing, images: [...cur, url] });
                      toast.success("Foto ditambahkan ke galeri proyek");
                    }
                  }}
                  accept="image/*"
                />
              </div>

              {/* 4. Link Eksternal Proyek (Behance / Dribbble / Demo) */}
              <Field label="Link Eksternal Proyek (Behance / Dribbble / Demo Live)">
                <input
                  type="text"
                  className={inputCls}
                  value={editing.link || ""}
                  onChange={(e) => setEditing({ ...editing, link: e.target.value })}
                  placeholder="https://behance.net/gallery/... atau https://proyek.com"
                />
              </Field>

              <Field label="Deskripsi Proyek"><textarea data-testid="admin-project-desc-input" rows={3} className={inputCls} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} placeholder="Jelaskan konsep, filosofi desain, dan deliverables proyek..." /></Field>
              
              <button
                data-testid="admin-project-save-button"
                onClick={save}
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] py-3 text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-[1.02] disabled:opacity-60 shadow-lg cursor-pointer"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                <span>Simpan Proyek &amp; Foto</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const EMPTY_TESTI = { name: "", role: "", company: "", avatar: "", rating: 5, text: "", link: "" };

function TestimonialsTab({ items, onSaved, registerSaveAction }) {
  const { mediaUrl } = useSite();
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [searchTesti, setSearchTesti] = useState("");

  const filteredTestimonials = (items || []).filter((t) =>
    (t.name || "").toLowerCase().includes(searchTesti.toLowerCase()) ||
    (t.role || "").toLowerCase().includes(searchTesti.toLowerCase()) ||
    (t.company || "").toLowerCase().includes(searchTesti.toLowerCase()) ||
    (t.text || "").toLowerCase().includes(searchTesti.toLowerCase())
  );

  const save = async () => {
    if (!editing || !editing.name.trim() || !editing.text.trim()) return toast.error("Nama dan teks ulasan wajib diisi");
    setSaving(true);
    try {
      if (editing.id) await adminHttp.put(`${API}/testimonials/${editing.id}`, editing);
      else await adminHttp.post(`${API}/testimonials`, editing);
      toast.success("Testimoni klien berhasil tersimpan!");
      setEditing(null);
      onSaved();
    } catch {
      toast.error("Gagal menyimpan testimoni");
    }
    setSaving(false);
  };

  const editingRef = useRef(editing);
  editingRef.current = editing;
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => {
        if (editingRef.current) return saveRef.current();
        toast.info("Perubahan testimoni tersimpan secara otomatis.");
      });
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  const remove = async (id) => {
    if (!window.confirm("Hapus ulasan testimoni ini?")) return;
    try {
      await adminHttp.delete(`${API}/testimonials/${id}`);
      toast.success("Testimoni dihapus");
      onSaved();
    } catch {
      toast.error("Gagal menghapus");
    }
  };

  return (
    <div className="space-y-6" data-testid="admin-testimonials-manager">
      {/* Header Bar with Search & Add */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/15 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Kelola Testimoni &amp; Ulasan Klien
            </h2>
            <span className="rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#1D4A2F] dark:text-[#F5B301]">
              Total {(items || []).length} Testimoni
            </span>
          </div>
          <p className="mt-1 text-xs text-[#7C8C85] dark:text-[#7C9487]">
            Tampilkan ulasan nyata, avatar foto klien, nama perusahaan, dan rating kepuasan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[180px] sm:min-w-[220px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7C8C85]" />
            <input
              type="text"
              value={searchTesti}
              onChange={(e) => setSearchTesti(e.target.value)}
              placeholder="Cari nama / ulasan..."
              className="w-full rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] pl-8 pr-3 py-1.5 text-xs outline-none focus:border-[#F5B301]"
            />
          </div>

          <button
            data-testid="admin-add-testimonial-button"
            onClick={() => setEditing({ ...EMPTY_TESTI })}
            className="flex items-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 shadow-sm cursor-pointer"
          >
            <Plus size={15} /> Tambah Testimoni
          </button>
        </div>
      </div>

      {filteredTestimonials.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#1D4A2F]/20 dark:border-[#F5B301]/20 p-12 text-center">
          <MessageSquare size={36} className="mx-auto mb-3 text-[#7C8C85] opacity-50" />
          <p className="font-semibold text-sm text-[#1A221E] dark:text-[#F4F6F4]">
            {searchTesti ? `Tidak ditemukan ulasan dengan kata "${searchTesti}"` : "Belum ada testimoni klien"}
          </p>
          <p className="mt-1 text-xs text-[#7C8C85]">
            Klik tombol Tambah Testimoni di atas untuk menambahkan ulasan pertama.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredTestimonials.map((t, idx) => (
            <div key={t.id ? `${t.id}-${idx}` : idx} className="rounded-2xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/10 bg-white dark:bg-[#1A2E23] p-5 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center gap-3">
                  <img src={mediaUrl(t.avatar)} alt={t.name} className="h-11 w-11 rounded-full border-2 border-[#F5B301] object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold truncate text-[#1A221E] dark:text-[#F4F6F4]">{t.name}</p>
                    <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] truncate">
                      {t.role}{t.company ? ` • ${t.company}` : ""}
                    </p>
                  </div>
                  <Stars rating={t.rating} size={13} />
                </div>
                <p className="mt-3 text-sm text-[#4A5550] dark:text-[#B0C2B7] leading-relaxed line-clamp-3">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 dark:border-white/5 flex items-center justify-between">
                {t.link ? (
                  <a
                    href={t.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-[#1D4A2F] dark:text-[#F5B301] hover:underline"
                  >
                    <span>Website Klien</span>
                    <ExternalLink size={10} />
                  </a>
                ) : (
                  <span className="text-[11px] text-[#7C8C85]">Ulasan Terverifikasi</span>
                )}

                <div className="flex gap-2">
                  <button
                    data-testid={`admin-edit-testimonial-button-${t.id}`}
                    onClick={() => setEditing({ ...t })}
                    className="flex items-center gap-1.5 rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 px-3.5 py-1.5 text-xs font-semibold transition-colors hover:border-[#F5B301] cursor-pointer"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    data-testid={`admin-delete-testimonial-button-${t.id}`}
                    onClick={() => remove(t.id)}
                    className="flex items-center gap-1.5 rounded-full border border-red-500/30 px-3.5 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 size={12} /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Add Testimonial Modal */}
      {editing && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setEditing(null)}>
          <div
            data-testid="admin-testimonial-modal"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#F9F8F3] dark:bg-[#14221A] p-6 sm:p-8 border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#1D4A2F]/10 dark:border-white/10 pb-4">
              <h3 className="font-display text-xl font-bold">{editing.id ? "Edit Testimoni & Klien" : "Testimoni Baru"}</h3>
              <button data-testid="admin-testimonial-modal-close" onClick={() => setEditing(null)} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-[#F5B301]/20 cursor-pointer">
                <X size={17} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Nama Klien"><input data-testid="admin-testimonial-name-input" className={inputCls} value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Nama Klien" /></Field>
                <Field label="Jabatan"><input data-testid="admin-testimonial-role-input" className={inputCls} value={editing.role || ""} onChange={(e) => setEditing({ ...editing, role: e.target.value })} placeholder="CEO / Brand Manager" /></Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Nama Perusahaan / Brand">
                  <input
                    className={inputCls}
                    value={editing.company || ""}
                    onChange={(e) => setEditing({ ...editing, company: e.target.value })}
                    placeholder="Contoh: Radol Store, Jawak"
                  />
                </Field>
                <Field label="Link Website / Profil Klien (Opsional)">
                  <input
                    className={inputCls}
                    value={editing.link || ""}
                    onChange={(e) => setEditing({ ...editing, link: e.target.value })}
                    placeholder="https://brand.com"
                  />
                </Field>
              </div>

              <Field label="Rating Kepuasan">
                <div className="flex gap-1.5 pt-1" data-testid="admin-rating-input">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button key={i} data-testid={`admin-rating-star-${i}`} type="button" onClick={() => setEditing({ ...editing, rating: i })} aria-label={`Rating ${i}`} className="cursor-pointer">
                      <Star size={26} className={i <= (editing.rating || 5) ? "fill-[#F5B301] text-[#F5B301]" : "text-[#1D4A2F]/20 dark:text-white/20"} />
                    </button>
                  ))}
                </div>
              </Field>

              <MediaField label="avatar-klien" value={editing.avatar} onChange={(v) => setEditing({ ...editing, avatar: v })} accept="image/*" />

              <Field label="Teks Testimoni &amp; Ulasan"><textarea data-testid="admin-testimonial-text-input" rows={4} className={inputCls} value={editing.text || ""} onChange={(e) => setEditing({ ...editing, text: e.target.value })} placeholder="Tuliskan pengalaman klien bekerjasama dengan UnForeSeen Studio..." /></Field>
              
              <button
                data-testid="admin-testimonial-save-button"
                onClick={save}
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] py-3 text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-[1.02] disabled:opacity-60 shadow-lg cursor-pointer"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                Simpan Testimoni
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EstimatorTab({ estimator = {}, onSaved, registerSaveAction }) {
  const [form, setForm] = useState({
    categories: estimator.categories || [
      { id: "identity", name: "Brand Identity & Guidelines", basePrice: 1500000, desc: "Master logo vektor, palet warna, tipografi, dan brand guidelines book." },
      { id: "manipulation", name: "Image Manipulation & Packaging", basePrice: 1800000, desc: "Desain kemasan produk, merchandise, katalog marketplace, dan manipulasi visual." },
      { id: "bundle", name: "Bundle Bisnis Komprehensif", basePrice: 3200000, desc: "Paket lengkap identitas brand, panduan merek, dan kit sosmed siap pakai." },
      { id: "motion", name: "Motion Ads & Video Editing", basePrice: 1200000, desc: "Animasi logo kinetik, motion reels promosi, dan video produk sinematik." },
      { id: "wireframe", name: "Wireframe Design", basePrice: 2500000, desc: "Arsitektur antarmuka digital, user-flow, dan prototipe presisi tinggi." }
    ],
    addons: estimator.addons || [
      { id: "guide", name: "Cetak Master Guidelines Book (25+ Halaman)", price: 500000 },
      { id: "social", name: "Paket Feed Sosmed Tambahan (15 Template)", price: 400000 },
      { id: "mockup", name: "3D Mockup Produk & Kemasan Realistis", price: 450000 },
      { id: "source", name: "Sumber File Vektor Lengkap (AI, EPS, SVG)", price: 300000 }
    ]
  });
  const [saving, setSaving] = useState(false);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current && estimator && (estimator.categories || estimator.addons)) {
      isInitializedRef.current = true;
      setForm({
        categories: estimator.categories || form.categories,
        addons: estimator.addons || form.addons
      });
    }
  }, [estimator]);

  const save = async () => {
    setSaving(true);
    try {
      await adminHttp.put(`${API}/estimator`, form);
      toast.success("Pengaturan Kalkulator & Estimator Proyek berhasil disimpan!");
      isInitializedRef.current = false;
      if (onSaved) onSaved();
    } catch {
      toast.error("Gagal menyimpan pengaturan kalkulator");
    } finally {
      setSaving(false);
    }
  };

  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => saveRef.current());
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  const addCategory = () => {
    setForm({
      ...form,
      categories: [...form.categories, { id: `cat-${Date.now()}`, name: "Kategori Baru", basePrice: 1000000, desc: "Deskripsi layanan dan deliverables proyek." }]
    });
  };

  const updateCategory = (idx, field, val) => {
    const updated = [...form.categories];
    updated[idx] = { ...updated[idx], [field]: field === "basePrice" ? Number(val) || 0 : val };
    setForm({ ...form, categories: updated });
  };

  const deleteCategory = (idx) => {
    setForm({ ...form, categories: form.categories.filter((_, i) => i !== idx) });
  };

  const addAddon = () => {
    setForm({
      ...form,
      addons: [...form.addons, { id: `addon-${Date.now()}`, name: "Add-on Baru", price: 250000 }]
    });
  };

  const updateAddon = (idx, field, val) => {
    const updated = [...form.addons];
    updated[idx] = { ...updated[idx], [field]: field === "price" ? Number(val) || 0 : val };
    setForm({ ...form, addons: updated });
  };

  const deleteAddon = (idx) => {
    setForm({ ...form, addons: form.addons.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto" data-testid="admin-estimator-tab">
      <div className="flex items-center justify-between bg-[#0C1B13]/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Kelola Kalkulator &amp; Estimator Proyek</h2>
          <p className="text-xs text-[#7C9487] mt-0.5">
            Atur kategori layanan utama, harga dasar (base price), deskripsi, dan add-on yang tampil di halaman kalkulator website.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#E0A200] px-6 py-2.5 text-xs font-bold text-[#07120B] shadow-[0_4px_20px_rgba(245,179,1,0.25)] hover:scale-105 transition-transform cursor-pointer"
        >
          {saving && <Loader2 size={14} className="animate-spin" />}
          <span>Simpan Kalkulator</span>
        </button>
      </div>

      {/* Categories Section */}
      <div className="rounded-3xl border border-white/10 bg-[#0C1B13]/60 backdrop-blur-xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h3 className="font-display text-lg font-bold flex items-center gap-2 text-white">
            <Layers size={18} className="text-[#F5B301]" />
            <span>Kategori Layanan Utama &amp; Harga Dasar</span>
          </h3>
          <button
            type="button"
            onClick={addCategory}
            className="flex items-center gap-1.5 rounded-full bg-[#F5B301] hover:bg-[#E0A200] text-[#07120B] px-3.5 py-1.5 text-xs font-bold cursor-pointer hover:scale-105 transition-transform"
          >
            <Plus size={14} /> Tambah Kategori
          </button>
        </div>

        <div className="space-y-4">
          {form.categories.map((cat, idx) => (
            <div key={cat.id || idx} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4.5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#F5B301]">Kategori #{idx + 1}</span>
                <button type="button" onClick={() => deleteCategory(idx)} className="text-red-400 hover:text-red-300 p-1 cursor-pointer">
                  <Trash2 size={15} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1 text-white">Nama Kategori</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={cat.name || ""}
                    onChange={(e) => updateCategory(idx, "name", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-white">Harga Dasar (Rp)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={cat.basePrice || 0}
                    onChange={(e) => updateCategory(idx, "basePrice", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-white">Deskripsi Singkat</label>
                <input
                  type="text"
                  className={inputCls}
                  value={cat.desc || ""}
                  onChange={(e) => updateCategory(idx, "desc", e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Addons Section */}
      <div className="rounded-3xl border border-white/10 bg-[#0C1B13]/60 backdrop-blur-xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h3 className="font-display text-lg font-bold flex items-center gap-2 text-white">
            <Sparkles size={18} className="text-[#F5B301]" />
            <span>Add-on &amp; Deliverables Tambahan</span>
          </h3>
          <button
            type="button"
            onClick={addAddon}
            className="flex items-center gap-1.5 rounded-full bg-[#F5B301] hover:bg-[#E0A200] text-[#07120B] px-3.5 py-1.5 text-xs font-bold cursor-pointer hover:scale-105 transition-transform"
          >
            <Plus size={14} /> Tambah Add-on
          </button>
        </div>

        <div className="space-y-4">
          {form.addons.map((addon, idx) => (
            <div key={addon.id || idx} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4.5 flex items-center gap-4">
              <span className="text-xs font-mono font-bold text-[#F5B301] shrink-0">#{idx + 1}</span>
              <div className="flex-1">
                <label className="block text-xs font-semibold mb-1 text-white">Nama Add-on</label>
                <input
                  type="text"
                  className={inputCls}
                  value={addon.name || ""}
                  onChange={(e) => updateAddon(idx, "name", e.target.value)}
                />
              </div>
              <div className="w-40 shrink-0">
                <label className="block text-xs font-semibold mb-1 text-white">Harga (Rp)</label>
                <input
                  type="number"
                  className={inputCls}
                  value={addon.price || 0}
                  onChange={(e) => updateAddon(idx, "price", e.target.value)}
                />
              </div>
              <div className="pt-5 shrink-0">
                <button type="button" onClick={() => deleteAddon(idx)} className="text-red-400 hover:text-red-300 p-2 cursor-pointer">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const TABS = [
  { id: "projects", label: "Lacak Progres Proyek", testid: "admin-tab-projects" },
  { id: "banners", label: "Banner Promo & Slider", testid: "admin-tab-banners" },
  { id: "navigation", label: "Navbar & Branding", testid: "admin-tab-navigation" },
  { id: "payment", label: "Pembayaran & QRIS", testid: "admin-tab-payment" },
  { id: "estimator", label: "Kalkulator Proyek", testid: "admin-tab-estimator" },
  { id: "pages_config", label: "Kelola Halaman", testid: "admin-tab-pages-config" },
  { id: "content", label: "Konten & Pengaturan Website", testid: "admin-tab-content" },
  { id: "agency", label: "Profil & Info Agensi", testid: "admin-tab-agency" },
  { id: "team", label: "Tim & Talenta Agensi", testid: "admin-tab-team" },
  { id: "media", label: "Manajer File & Media", testid: "admin-tab-media" },
  { id: "clients", label: "Top Client Brand", testid: "admin-tab-clients" },
  { id: "portfolio", label: "Portfolio", testid: "admin-tab-portfolio" },
  { id: "testimonials", label: "Testimoni", testid: "admin-tab-testimonials" },
];

export default function Admin() {
  const { data, refresh } = useSite();
  const [tab, setTab] = useState("content");
  const [token, setToken] = useState(() => localStorage.getItem("ALIF-admin-token"));
  const [verified, setVerified] = useState(false);
  const saveActionRef = useRef(null);
  const [isHeaderSaving, setIsHeaderSaving] = useState(false);

  useEffect(() => {
    if (!token) return;
    adminHttp
      .get(`${API}/admin/verify`)
      .then(() => setVerified(true))
      .catch(() => {
        localStorage.removeItem("ALIF-admin-token");
        setToken(null);
      });
  }, [token]);

  const handleTabChange = (newTab) => {
    saveActionRef.current = null;
    setTab(newTab);
  };

  const currentTabObj = TABS.find((t) => t.id === tab);

  const handleHeaderSave = async () => {
    if (saveActionRef.current) {
      setIsHeaderSaving(true);
      try {
        await saveActionRef.current();
      } catch (err) {
        console.error("Save error:", err);
        toast.error("Gagal menyimpan pengaturan");
      } finally {
        setIsHeaderSaving(false);
      }
    } else {
      toast.info(`Perubahan pada tab "${currentTabObj?.label || tab}" tersimpan otomatis.`);
    }
  };

  if (!token || !verified) {
    return <AdminLogin onSuccess={() => setToken(localStorage.getItem("ALIF-admin-token"))} />;
  }

  if (!data) {
    return (
      <div className="grid min-h-screen place-items-center bg-white text-[#18181B] design-canvas-bg">
        <div className="flex flex-col items-center">
          <div data-testid="admin-loader" className="h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-[#1D4A2F]" />
          <span className="mt-4 font-mono text-xs text-stone-500 tracking-wider uppercase">Memuat Panel Admin...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#18181B] transition-colors duration-300 relative design-canvas-bg" data-testid="admin-dashboard">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/85 backdrop-blur-2xl shadow-sm">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-8 py-3.5">
          <div className="flex items-center gap-3">
            <Link data-testid="admin-back-link" to="/" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 text-white transition-colors hover:border-[#F5B301]">
              <ArrowLeft size={16} />
            </Link>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#F5B301] leading-tight">Admin Panel Studio</h1>
              <p className="text-[11px] sm:text-xs text-[#7C9487]">Kelola konten, media, dan tata letak website</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/portal-progres"
              target="_blank"
              data-testid="admin-header-portal-preview"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 hover:border-[#F5B301] text-xs font-semibold text-[#F5B301] transition-colors"
              title="Buka Client Portal Klien di tab baru"
            >
              <ExternalLink size={13} />
              <span>Preview Portal</span>
            </Link>

            <button
              type="button"
              data-testid="admin-header-save-settings-button"
              onClick={handleHeaderSave}
              disabled={isHeaderSaving}
              className="flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] px-4 py-2 text-xs sm:text-sm font-bold text-[#07120B] transition-all hover:scale-105 disabled:opacity-60 shadow-lg shadow-[#F5B301]/25 cursor-pointer"
              title={`Simpan perubahan pada ${currentTabObj?.label || 'Pengaturan'}`}
            >
              {isHeaderSaving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              <span className="hidden sm:inline">Save {currentTabObj ? currentTabObj.label.split(" ")[0] : "Setting"}</span>
              <span className="sm:hidden">Save</span>
            </button>
            <button
              data-testid="admin-logout-button"
              onClick={() => {
                localStorage.removeItem("ALIF-admin-token");
                window.location.reload();
              }}
              aria-label="Keluar"
              className="grid h-9 w-9 place-items-center rounded-full bg-red-500/10 hover:bg-red-500/20 backdrop-blur-md border border-red-500/30 text-red-400 transition-transform hover:scale-110 cursor-pointer"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Centered Navigation Tabs */}
        <div className="mb-10 flex flex-wrap justify-center items-center gap-2 sm:gap-2.5 max-w-4xl mx-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              data-testid={t.testid}
              onClick={() => handleTabChange(t.id)}
              className={`rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                tab === t.id
                  ? "bg-[#F5B301] text-[#07120B] shadow-lg shadow-[#F5B301]/25 scale-105 font-bold"
                  : "border border-white/10 bg-white/5 backdrop-blur-md text-[#A8BCB0] hover:border-[#F5B301]/40 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "projects" && (
          <ProjectTrackerTab onSaved={refresh} registerSaveAction={(fn) => { saveActionRef.current = fn; }} />
        )}
        {tab === "banners" && (
          <BannersTab onSaved={refresh} registerSaveAction={(fn) => { saveActionRef.current = fn; }} />
        )}
        {tab === "navigation" && (
          <NavbarBrandingTab
            navbar={data.navbar || {}}
            onSaved={refresh}
            registerSaveAction={(fn) => { saveActionRef.current = fn; }}
          />
        )}
        {tab === "payment" && (
          <PaymentConfigTab
            payment={data.payment || {}}
            onSaved={refresh}
            registerSaveAction={(fn) => { saveActionRef.current = fn; }}
          />
        )}
        {tab === "estimator" && (
          <EstimatorTab
            estimator={data.estimator || {}}
            onSaved={refresh}
            registerSaveAction={(fn) => { saveActionRef.current = fn; }}
          />
        )}
        {tab === "pages_config" && (
          <PagesConfigTab
            servicesPricingPage={data.servicesPricingPage || {}}
            motionAds={data.motionAds || {}}
            methodology={data.methodology || {}}
            helpPage={data.helpPage || {}}
            communityPage={data.communityPage || {}}
            onSaved={refresh}
            onNavigateTab={handleTabChange}
            registerSaveAction={(fn) => { saveActionRef.current = fn; }}
          />
        )}
        {tab === "content" && (
          <ContentTab
            content={data.content}
            onSaved={refresh}
            onNavigateTab={handleTabChange}
            registerSaveAction={(fn) => {
              saveActionRef.current = fn;
            }}
          />
        )}
        {tab === "agency" && (
          <AgencySosmedTab
            agency={data.agency || {}}
            onSaved={refresh}
            registerSaveAction={(fn) => { saveActionRef.current = fn; }}
          />
        )}
        {tab === "team" && (
          <TeamManagementTab
            onNavigateTab={handleTabChange}
            registerSaveAction={(fn) => { saveActionRef.current = fn; }}
          />
        )}
        {tab === "media" && (
          <MediaManager
            onContentUpdated={refresh}
            onNavigateTab={handleTabChange}
          />
        )}

        {tab === "clients" && <TopClientBrandTab items={data.clients || []} onSaved={refresh} registerSaveAction={(fn) => { saveActionRef.current = fn; }} />}
        {tab === "portfolio" && <PortfolioTab items={data.portfolio} categories={data.portfolioCategories} onSaved={refresh} registerSaveAction={(fn) => { saveActionRef.current = fn; }} />}
        {tab === "testimonials" && <TestimonialsTab items={data.testimonials} onSaved={refresh} registerSaveAction={(fn) => { saveActionRef.current = fn; }} />}
      </main>
    </div>
  );
}
