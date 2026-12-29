import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { 
  Building2, 
  Save, 
  Radio, 
  Loader2, 
  ShieldCheck,
  Mail,
  Phone,
  FolderSync,
  Upload,
  Plus,
  Trash2,
  BarChart3,
  Sparkles,
  Layers,
  Palette,
  Layout,
  Video,
  Flame,
  Camera,
  Globe,
  PenTool,
  Users,
  Star
} from "lucide-react";
import { adminHttp } from "@/pages/Admin";
import { API, useSite } from "@/context/SiteContext";
import MediaPickerModal from "@/components/admin/MediaPickerModal";

const inputCls =
  "w-full rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#F5B301] focus:ring-2 focus:ring-[#F5B301]/20";

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1.5 block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
      {label}
    </span>
    {children}
  </label>
);

const AVAILABLE_ICONS = [
  { id: "Palette", label: "Palet Desain" },
  { id: "Layout", label: "Layout & Wireframe" },
  { id: "Flame", label: "Api / Sosmed Trend" },
  { id: "Video", label: "Video & Motion" },
  { id: "Camera", label: "Kamera & Foto" },
  { id: "Globe", label: "Web & Global" },
  { id: "Sparkles", label: "Kreatif & Kilau" },
  { id: "PenTool", label: "Vektor & Ilustrasi" },
  { id: "ShieldCheck", label: "Keamanan & Orisinal" },
  { id: "Users", label: "Komunitas & Tim" },
  { id: "Layers", label: "Modular Layer" },
  { id: "Star", label: "Rating & Bintang" },
];

