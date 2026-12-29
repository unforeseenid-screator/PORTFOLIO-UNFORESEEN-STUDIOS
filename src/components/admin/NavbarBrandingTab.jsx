import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { 
  Compass, 
  Save, 
  Upload, 
  FolderSync, 
  Layers, 
  CheckCircle2, 
  Eye, 
  RotateCcw, 
  Sparkles, 
  Sliders, 
  Loader2,
  Image as ImageIcon,
  Star,
  Lock,
  Trash2,
  Copy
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
      <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
        {label}
      </span>
      {helper && <span className="text-[11px] text-[#A8BCB0] italic">{helper}</span>}
    </div>
    {children}
  </label>
);

const DEFAULT_NAV = {
  brand_name: "UnForeSeen Studio",
  brand_dot: ".",
  brand_sub: "Creative Design Agency",
  logo_image: "/api/files/ALIF-portfolio/uploads/8e641240-e6c7-48a0-95af-bb75add2d51d.png",
  logo_type: "image",
  menu_beranda: "Beranda",
  menu_motion_ads: "Paket & Layanan",
  menu_testimoni: "Testimoni Klien",
  menu_komunitas: "Komunitas",
  menu_team: "Tim Agency",
  menu_bantuan: "Bantuan",
  cta_text: "Hubungi Kami",
  cta_link: ""
};

