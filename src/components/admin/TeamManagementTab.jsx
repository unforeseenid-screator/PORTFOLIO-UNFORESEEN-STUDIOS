import { useState, useEffect, useRef } from "react";
import { 
  Users, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Award, 
  Check, 
  X, 
  Image as ImageIcon,
  Instagram,
  Linkedin,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  MoveUp,
  MoveDown,
  Upload,
  Loader2,
  FolderSync,
  HardDrive,
  FolderOpen
} from "lucide-react";
import { toast } from "sonner";
import { API, useSite } from "@/context/SiteContext";
import axios from "axios";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import { compressImageToWebP } from "@/lib/imageCompressor";

export default function TeamManagementTab({ openMediaPicker, onNavigateTab, registerSaveAction }) {
  const { data, updateData, mediaUrl } = useSite();
  const team = data?.team || [];

  const [editingMember, setEditingMember] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);

  // File Manager & Media Picker States
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isGlobalPickerOpen, setIsGlobalPickerOpen] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [quickPhotoMember, setQuickPhotoMember] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    category: "design",
    photo: "",
    bio: "",
    experience: "",
    skillsStr: "",
    instagram: "",
    linkedin: "",
    isLeader: false
  });

  const handleOpenCreate = () => {
    setFormData({
      name: "",
      role: "",
      category: "design",
      photo: "",
      bio: "",
      experience: "3+ Tahun Pengalaman",
      skillsStr: "Brand Design, Typography, Visual Strategy",
      instagram: "",
      linkedin: "",
      isLeader: false
    });
    setIsCreating(true);
    setEditingMember(null);
  };

  const handleOpenEdit = (member) => {
    setFormData({
      id: member.id,
      name: member.name || "",
      role: member.role || "",
      category: member.category || "design",
      photo: member.photo || "",
      bio: member.bio || "",
      experience: member.experience || "",
      skillsStr: Array.isArray(member.skills) ? member.skills.join(", ") : (member.skills || ""),
      instagram: member.instagram || "",
      linkedin: member.linkedin || "",
      isLeader: Boolean(member.isLeader)
    });
    setEditingMember(member);
    setIsCreating(false);
  };

  const handleSaveMember = async (e) => {
    e?.preventDefault();
    if (!formData.name.trim()) {
      toast.error("Nama anggota tim wajib diisi");
      return;
    }
    if (!formData.role.trim()) {
      toast.error("Jabatan/Role anggota tim wajib diisi");
      return;
    }

    setSaving(true);
    try {
      const skillsArray = formData.skillsStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const memberPayload = {
        name: formData.name.trim(),
        role: formData.role.trim(),
        category: formData.category,
        photo: formData.photo.trim(),
        bio: formData.bio.trim(),
        experience: formData.experience.trim(),
        skills: skillsArray,
        instagram: formData.instagram.trim(),
        linkedin: formData.linkedin.trim(),
        isLeader: formData.isLeader
      };

      if (isCreating) {
        const res = await fetch("/api/team", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(memberPayload)
        });
        if (!res.ok) throw new Error("Gagal menambahkan anggota tim");
        const newMember = await res.json();
        updateData({ team: [...team, newMember] });
        toast.success(`Anggota tim "${newMember.name}" berhasil ditambahkan!`);
      } else if (editingMember) {
        const res = await fetch(`/api/team/${editingMember.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(memberPayload)
        });
        if (!res.ok) throw new Error("Gagal memperbarui anggota tim");
        const updated = await res.json();
        const updatedList = team.map((m) => (m.id === editingMember.id ? updated : m));
        updateData({ team: updatedList });
        toast.success(`Profil "${updated.name}" berhasil diperbarui!`);
      }

      setIsCreating(false);
      setEditingMember(null);
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan saat menyimpan data tim");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveRef = useRef(handleSaveMember);
  handleSaveRef.current = handleSaveMember;
  const isFormActiveRef = useRef(isCreating || Boolean(editingMember));
  isFormActiveRef.current = isCreating || Boolean(editingMember);

  useEffect(() => {
    if (registerSaveAction) {
      registerSaveAction(() => {
        if (isFormActiveRef.current) return handleSaveRef.current();
        toast.info("Perubahan profil tim tersimpan secara otomatis.");
      });
    }
    return () => {
      if (registerSaveAction) registerSaveAction(null);
    };
  }, [registerSaveAction]);

  const handleDeleteMember = async (memberId, memberName) => {
    if (!window.confirm(`Yakin ingin menghapus anggota tim "${memberName}"?`)) return;

    try {
      const res = await fetch(`/api/team/${memberId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus");
      updateData({ team: team.filter((m) => m.id !== memberId) });
      toast.success(`Anggota tim "${memberName}" berhasil dihapus.`);
    } catch (err) {
      console.error(err);
      toast.error("Gagal menghapus anggota tim");
    }
  };

  const handleQuickUpdatePhoto = async (newPhotoUrl) => {
    if (!quickPhotoMember) return;
    try {
      const res = await fetch(`/api/team/${quickPhotoMember.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photo: newPhotoUrl })
      });
      if (!res.ok) throw new Error("Gagal memperbarui foto");
      const updated = await res.json();
      const updatedList = team.map((m) => (m.id === quickPhotoMember.id ? updated : m));
      updateData({ team: updatedList });
      toast.success(`Foto profil "${quickPhotoMember.name}" berhasil diperbarui!`);
    } catch {
      toast.error("Gagal memperbarui foto anggota tim");
    } finally {
      setQuickPhotoMember(null);
    }
  };

  return (
    <div className="space-y-8" data-testid="admin-team-management-tab">
      {/* Header Info Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#1D4A2F]/5 dark:bg-[#121F17] border border-[#1D4A2F]/15 dark:border-[#F5B301]/20">
        <div>
          <div className="flex items-center gap-2">
            <Users className="text-[#1D4A2F] dark:text-[#F5B301]" size={20} />
            <h3 className="font-display text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Manajemen Profil &amp; Jabatan Tim Agensi
            </h3>
          </div>
          <p className="mt-1 text-xs text-[#5F7067] dark:text-[#A8BCB0]">
            Kelola daftar anggota tim, foto profil, jabatan, bio singkat, keahlian utama, dan tautan sosial media yang tampil di halaman <code>/team</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            data-testid="admin-team-open-media-manager"
            onClick={() => setIsGlobalPickerOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1D4A2F]/25 dark:border-[#F5B301]/30 bg-white/90 dark:bg-[#1A2E23] text-[#1D4A2F] dark:text-[#F5B301] hover:bg-[#1D4A2F]/10 dark:hover:bg-[#1D4A2F]/40 font-bold text-xs shadow-xs transition-all"
            title="Buka perpustakaan media & manajer file tim"
          >
            <HardDrive size={15} />
            <span>Manajer File Media</span>
          </button>

          {onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab("media")}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#1D4A2F]/15 dark:border-white/10 bg-transparent text-gray-600 dark:text-gray-300 hover:text-[#1D4A2F] dark:hover:text-[#F5B301] text-xs font-semibold transition-colors"
              title="Buka tab Manajer Media penuh"
            >
              <FolderOpen size={14} />
              <span className="hidden md:inline">Perpustakaan Penuh</span>
            </button>
          )}

          <button
            type="button"
            data-testid="admin-team-add-member-button"
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4A2F] hover:bg-[#255e3c] text-white dark:bg-[#F5B301] dark:hover:bg-[#ffc629] dark:text-[#122418] font-bold text-xs shadow-md transition-all shrink-0"
          >
            <Plus size={15} />
            <span>Tambah Anggota Tim</span>
          </button>
        </div>
      </div>

      {/* Member Form Modal / Drawer with 2-Column Split & Live Card Preview */}
      {(isCreating || editingMember) && (
        <div className="p-6 rounded-2xl border-2 border-[#1D4A2F]/30 dark:border-[#F5B301]/40 bg-white dark:bg-[#15231B] shadow-xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between border-b border-[#1D4A2F]/10 dark:border-white/10 pb-3">
            <h4 className="font-display font-bold text-[#1A221E] dark:text-[#F4F6F4] flex items-center gap-2">
              <Sparkles size={16} className="text-[#F5B301]" />
              <span>{isCreating ? "Tambah Anggota Tim Baru" : `Edit Profil: ${formData.name}`}</span>
            </h4>
            <button
              type="button"
              onClick={() => {
                setIsCreating(false);
                setEditingMember(null);
              }}
              className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-gray-500"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Form Column (7 cols) */}
            <form onSubmit={handleSaveMember} className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Misal: ALIF H atau Rian Pratama"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#1D4A2F]/20 dark:border-white/15 bg-[#F9F8F3] dark:bg-[#0A140E] text-[#1A221E] dark:text-white focus:outline-none focus:border-[#F5B301]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] mb-1">
                    Jabatan / Role Resmi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Misal: Founder & Creative Director / Senior Photographer"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#1D4A2F]/20 dark:border-white/15 bg-[#F9F8F3] dark:bg-[#0A140E] text-[#1A221E] dark:text-white focus:outline-none focus:border-[#F5B301]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] mb-1">
                    Kategori Divisi
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#1D4A2F]/20 dark:border-white/15 bg-[#F9F8F3] dark:bg-[#0A140E] text-[#1A221E] dark:text-white focus:outline-none focus:border-[#F5B301]"
                  >
                    <option value="leadership">Creative Leadership</option>
                    <option value="design">Brand &amp; Graphic Design</option>
                    <option value="photo-video">Fotografer &amp; Drone</option>
                    <option value="concept">Design &amp; Wireframe</option>
                    <option value="motion">Motion &amp; Video</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] mb-1">
                    Badge Pengalaman / Status
                  </label>
                  <input
                    type="text"
                    placeholder="Misal: 4+ Tahun Pengalaman"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#1D4A2F]/20 dark:border-white/15 bg-[#F9F8F3] dark:bg-[#0A140E] text-[#1A221E] dark:text-white focus:outline-none focus:border-[#F5B301]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-5">
                  <input
                    type="checkbox"
                    id="isLeaderCheck"
                    checked={formData.isLeader}
                    onChange={(e) => setFormData({ ...formData, isLeader: e.target.checked })}
                    className="h-4 w-4 rounded accent-[#F5B301]"
                  />
                  <label htmlFor="isLeaderCheck" className="text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4] cursor-pointer">
                    Tandai Founder / Leader
                  </label>
                </div>
              </div>

              {/* Photo URL & Media File Manager / Upload */}
              <div className="p-3.5 rounded-2xl border border-[#1D4A2F]/15 dark:border-white/10 bg-white/70 dark:bg-black/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] flex items-center gap-1.5">
                    <ImageIcon size={14} className="text-[#1D4A2F] dark:text-[#F5B301]" />
                    <span>Foto Profil Anggota (Manajer File Media)</span>
                  </label>
                  {formData.photo && (
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, photo: "" }))}
                      className="text-[11px] text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <X size={12} /> Hapus Foto
                    </button>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {/* Thumbnail Preview Box */}
                  <div className="relative h-16 w-16 shrink-0 rounded-xl overflow-hidden border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-stone-100 dark:bg-[#0E1B13] flex items-center justify-center shadow-xs">
                    {formData.photo ? (
                      <img
                        src={mediaUrl(formData.photo)}
                        alt="Foto Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-stone-400 dark:text-stone-600 flex flex-col items-center">
                        <ImageIcon size={20} />
                        <span className="text-[9px] mt-0.5 font-medium">Kosong</span>
                      </div>
                    )}
                  </div>

                  {/* Action buttons & URL input */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        data-testid="admin-team-pick-media-button"
                        onClick={() => setIsPickerOpen(true)}
                        className="px-3.5 py-2 rounded-xl border border-[#1D4A2F]/25 dark:border-[#F5B301]/35 bg-[#1D4A2F]/10 dark:bg-[#F5B301]/10 text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] hover:bg-[#1D4A2F]/20 dark:hover:bg-[#F5B301]/20 flex items-center gap-1.5 transition-all shadow-xs"
                      >
                        <FolderSync size={14} />
                        <span>Pilih dari Manajer File</span>
                      </button>

                      <label className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-3.5 py-2 text-xs font-bold text-white dark:text-[#1D4A2F] transition-transform hover:scale-105 shadow-xs">
                        {uploadingPhoto ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                        <span>{uploadingPhoto ? "Mengunggah..." : "Upload Foto (WebP)"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingPhoto}
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setUploadingPhoto(true);
                            try {
                              const processedFile = await compressImageToWebP(file, {
                                quality: 0.85,
                                maxWidth: 1600,
                                maxHeight: 1600,
                              });
                              const fd = new FormData();
                              fd.append("file", processedFile);
                              const res = await axios.post(`${API}/upload`, fd);
                              setFormData((prev) => ({ ...prev, photo: res.data.url }));
                              toast.success("Foto profil berhasil dikompres ke WebP & disimpan!");
                            } catch {
                              toast.error("Gagal mengupload foto");
                            } finally {
                              setUploadingPhoto(false);
                              e.target.value = "";
                            }
                          }}
                        />
                      </label>
                    </div>

                    <input
                      type="text"
                      placeholder="Atau tempel URL gambar langsung..."
                      value={formData.photo}
                      onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#1D4A2F]/15 dark:border-white/10 bg-[#F9F8F3] dark:bg-[#0A140E] text-[#1A221E] dark:text-white focus:outline-none focus:border-[#F5B301]"
                    />
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] mb-1">
                  Bio Singkat &amp; Deskripsi Keahlian
                </label>
                <textarea
                  rows={2}
                  placeholder="Jelaskan peran, pengalaman, dan keahlian spesifik anggota tim..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#1D4A2F]/20 dark:border-white/15 bg-[#F9F8F3] dark:bg-[#0A140E] text-[#1A221E] dark:text-white focus:outline-none focus:border-[#F5B301]"
                />
              </div>

              {/* Skills */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] mb-1">
                  Keahlian Utama (Pisahkan dengan Koma)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Brand Strategy, Logo Design, Figma, Sony Cine Rig"
                  value={formData.skillsStr}
                  onChange={(e) => setFormData({ ...formData, skillsStr: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#1D4A2F]/20 dark:border-white/15 bg-[#F9F8F3] dark:bg-[#0A140E] text-[#1A221E] dark:text-white focus:outline-none focus:border-[#F5B301]"
                />
              </div>

              {/* Form Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#1D4A2F]/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingMember(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded-xl bg-[#1D4A2F] hover:bg-[#255e3c] text-white dark:bg-[#F5B301] dark:hover:bg-[#ffc629] dark:text-[#122418] font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <Save size={14} />
                  <span>{saving ? "Menyimpan..." : "Simpan Anggota Tim"}</span>
                </button>
              </div>
            </form>

            {/* Live Interactive Card Preview Column (5 cols) */}
            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#09150E] border-2 border-[#173824] text-white space-y-3 sticky top-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#173824]">
                <span className="text-[10px] font-mono font-bold text-[#F5B301] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles size={12} /> Live Preview Kartu Tim
                </span>
                <span className="text-[10px] text-gray-400">/team</span>
              </div>

              <div className={`p-4 rounded-xl border transition-all ${
                formData.isLeader
                  ? "border-2 border-[#F5B301] bg-gradient-to-br from-[#122b1e] to-[#0A170F] shadow-lg"
                  : "border-[#1D4A2F]/30 bg-[#0E1D14]"
              }`}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    {formData.photo ? (
                      <img
                        src={mediaUrl(formData.photo)}
                        alt={formData.name || "Preview"}
                        className="h-14 w-14 rounded-2xl object-cover border-2 border-[#F5B301] shadow-xs shrink-0"
                      />
                    ) : (
                      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#123320] to-[#1D4A2F] text-[#F5B301] font-black text-lg border border-[#F5B301] shrink-0">
                        {(formData.name || "T")[0]}
                      </div>
                    )}
                    <div>
                      <h4 className="font-display font-bold text-sm text-white">
                        {formData.name || "Nama Anggota"}
                      </h4>
                      <p className="text-xs text-[#F5B301] font-semibold mt-0.5">
                        {formData.role || "Jabatan & Role"}
                      </p>
                    </div>
                  </div>

                  {formData.isLeader && (
                    <span className="rounded-full bg-[#F5B301] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#122418]">
                      Leader
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#A8BCB0] leading-relaxed line-clamp-3 mb-3">
                  {formData.bio || "Deskripsi bio dan keahlian spesifik anggota tim akan tampil di sini..."}
                </p>

                {formData.skillsStr && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {formData.skillsStr.split(",").map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded text-[10px] bg-[#14291D] text-[#D1DCD6] border border-[#173824]"
                      >
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 border-t border-[#173824] flex items-center justify-between text-[10px] text-gray-400 font-mono">
                  <span>{formData.experience || "Pengalaman"}</span>
                  <span className="text-[#F5B301] capitalize">{formData.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Member Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {team.map((member, idx) => (
          <div
            key={member.id || idx}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
              member.isLeader
                ? "border-2 border-[#F5B301] bg-white dark:bg-[#14261B] shadow-md"
                : "border-[#1D4A2F]/15 dark:border-white/10 bg-white/90 dark:bg-[#101D15]"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  {member.photo ? (
                    <img
                      src={mediaUrl(member.photo)}
                      alt={member.name}
                      className="h-14 w-14 rounded-2xl object-cover border-2 border-[#F5B301] shadow-xs shrink-0"
                    />
                  ) : (
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#123320] to-[#1D4A2F] text-[#F5B301] font-black text-lg border border-[#F5B301] shrink-0">
                      {(member.name || "T")[0]}
                    </div>
                  )}
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#1A221E] dark:text-[#F4F6F4]">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#F5B301] font-semibold mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                {member.isLeader && (
                  <span className="rounded-full bg-[#F5B301] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#122418]">
                    Leader
                  </span>
                )}
              </div>

              <p className="text-xs text-[#5F7067] dark:text-[#A8BCB0] leading-relaxed line-clamp-2 mb-3">
                {member.bio}
              </p>

              {member.skills && Array.isArray(member.skills) && member.skills.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {member.skills.slice(0, 3).map((s, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded text-[10px] bg-[#1D4A2F]/5 dark:bg-[#0A140E] text-[#2A3831] dark:text-[#D1DCD6] border border-[#1D4A2F]/10 dark:border-white/5"
                    >
                      {s}
                    </span>
                  ))}
                  {member.skills.length > 3 && (
                    <span className="text-[10px] text-[#7C8C85] self-center">
                      +{member.skills.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#1D4A2F]/10 dark:border-white/10 flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono text-[#7C8C85] dark:text-[#7C9487]">
                {member.experience || member.category}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  data-testid={`admin-team-quick-photo-${member.id}`}
                  onClick={() => setQuickPhotoMember(member)}
                  className="p-1.5 rounded-lg border border-[#1D4A2F]/15 dark:border-white/10 text-[#1D4A2F] dark:text-[#F5B301] hover:bg-[#1D4A2F]/10 transition-colors"
                  title="Ganti foto dari Manajer File Media"
                >
                  <FolderSync size={13} />
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenEdit(member)}
                  className="p-1.5 rounded-lg border border-[#1D4A2F]/15 dark:border-white/10 text-[#1D4A2F] dark:text-[#F5B301] hover:bg-[#1D4A2F]/10 transition-colors"
                  title="Edit profil anggota tim"
                >
                  <Edit3 size={13} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteMember(member.id, member.name)}
                  className="p-1.5 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-colors"
                  title="Hapus anggota tim"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Media Picker Modal for Member Form */}
      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(url) => setFormData((prev) => ({ ...prev, photo: url }))}
        accept="image/*"
        currentValue={formData.photo}
      />

      {/* Global Media Manager Modal for Team Header */}
      <MediaPickerModal
        isOpen={isGlobalPickerOpen}
        onClose={() => setIsGlobalPickerOpen(false)}
        onSelect={(url) => {
          if (isCreating || editingMember) {
            setFormData((prev) => ({ ...prev, photo: url }));
            toast.success("Foto berhasil diterapkan ke profil anggota tim!");
          } else {
            handleOpenCreate();
            setFormData((prev) => ({ ...prev, photo: url }));
            toast.success("Foto diterapkan! Silakan lengkapi profil anggota tim baru.");
          }
          setIsGlobalPickerOpen(false);
        }}
        accept="image/*"
        currentValue=""
      />

      {/* Quick Photo Update Modal for Specific Member Card */}
      {quickPhotoMember && (
        <MediaPickerModal
          isOpen={Boolean(quickPhotoMember)}
          onClose={() => setQuickPhotoMember(null)}
          onSelect={(url) => handleQuickUpdatePhoto(url)}
          accept="image/*"
          currentValue={quickPhotoMember.photo}
        />
      )}
    </div>
  );
}