export default function AgencySosmedTab({ agency = {}, onSaved, registerSaveAction }) {
  const { mediaUrl } = useSite();
  const [form, setForm] = useState({
    name: agency.name || "Unforeseen Studio",
    tagline: agency.tagline || "Not the same, if you compare",
    sub_tagline: agency.sub_tagline || "A thousand solutions in a single communication.",
    badge: agency.badge || "Creative Design Agency",
    story: agency.story || "",
    manifesto: agency.manifesto || "",
    founded_year: agency.founded_year || "2023",
    location: agency.location || "Indonesia (Melayani Klien Global)",
    founder_name: agency.founder_name || "ALIF H",
    founder_role: agency.founder_role || "Founder, Owner & Creative Director",
    founder_bio: agency.founder_bio || "",
    founder_image: agency.founder_image || "",
    logo_image: agency.logo_image || "",
    contact_email: agency.contact_email || "unforeseenid@gmail.com",
    contact_whatsapp: agency.contact_whatsapp || "6283188412473",
    handles: {
      instagram: agency.handles?.instagram || "https://instagram.com/unforeseen.studioo",
      instagram_handle: agency.handles?.instagram_handle || "@unforeseen.studioo",
      tiktok: agency.handles?.tiktok || "https://tiktok.com/@unforeseen.studio",
      tiktok_handle: agency.handles?.tiktok_handle || "@unforeseen.studio",
      youtube: agency.handles?.youtube || "https://youtube.com/@unforeseenstudio",
      youtube_handle: agency.handles?.youtube_handle || "@unforeseenstudio",
    },
    stats: agency.stats || [
      { value: "35+", label: "Kampanye Desain Sukses" },
      { value: "100%", label: "Tingkat Kepuasan Klien" },
      { value: "1.5M+", label: "Jangkauan Audiens Sosmed" },
      { value: "4.9/5", label: "Rating Kemitraan Klien" },
    ],
    services: agency.services || [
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
        desc: "Arsitektur antarmuka digital berbasis psikologi pengguna: user-flow, wireframe presisi, sistem desain modular, dan prototipe.",
        icon: "Layout",
        tag: "Media Digital"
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
    ],
  });

  const [savingAgency, setSavingAgency] = useState(false);
  const [uploadingFounder, setUploadingFounder] = useState(false);
  const [isFounderPickerOpen, setIsFounderPickerOpen] = useState(false);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current && agency && Object.keys(agency).length > 0) {
      isInitializedRef.current = true;
      setForm((prev) => ({
        ...prev,
        ...agency,
        handles: {
          ...(prev.handles || {}),
          ...(agency.handles || {})
        },
        stats: agency.stats && agency.stats.length > 0 ? agency.stats : prev.stats,
        services: agency.services && agency.services.length > 0 ? agency.services : prev.services,
      }));
    }
  }, [agency]);

  const handleFounderUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFounder(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await adminHttp.post(`${API}/upload`, fd);
      setForm({ ...form, founder_image: res.data.url });
      toast.success("Foto Di Balik Layar Studio berhasil diunggah!");
    } catch {
      toast.error("Gagal mengunggah foto");
    } finally {
      setUploadingFounder(false);
    }
  };

  const setAgencyField = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const setHandle = (field) => (e) => {
    setForm({
      ...form,
      handles: {
        ...form.handles,
        [field]: e.target.value,
      },
    });
  };

  // Helper Stats Handlers
  const handleAddStat = () => {
    const newStat = { value: "10+", label: "Metrik Baru" };
    setForm((prev) => ({ ...prev, stats: [...(prev.stats || []), newStat] }));
  };

  const handleUpdateStat = (idx, field, val) => {
    setForm((prev) => {
      const updated = [...(prev.stats || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, stats: updated };
    });
  };

  const handleDeleteStat = (idx) => {
    setForm((prev) => ({
      ...prev,
      stats: (prev.stats || []).filter((_, i) => i !== idx),
    }));
  };

  // Helper Services Handlers
  const handleAddService = () => {
    const newService = {
      id: `agency-srv-${Date.now()}`,
      title: "Layanan Desain Baru",
      tag: "Kategori Baru",
      icon: "Palette",
      desc: "Deskripsi kapabilitas dan proses pengerjaan layanan agensi yang presisi dan profesional.",
    };
    setForm((prev) => ({
      ...prev,
      services: [...(prev.services || []), newService],
    }));
  };

  const handleUpdateService = (idx, field, val) => {
    setForm((prev) => {
      const updated = [...(prev.services || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, services: updated };
    });
  };

  const handleDeleteService = (idx) => {
    setForm((prev) => ({
      ...prev,
      services: (prev.services || []).filter((_, i) => i !== idx),
    }));
  };

  const handleSaveAgency = async () => {
    setSavingAgency(true);
    try {
      await adminHttp.put(`${API}/agency`, form);
      toast.success("Profil, Statistik & Layanan Agensi berhasil disimpan!");
      isInitializedRef.current = false;
      if (onSaved) onSaved();
    } catch {
      toast.error("Gagal menyimpan profil agensi");
    } finally {
      setSavingAgency(false);
    }
  };

  const saveAgencyRef = useRef(handleSaveAgency);
  saveAgencyRef.current = handleSaveAgency;

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => saveAgencyRef.current());
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  return (
    <div className="space-y-8" data-testid="admin-agency-tab">
      {/* 1. AGENCY INFORMATION SETTINGS */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#091B11] text-[#F5B301] border border-[#173824]">
              <Building2 size={24} />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                Pengaturan Profil &amp; Info Agensi
              </h2>
              <p className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
                Kelola identitas resmi studio, statistik pencapaian, layanan agensi, dan akun sosmed resmi.
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="admin-save-agency-button"
            onClick={handleSaveAgency}
            disabled={savingAgency}
            className="flex items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-6 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 disabled:opacity-60 shadow-md cursor-pointer"
          >
            {savingAgency ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            <span>Simpan Info Agensi</span>
          </button>
        </div>

        {/* Agency Basic Info */}
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Nama Agensi"><input className={inputCls} value={form.name} onChange={setAgencyField("name")} /></Field>
          <Field label="Badge Header"><input className={inputCls} value={form.badge} onChange={setAgencyField("badge")} /></Field>
          <Field label="Tagline Utama"><input className={inputCls} value={form.tagline} onChange={setAgencyField("tagline")} /></Field>
          <Field label="Sub-Tagline"><input className={inputCls} value={form.sub_tagline} onChange={setAgencyField("sub_tagline")} /></Field>
        </div>

        {/* ========================================================================= */}
        {/* 📊 STATISTIK AGENSI TERINTEGRASI (BERANDA & EKSPLORASI)                   */}
        {/* ========================================================================= */}
        <div className="rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-[#F9F8F3] dark:bg-[#0E1812] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301] flex items-center gap-1.5">
                <BarChart3 size={15} />
                Statistik Pencapaian Agensi (Terintegrasi ke Beranda &amp; Eksplorasi)
              </span>
              <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487] mt-0.5">
                Angka pencapaian ini langsung tampil pada kartu sorotan Beranda dan bilah metrik Eksplorasi.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddStat}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#122418] px-3.5 py-1.5 text-xs font-bold shadow-xs hover:scale-105 transition-all cursor-pointer"
            >
              <Plus size={13} />
              <span>Tambah Statistik</span>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(form.stats || []).map((st, sIdx) => (
              <div
                key={sIdx}
                className="relative rounded-xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-4 space-y-2.5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#F5B301] bg-[#F5B301]/10 px-2 py-0.5 rounded-md">
                    Metrik 0{sIdx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteStat(sIdx)}
                    title="Hapus metrik ini"
                    className="text-stone-400 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                <Field label="Nilai (Contoh: 35+, 100%, 4.9/5)">
                  <input
                    type="text"
                    className={inputCls}
                    value={st.value || ""}
                    onChange={(e) => handleUpdateStat(sIdx, "value", e.target.value)}
                    placeholder="35+"
                  />
                </Field>

                <Field label="Label Keterangan">
                  <input
                    type="text"
                    className={inputCls}
                    value={st.label || ""}
                    onChange={(e) => handleUpdateStat(sIdx, "label", e.target.value)}
                    placeholder="Kampanye Desain Sukses"
                  />
                </Field>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ⚡ LAYANAN & KAPABILITAS AGENSI TERINTEGRASI                              */}
        {/* ========================================================================= */}
        <div className="rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-[#F9F8F3] dark:bg-[#0E1812] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#1D4A2F]/10 dark:border-[#F5B301]/10 pb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301] flex items-center gap-1.5">
                <Sparkles size={15} />
                Layanan &amp; Kapabilitas Agensi (Terintegrasi ke Beranda &amp; Eksplorasi)
              </span>
              <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487] mt-0.5">
                Katalog pilar layanan yang tampil pada Beranda ("Ekosistem Desain Komprehensif") dan navigasi Eksplorasi.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddService}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#122418] px-3.5 py-1.5 text-xs font-bold shadow-xs hover:scale-105 transition-all cursor-pointer"
            >
              <Plus size={13} />
              <span>Tambah Layanan</span>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {(form.services || []).map((srv, srvIdx) => (
              <div
                key={srv.id || srvIdx}
                className="relative rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-4.5 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-[#1D4A2F]/10 dark:border-white/5 pb-2">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#F5B301] bg-[#F5B301]/10 px-2 py-0.5 rounded-md">
                    Layanan 0{srvIdx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteService(srvIdx)}
                    title="Hapus layanan ini"
                    className="text-stone-400 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <Field label="Judul Layanan">
                      <input
                        type="text"
                        className={inputCls}
                        value={srv.title || ""}
                        onChange={(e) => handleUpdateService(srvIdx, "title", e.target.value)}
                        placeholder="Contoh: Brand Strategy & Visual Identity"
                      />
                    </Field>
                  </div>
                  <div>
                    <Field label="Tag / Kategori">
                      <input
                        type="text"
                        className={inputCls}
                        value={srv.tag || ""}
                        onChange={(e) => handleUpdateService(srvIdx, "tag", e.target.value)}
                        placeholder="Branding & Identity"
                      />
                    </Field>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <Field label="Pilih Ikon">
                      <select
                        className={inputCls}
                        value={srv.icon || "Palette"}
                        onChange={(e) => handleUpdateService(srvIdx, "icon", e.target.value)}
                      >
                        {AVAILABLE_ICONS.map((ic) => (
                          <option key={ic.id} value={ic.id}>
                            {ic.label} ({ic.id})
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Deskripsi Singkat">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={srv.desc || ""}
                        onChange={(e) => handleUpdateService(srvIdx, "desc", e.target.value)}
                        placeholder="Uraikan manfaat dan output layanan untuk klien..."
                      />
                    </Field>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Founder & Ownership Details */}
        <div className="rounded-2xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 bg-[#F9F8F3] dark:bg-[#0E1812] p-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301] flex items-center gap-1.5">
            <ShieldCheck size={14} />
            Data Kepemilikan &amp; Profil Pendiri (Founder Spotlight)
          </span>

          <div className="grid gap-5 md:grid-cols-3">
            <Field label="Nama Pemilik / Pendiri"><input className={inputCls} value={form.founder_name} onChange={setAgencyField("founder_name")} /></Field>
            <Field label="Jabatan Pendiri"><input className={inputCls} value={form.founder_role} onChange={setAgencyField("founder_role")} /></Field>
            <Field label="Tahun Didirikan"><input className={inputCls} value={form.founded_year} onChange={setAgencyField("founded_year")} /></Field>
          </div>

          <Field label="Bio &amp; Kredensial Pendiri">
            <textarea rows={2} className={inputCls} value={form.founder_bio} onChange={setAgencyField("founder_bio")} />
          </Field>

          <Field label="Kisah &amp; Visi Agensi (Story)">
            <textarea rows={3} className={inputCls} value={form.story} onChange={setAgencyField("story")} />
          </Field>

          <Field label="Manifesto Agensi">
            <textarea rows={2} className={inputCls} value={form.manifesto} onChange={setAgencyField("manifesto")} />
          </Field>

          {/* Media Menu Beranda: Di Balik Layar Studio (Founder & Team Photo) */}
          <div className="space-y-2 pt-2 border-t border-[#1D4A2F]/10 dark:border-[#F5B301]/15">
            <span className="block font-mono-alt text-[11px] uppercase tracking-[0.2em] text-[#7C8C85] dark:text-[#7C9487]">
              Foto Menu Beranda: Di Balik Layar Studio (Founder &amp; Team)
            </span>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                type="text"
                className={inputCls}
                value={form.founder_image || ""}
                onChange={setAgencyField("founder_image")}
                placeholder="URL foto /api/files/... atau pilih dari galeri"
              />
              <button
                type="button"
                onClick={() => setIsFounderPickerOpen(true)}
                className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white dark:bg-[#1A2E23] px-3.5 py-2.5 text-xs font-semibold text-[#1A221E] dark:text-[#F4F6F4] hover:border-[#F5B301] transition-colors"
              >
                <FolderSync size={14} className="text-[#1D4A2F] dark:text-[#F5B301]" />
                <span>Pilih Galeri</span>
              </button>
              <label className="flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105">
                {uploadingFounder ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                <span>Upload Foto</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleFounderUpload} />
              </label>
            </div>
            {form.founder_image && (
              <div className="mt-2 flex items-center gap-3 bg-white/50 dark:bg-black/20 p-2.5 rounded-xl border border-[#1D4A2F]/10 dark:border-white/10">
                <img src={mediaUrl(form.founder_image)} alt="Preview Di Balik Layar" className="h-16 w-20 rounded-lg object-cover shadow-sm" />
                <div>
                  <span className="text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] block">Foto Aktif Di Balik Layar Studio</span>
                  <span className="text-[10px] text-[#7C8C85] break-all">{form.founder_image}</span>
                </div>
              </div>
            )}
            <MediaPickerModal
              isOpen={isFounderPickerOpen}
              onClose={() => setIsFounderPickerOpen(false)}
              onSelect={(url) => setForm({ ...form, founder_image: url })}
              accept="image/*"
              currentValue={form.founder_image}
            />
          </div>
        </div>

        {/* Social Media Official Handles */}
        <div className="rounded-2xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 bg-[#F9F8F3] dark:bg-[#0E1812] p-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301] flex items-center gap-1.5">
            <Radio size={14} />
            Akun &amp; Tautan Sosial Media Resmi Agensi
          </span>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="space-y-2">
              <Field label="URL Instagram">
                <input className={inputCls} value={form.handles.instagram} onChange={setHandle("instagram")} />
              </Field>
              <Field label="Username Instagram">
                <input className={inputCls} value={form.handles.instagram_handle} onChange={setHandle("instagram_handle")} placeholder="@unforeseen.studioo" />
              </Field>
            </div>

            <div className="space-y-2">
              <Field label="URL TikTok">
                <input className={inputCls} value={form.handles.tiktok} onChange={setHandle("tiktok")} />
              </Field>
              <Field label="Username TikTok">
                <input className={inputCls} value={form.handles.tiktok_handle} onChange={setHandle("tiktok_handle")} placeholder="@unforeseen.studio" />
              </Field>
            </div>

            <div className="space-y-2">
              <Field label="URL YouTube">
                <input className={inputCls} value={form.handles.youtube} onChange={setHandle("youtube")} />
              </Field>
              <Field label="Nama Channel YouTube">
                <input className={inputCls} value={form.handles.youtube_handle} onChange={setHandle("youtube_handle")} placeholder="Unforeseen Studio" />
              </Field>
            </div>
          </div>
        </div>

        {/* Contact info */}
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="WhatsApp Konsultasi Agency (628xxx)">
            <input className={inputCls} value={form.contact_whatsapp} onChange={setAgencyField("contact_whatsapp")} />
          </Field>
          <Field label="Email Resmi Agency">
            <input className={inputCls} value={form.contact_email} onChange={setAgencyField("contact_email")} />
          </Field>
        </div>
      </div>
    </div>
  );
}