export default function NavbarBrandingTab({ navbar = {}, onSaved, registerSaveAction }) {
  const { mediaUrl } = useSite();
  const [form, setForm] = useState({ ...DEFAULT_NAV, ...navbar });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const fileInputRef = useRef(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current && navbar && Object.keys(navbar).length > 0) {
      isInitializedRef.current = true;
      setForm((prev) => ({ ...prev, ...navbar }));
    }
  }, [navbar]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleUploadLogo = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await adminHttp.post(`${API}/upload`, fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const uploadedUrl = res.data.url;
      setForm((prev) => ({ ...prev, logo_image: uploadedUrl }));
      toast.success("Logo website baru berhasil di-upload dan diterapkan!");
    } catch {
      try {
        const res = await axios.post(`${API}/upload`, fd, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        const uploadedUrl = res.data.url;
        setForm((prev) => ({ ...prev, logo_image: uploadedUrl }));
        toast.success("Logo website baru berhasil di-upload dan diterapkan!");
      } catch {
        toast.error("Gagal mengupload file logo website");
      }
    } finally {
      setUploading(false);
      if (e.target) e.target.value = "";
    }
  };

  const handleResetDefaults = () => {
    if (confirm("Kembalikan konfigurasi navbar & logo ke pengaturan standar studio?")) {
      setForm(DEFAULT_NAV);
    }
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      await adminHttp.put(`${API}/navbar`, form);
      toast.success("Pengaturan Navbar, Logo & Branding berhasil disimpan!");
      isInitializedRef.current = false;
      if (onSaved) onSaved();
    } catch {
      toast.error("Gagal menyimpan pengaturan navbar");
    } finally {
      setSaving(false);
    }
  };

  const saveRef = useRef(handleSave);
  saveRef.current = handleSave;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => saveRef.current());
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  const resolvedLogoUrl = form.logo_image ? mediaUrl(form.logo_image) : null;

  return (
    <div className="space-y-10" data-testid="admin-navbar-branding-tab">
      
      {/* Header Info */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#091B11] text-[#F5B301] border border-[#173824]">
              <Compass size={24} />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                Pengaturan Navbar &amp; Logo Website Terintegrasi
              </h2>
              <p className="text-xs sm:text-sm text-[#5F7067] dark:text-[#A8BCB0]">
                Upload logo website resmi, sesuaikan ukuran standar, dan kelola menu navigasi terintegrasi.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="flex items-center gap-1.5 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 px-3 py-2 text-xs font-semibold text-[#7C8C85] hover:text-[#1A221E] dark:hover:text-white transition-colors"
            >
              <RotateCcw size={14} />
              <span>Reset Standar</span>
            </button>
            <button
              type="button"
              data-testid="admin-save-navbar-btn"
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-all hover:scale-105 disabled:opacity-60 shadow-md"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              <span>Simpan Navbar</span>
            </button>
          </div>
        </div>
      </div>

      {/* MENU UTAMA: UPLOAD LOGO WEBSITE RESMI (Prominent Upload Card) */}
      <div className="rounded-3xl border-2 border-[#1D4A2F]/20 dark:border-[#F5B301]/40 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-md">
        <div className="flex items-center justify-between pb-4 border-b border-[#1D4A2F]/10 dark:border-white/10 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5B301]/15 text-[#F5B301]">
              <ImageIcon size={20} />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                Upload &amp; Kelola Logo Website
              </h3>
              <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0]">
                Logo ini akan langsung diterapkan otomatis ke Navbar (Ukuran Standar Diperbesar), Favicon Tab Browser, Footer, dan Profil Agensi.
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-flex text-[11px] font-bold px-3 py-1 rounded-full bg-[#2BB36A]/20 text-[#4ADE80] border border-[#2BB36A]/30">
            Terintegrasi Seluruh Website
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Upload Area / Dropzone */}
          <div className="lg:col-span-7 space-y-4">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="relative cursor-pointer rounded-2xl border-2 border-dashed border-[#1D4A2F]/30 dark:border-[#F5B301]/40 bg-[#F9F8F3] dark:bg-[#091B11] p-6 sm:p-8 text-center transition-all hover:border-[#F5B301] hover:bg-[#F5B301]/5 group"
            >
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/png,image/svg+xml,image/jpeg,image/webp" 
                className="hidden" 
                onChange={handleUploadLogo} 
              />
              
              <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-[#1D4A2F]/10 dark:bg-[#F5B301]/15 text-[#1D4A2F] dark:text-[#F5B301] group-hover:scale-110 transition-transform shadow-inner">
                {uploading ? (
                  <Loader2 size={26} className="animate-spin" />
                ) : (
                  <Upload size={26} />
                )}
              </div>

              <h4 className="font-display text-base font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                {uploading ? "Sedang Mengupload Logo..." : "Klik untuk Upload Logo Website Baru"}
              </h4>
              <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0] mt-1 max-w-md mx-auto">
                Format yang disarankan: <strong className="text-[#1D4A2F] dark:text-[#F5B301]">PNG Transparan</strong> atau <strong className="text-[#1D4A2F] dark:text-[#F5B301]">SVG Vector</strong> beresolusi tinggi (min. 400x120px)
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  disabled={uploading}
                  className="flex items-center gap-1.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-4 py-2 text-xs font-bold text-white dark:text-[#1D4A2F] shadow-sm hover:scale-105 transition-transform"
                >
                  <Upload size={14} />
                  <span>Pilih File dari Perangkat</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPickerOpen(true);
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white dark:bg-[#1A2E23] px-3.5 py-2 text-xs font-semibold text-[#1A221E] dark:text-[#F4F6F4] hover:border-[#F5B301] hover:scale-105 transition-transform"
                >
                  <FolderSync size={14} className="text-[#1D4A2F] dark:text-[#F5B301]" />
                  <span>Pilih dari Galeri Media</span>
                </button>
              </div>
            </div>

            {/* Manual URL Input */}
            <Field label="Atau Masukkan URL File Logo" helper="Tersimpan di database navbar.logo_image">
              <div className="flex gap-2">
                <input
                  type="text"
                  data-testid="navbar-logo-image-input"
                  className={inputCls}
                  value={form.logo_image || ""}
                  onChange={(e) => setForm({ ...form, logo_image: e.target.value })}
                  placeholder="https://... atau /api/files/..."
                />
                {form.logo_image && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(form.logo_image);
                      toast.success("URL Logo disalin ke clipboard!");
                    }}
                    title="Salin URL"
                    className="flex shrink-0 items-center justify-center rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white dark:bg-[#1A2E23] px-3 text-xs hover:border-[#F5B301]"
                  >
                    <Copy size={14} />
                  </button>
                )}
                {form.logo_image && (
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, logo_image: "" }))}
                    title="Hapus Logo"
                    className="flex shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-white dark:bg-[#1A2E23] text-red-500 px-3 text-xs hover:bg-red-500/10"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </Field>
          </div>

          {/* Real-time Glassmorphic Theme Preview */}
          <div className="lg:col-span-5 space-y-4">
            <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C9487]">
              Live Preview Logo (Glassmorphic Theme)
            </span>

            {/* Glassmorphic Navbar Preview */}
            <div className="p-4 rounded-2xl bg-[#06120B]/70 backdrop-blur-2xl border border-white/10 text-white shadow-xl">
              <div className="flex items-center justify-between text-[11px] text-[#7C9487] mb-2 font-mono">
                <span className="flex items-center gap-1.5"><Layers size={12} className="text-[#F5B301]" /> Header Navbar (Glass)</span>
                <span className="text-[#4ADE80] font-bold">Aktif di Header</span>
              </div>
              <div className="h-16 flex items-center justify-center bg-[#07140D]/50 rounded-xl border border-white/10 px-4">
                {resolvedLogoUrl ? (
                  <img
                    src={resolvedLogoUrl}
                    alt="Logo Glass Preview"
                    className="h-12 w-auto max-w-[200px] object-contain drop-shadow-md"
                  />
                ) : (
                  <span className="text-xs text-stone-500 italic">Belum ada logo terpasang</span>
                )}
              </div>
            </div>

            {/* Glassmorphic Card Preview */}
            <div className="p-4 rounded-2xl bg-[#0B1A12]/50 backdrop-blur-xl border border-white/10 text-white shadow-lg">
              <div className="flex items-center justify-between text-[11px] text-[#A8BCB0] mb-2 font-mono">
                <span className="flex items-center gap-1.5"><Sparkles size={12} className="text-[#F5B301]" /> Canvas Glassmorphic</span>
                <span>Footer &amp; Cards</span>
              </div>
              <div className="h-16 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 px-4">
                {resolvedLogoUrl ? (
                  <img
                    src={resolvedLogoUrl}
                    alt="Logo Card Preview"
                    className="h-12 w-auto max-w-[200px] object-contain drop-shadow-md"
                  />
                ) : (
                  <span className="text-xs text-stone-400 italic">Belum ada logo terpasang</span>
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F5B301]/10 border border-[#F5B301]/25 text-[11px] text-[#A8BCB0]">
              💡 <strong className="text-[#F5B301]">Tips Standar Navbar:</strong> Logo website kini otomatis dirender dengan tinggi standar proporsional (<code className="text-white font-mono">h-12 s/d h-16</code>) agar terlihat jelas dan tajam di resolusi Retina &amp; 4K.
            </div>
          </div>
        </div>
      </div>

      {/* Live Preview Navbar */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-[#07150E] text-white p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Eye size={16} className="text-[#F5B301]" />
            <span className="font-mono-alt text-xs uppercase tracking-widest text-[#F5B301] font-bold">
              Live Preview Navbar Website
            </span>
          </div>
          <span className="text-[11px] text-[#7C9487]">Tampilan di situs utama</span>
        </div>

        <div className="w-full rounded-2xl bg-[#091B11] border border-[#173824] px-4 py-3.5 flex items-center justify-between flex-wrap gap-4">
          {/* Logo & Brand Preview (Diperbesar) */}
          <div className="flex items-center gap-3">
            {resolvedLogoUrl && form.logo_type !== "emblem" ? (
              <img
                src={resolvedLogoUrl}
                alt={form.brand_name}
                className="h-11 w-auto max-w-[180px] object-contain rounded-md drop-shadow-md"
              />
            ) : (
              <div className="w-11 h-11 rounded-xl bg-[#0E2818] border border-[#F5B301]/30 flex items-center justify-center text-[#F5B301] font-bold text-sm">
                U.
              </div>
            )}
          </div>

          {/* Menu Items Preview */}
          <div className="flex items-center gap-4 text-xs font-medium text-white/85 overflow-x-auto py-1">
            <span className="text-white font-bold">{form.menu_beranda || "Beranda"}</span>
            <span className="hover:text-[#F5B301] flex items-center gap-1">
              <span>{form.menu_motion_ads || "Paket & Layanan"}</span>
              <span className="text-[10px] text-[#F5B301]">▾ (Sub: Layanan, QRIS, Testimoni)</span>
            </span>
            <span className="flex items-center gap-1 hover:text-[#F5B301] text-[#F5B301] font-semibold">
              <span>{form.menu_komunitas || "Komunitas"}</span>
              <span className="text-[10px]">▾ (Sub: Tim Agency, Komunitas)</span>
            </span>
            <span className="hover:text-[#F5B301]">{form.menu_bantuan || "Bantuan"}</span>
          </div>

          {/* Action Button Preview */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] text-white/90">
              <Lock size={11} className="text-[#F5B301]" />
              <span>Admin</span>
            </div>
            <div className="px-3 py-1 rounded-full bg-[#F5B301] text-[#07120B] text-xs font-bold">
              Hubungi Kami &gt;
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* BAGIAN 1: IDENTITAS BRAND & TIPE LOGO */}
        <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-[#1D4A2F]/10 dark:border-white/10">
            <Sparkles size={18} className="text-[#F5B301]" />
            <h3 className="font-display text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Tipe Logo &amp; Nama Brand
            </h3>
          </div>

          {/* Mode Tampilan Logo */}
          <Field label="Tipe Tampilan Logo di Navbar">
            <select
              className={inputCls}
              value={form.logo_type || "image"}
              onChange={handleChange("logo_type")}
            >
              <option value="image">Tampilkan Logo Gambar Utama (Bersih &amp; Terfokus)</option>
              <option value="both">Tampilkan Logo Gambar Beserta Nama Brand</option>
              <option value="emblem">Tampilkan Emblem Vektor UnForeSeen Studio</option>
            </select>
          </Field>

          {/* Logo Khusus Footer */}
          <Field label="Logo Khusus Footer (Opsional)" helper="Kosongkan jika ingin sama dengan logo navbar">
            <input
              type="text"
              className={inputCls}
              value={form.footer_logo || ""}
              onChange={handleChange("footer_logo")}
              placeholder="URL logo footer... (opsional)"
            />
          </Field>

          {/* Logo Loading Website */}
          <Field label="Logo Loading Website (Studio Loader)" helper="Tampil saat awal halaman dimuat">
            <input
              type="text"
              className={inputCls}
              value={form.loading_logo || ""}
              onChange={handleChange("loading_logo")}
              placeholder="URL logo loading / studio loader..."
            />
          </Field>

          {/* Brand Name Fallback for SEO & Alt tags */}
          <Field label="Nama Agensi / Brand (SEO & Meta)" helper="Contoh: UnForeSeen Studio">
            <input
              type="text"
              data-testid="navbar-brand-name-input"
              className={inputCls}
              value={form.brand_name || ""}
              onChange={handleChange("brand_name")}
              placeholder="UnForeSeen Studio"
            />
          </Field>

          {/* Brand Subtitle */}
          <Field label="Slogan / Badge Brand" helper="Contoh: Creative Design Agency">
            <input
              type="text"
              className={inputCls}
              value={form.brand_sub || ""}
              onChange={handleChange("brand_sub")}
              placeholder="Creative Design Agency"
            />
          </Field>
        </div>

        {/* BAGIAN 2: LABEL MENU NAVIGASI UTAMA */}
        <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-[#1D4A2F]/10 dark:border-white/10">
            <Sliders size={18} className="text-[#F5B301]" />
            <h3 className="font-display text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Label Menu Navigasi Utama
            </h3>
          </div>

          <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0]">
            Sesuaikan teks tombol navbar di layar desktop dan menu drawer smartphone.
          </p>

          <div className="space-y-4">
            {/* Menu 1: Beranda */}
            <Field label="Menu 1: Beranda" helper="Navigasi ke /">
              <input
                type="text"
                data-testid="navbar-menu-beranda-input"
                className={inputCls}
                value={form.menu_beranda || ""}
                onChange={handleChange("menu_beranda")}
                placeholder="Beranda"
              />
            </Field>

            {/* Menu 2: Paket & Layanan */}
            <Field label="Menu 2: Paket & Layanan" helper="Sub-navigasi: Katalog Layanan, QRIS & Testimoni">
              <input
                type="text"
                data-testid="navbar-menu-motion-ads-input"
                className={inputCls}
                value={form.menu_motion_ads || ""}
                onChange={handleChange("menu_motion_ads")}
                placeholder="Paket & Layanan"
              />
            </Field>

            {/* Menu 3: Testimoni Klien */}
            <Field label="Menu Sub-Nav: Testimoni Klien" helper="Ditampilkan di Sub-Navbar Paket Layanan (/testimoni)">
              <input
                type="text"
                data-testid="navbar-menu-testimoni-input"
                className={inputCls}
                value={form.menu_testimoni || ""}
                onChange={handleChange("menu_testimoni")}
                placeholder="Testimoni Klien"
              />
            </Field>

            {/* Menu 4: Komunitas & Tim Agency */}
            <Field label="Menu 3: Komunitas (Sub-Nav)" helper="Sub-navigasi: Tim Agency (Paling Atas) & Komunitas Kreatif">
              <input
                type="text"
                data-testid="navbar-menu-komunitas-input"
                className={inputCls}
                value={form.menu_komunitas || ""}
                onChange={handleChange("menu_komunitas")}
                placeholder="Komunitas"
              />
            </Field>

            {/* Menu 5: Bantuan */}
            <Field label="Menu 4: Bantuan" helper="Navigasi ke /bantuan (Pusat Bantuan & FAQ)">
              <input
                type="text"
                data-testid="navbar-menu-bantuan-input"
                className={inputCls}
                value={form.menu_bantuan || ""}
                onChange={handleChange("menu_bantuan")}
                placeholder="Bantuan"
              />
            </Field>

            {/* Tombol Aksi CTA Navbar */}
            <div className="pt-3 border-t border-[#1D4A2F]/10 dark:border-white/5 space-y-4">
              <Field label="Teks Tombol Aksi CTA Navbar" helper="Contoh: Hubungi Kami, Konsultasi Proyek, Pesan Desain">
                <input
                  type="text"
                  className={inputCls}
                  value={form.cta_text || ""}
                  onChange={handleChange("cta_text")}
                  placeholder="Hubungi Kami"
                />
              </Field>

              <Field label="Link Tujuan Tombol CTA" helper="Tautan tujuan (/layanan, /portal-progres, atau WhatsApp)">
                <input
                  type="text"
                  className={inputCls}
                  value={form.cta_link || ""}
                  onChange={handleChange("cta_link")}
                  placeholder="Kosongkan untuk otomatis membuka WhatsApp"
                />
              </Field>
            </div>
          </div>
        </div>

      </div>

      {/* BAGIAN 3: SUB-NAVBAR KELOLA MENU (KOMUNITAS & LAYANAN) */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-[#1D4A2F]/10 dark:border-white/10">
          <Layers size={18} className="text-[#F5B301]" />
          <h3 className="font-display text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4]">
            Struktur Sub-Navbar Dropdown
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Sub-Nav Paket & Layanan (Termasuk Testimoni) */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
            <h4 className="font-mono-alt text-xs font-bold uppercase tracking-widest text-[#F5B301] flex items-center gap-1.5">
              <span>Dropdown "Paket &amp; Layanan"</span>
            </h4>
            <div className="space-y-2 text-xs text-[#5F7067] dark:text-[#A8BCB0]">
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#1A221E] dark:text-white">Item 1: Paket Layanan &amp; Harga</span>
                  <p className="text-[11px] text-[#7C9487]">Katalog Brand Identity &amp; Image Manipulation Design (/layanan)</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F5B301]/20 text-[#F5B301]">Aktif</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#1A221E] dark:text-white">Item 2: Pembayaran &amp; Support</span>
                  <p className="text-[11px] text-[#7C9487]">Pelunasan proyek atau tip kreator via scan QRIS resmi (/pembayaran)</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#2BB36A]/20 text-[#4ADE80]">Aktif</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#1A221E] dark:text-white flex items-center gap-1">
                    <Star size={12} className="fill-[#F5B301] text-[#F5B301]" />
                    <span>Item 3: Testimoni Klien</span>
                  </span>
                  <p className="text-[11px] text-[#7C9487]">Ulasan bintang lima &amp; rating kepuasan mitra agensi (/testimoni)</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F5B301]/20 text-[#F5B301]">Sub-Nav</span>
              </div>
            </div>
          </div>

          {/* Sub-Nav Komunitas */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
            <h4 className="font-mono-alt text-xs font-bold uppercase tracking-widest text-[#F5B301] flex items-center gap-1.5">
              <span>Dropdown "Komunitas"</span>
            </h4>
            <div className="space-y-2 text-xs text-[#5F7067] dark:text-[#A8BCB0]">
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#1A221E] dark:text-white">Item 1 (Paling Atas): Tim Agency</span>
                  <p className="text-[11px] text-[#7C9487]">Profil Founder, Desainer &amp; Tim Visual Studio (/team)</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F5B301]/20 text-[#F5B301]">Aktif</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#1A221E] dark:text-white">Item 2: Komunitas Kreatif</span>
                  <p className="text-[11px] text-[#7C9487]">Ruang kolaborasi Discord, TikTok &amp; Mitra Brand (/komunitas)</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#2BB36A]/20 text-[#4ADE80]">Aktif</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BAGIAN 4: REDUKSI GERAKAN & PERFORMA LOADING (REDUCE MOTION) */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#1D4A2F]/10 dark:border-white/10">
          <Sparkles size={18} className="text-[#F5B301]" />
          <h3 className="font-display text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4]">
            Performa Animasi &amp; Smooth Loading (Reduce Motion)
          </h3>
        </div>
        <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0]">
          Aktifkan mode ini untuk mereduksi gerakan transisi berlebih, membuat perpindahan antar halaman lebih instan, ringan, dan sangat mulus di semua perangkat.
        </p>
        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#F9F8F3] dark:bg-[#0E1812] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
          <div>
            <h5 className="font-display text-sm font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Reduksi Gerakan (Reduce Motion Mode)
            </h5>
            <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] mt-0.5">
              Nonaktifkan animasi berat agar loading situs terasa secepat kilat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, reduce_motion: !prev.reduce_motion }))}
            className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              form.reduce_motion ? "bg-[#2BB36A]" : "bg-stone-300 dark:bg-stone-700"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                form.reduce_motion ? "translate-x-7" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(url) => setForm((prev) => ({ ...prev, logo_image: url }))}
        accept="image/*"
        currentValue={form.logo_image}
      />
    </div>
  );
}
