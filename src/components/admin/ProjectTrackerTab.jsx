import { useState, useEffect } from "react";
import { toast } from "sonner";
import { 
  Plus, 
  Search, 
  KeyRound, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ExternalLink, 
  Copy, 
  MessageSquare, 
  Upload, 
  Trash2, 
  Pencil, 
  ShieldCheck, 
  QrCode, 
  X, 
  Send, 
  Loader2, 
  Share2, 
  FileText, 
  Eye, 
  Lock,
  Layers,
  Palette,
  Image as ImageIcon
} from "lucide-react";
import { adminHttp } from "@/pages/Admin";
import { API, useSite } from "@/context/SiteContext";
import MediaPickerModal from "@/components/admin/MediaPickerModal";

const inputCls =
  "w-full rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#F5B301] focus:ring-2 focus:ring-[#F5B301]/20";

const STEP_LABELS = {
  1: "1. Briefing & Kuesioner",
  2: "2. Konsep & Eksplorasi Awal",
  3: "3. Draft Desain & Sesi Revisi",
  4: "4. Finalisasi & Approval",
  5: "5. Pelunasan & Serah Terima"
};

export default function ProjectTrackerTab({ onSaved, registerSaveAction }) {
  const { data, refresh, mediaUrl } = useSite();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal create/edit project
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    code: "",
    title: "",
    clientName: "",
    clientWhatsapp: "",
    packageName: "Brand Identity Pro",
    startDate: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
    estimatedFinish: "14 Hari Kerja",
    currentStep: 1,
    statusLabel: "Tahap Briefing & Kuesioner",
    totalPrice: "Rp 3.500.000",
    depositPaid: "Rp 1.750.000",
    remainingPayment: "Rp 1.750.000",
    isPaidOff: false,
    briefingVisualStyle: "Minimalist Modern & Premium",
    briefingAudience: "Eksekutif Muda 25-40 Tahun",
    drafts: []
  });

  // Modal manage drafts & comments
  const [activeProjectDetail, setActiveProjectDetail] = useState(null);
  const [detailModalTab, setDetailModalTab] = useState("briefing"); // "briefing" | "drafts" | "messages" | "financial"
  const [isEditingBriefing, setIsEditingBriefing] = useState(false);
  const [briefingFormData, setBriefingFormData] = useState({
    visualStyle: "",
    targetAudience: "",
    colorPaletteText: "",
    deliverablesText: "",
    notes: ""
  });
  const [newHistoryNote, setNewHistoryNote] = useState("");
  const [adminReplyText, setAdminReplyText] = useState("");
  const [isDraftPickerOpen, setIsDraftPickerOpen] = useState(false);
  const [newDraftVersion, setNewDraftVersion] = useState("Draft v1.0");
  const [newDraftTitle, setNewDraftTitle] = useState("");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await adminHttp.get(`${API}/projects`);
      setProjects(res.data || []);
    } catch (err) {
      console.error("Failed to load projects:", err);
      // Fallback from SiteContext
      if (data?.projects) {
        setProjects(data.projects);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const generateRandomCode = () => {
    const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    let randomPart = "";
    for (let i = 0; i < 4; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const year = new Date().getFullYear();
    return `PRJ-${randomPart}-${year}`;
  };

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData({
      code: generateRandomCode(),
      title: "",
      clientName: "",
      clientWhatsapp: "",
      packageName: "Brand Identity Pro",
      startDate: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
      estimatedFinish: "14 Hari Kerja",
      currentStep: 1,
      statusLabel: "Tahap Briefing & Kuesioner",
      totalPrice: "Rp 3.500.000",
      depositPaid: "Rp 1.750.000",
      remainingPayment: "Rp 1.750.000",
      isPaidOff: false,
      briefingVisualStyle: "Minimalist Modern & Premium",
      briefingAudience: "Eksekutif Muda & Komunitas Kreatif",
      drafts: []
    });
    setIsModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditingProject(p);
    setFormData({
      code: p.code || "",
      title: p.title || "",
      clientName: p.clientName || "",
      clientWhatsapp: p.clientWhatsapp || "",
      packageName: p.packageName || "Brand Identity Pro",
      startDate: p.startDate || "",
      estimatedFinish: p.estimatedFinish || "",
      currentStep: p.currentStep || 1,
      statusLabel: p.statusLabel || STEP_LABELS[p.currentStep || 1],
      totalPrice: p.totalPrice || "Rp 0",
      depositPaid: p.depositPaid || "Rp 0",
      remainingPayment: p.remainingPayment || "Rp 0",
      isPaidOff: Boolean(p.isPaidOff),
      briefingVisualStyle: p.briefing?.visualStyle || "Modern",
      briefingAudience: p.briefing?.targetAudience || "Umum",
      drafts: p.drafts || []
    });
    setIsModalOpen(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.clientName) {
      toast.error("Judul proyek dan nama klien wajib diisi!");
      return;
    }

    try {
      const payload = {
        code: formData.code.trim().toUpperCase(),
        title: formData.title,
        clientName: formData.clientName,
        clientWhatsapp: formData.clientWhatsapp,
        packageName: formData.packageName,
        startDate: formData.startDate,
        estimatedFinish: formData.estimatedFinish,
        currentStep: Number(formData.currentStep),
        statusLabel: formData.statusLabel || STEP_LABELS[formData.currentStep],
        totalPrice: formData.totalPrice,
        depositPaid: formData.depositPaid,
        remainingPayment: formData.remainingPayment,
        isPaidOff: formData.isPaidOff,
        briefing: {
          visualStyle: formData.briefingVisualStyle,
          targetAudience: formData.briefingAudience,
          colorPalette: ["#1D4A2F (Deep Forest Green)", "#F5B301 (Warm Gold)"],
          deliverables: ["Vector Logo (AI, EPS)", "PNG 300DPI", "Brand Guidelines"],
          history: editingProject?.briefing?.history || [
            { date: new Date().toLocaleDateString("id-ID"), note: "Proyek dibuat oleh Admin." }
          ]
        },
        drafts: formData.drafts
      };

      if (editingProject) {
        await adminHttp.put(`${API}/projects/${editingProject.id}`, payload);
        toast.success("Data proyek berhasil diperbarui!");
      } else {
        await adminHttp.post(`${API}/projects`, payload);
        toast.success("Proyek baru berhasil dibuat!");
      }

      setIsModalOpen(false);
      fetchProjects();
      if (onSaved) onSaved();
    } catch (err) {
      console.error("Save project error:", err);
      toast.error("Gagal menyimpan data proyek.");
    }
  };

  const handleDeleteProject = async (id, code) => {
    try {
      await adminHttp.delete(`${API}/projects/${id}`);
      toast.success(`Proyek ${code} berhasil dihapus.`);
      fetchProjects();
      if (activeProjectDetail?.id === id) setActiveProjectDetail(null);
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Gagal menghapus proyek.");
    }
  };

  const handleUpdateStep = async (p, step) => {
    const newStep = Number(step);
    const newStatus = STEP_LABELS[newStep];
    try {
      await adminHttp.put(`${API}/projects/${p.id}`, {
        currentStep: newStep,
        statusLabel: newStatus
      });
      toast.success(`Tahapan ${p.code} diubah ke ${newStatus}`);
      fetchProjects();
      if (activeProjectDetail?.id === p.id) {
        setActiveProjectDetail((prev) => ({ ...prev, currentStep: newStep, statusLabel: newStatus }));
      }
    } catch {
      toast.error("Gagal mengubah tahapan.");
    }
  };

  const handleTogglePaid = async (p) => {
    const updatedPaid = !p.isPaidOff;
    try {
      await adminHttp.put(`${API}/projects/${p.id}`, {
        isPaidOff: updatedPaid,
        currentStep: updatedPaid ? 5 : p.currentStep
      });
      toast.success(`Status ${p.code} diubah menjadi: ${updatedPaid ? "Lunas (Paid Off)" : "Belum Lunas"}`);
      fetchProjects();
      if (activeProjectDetail?.id === p.id) {
        setActiveProjectDetail((prev) => ({ ...prev, isPaidOff: updatedPaid }));
      }
    } catch {
      toast.error("Gagal mengubah status pelunasan.");
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Kode akses ${code} berhasil disalin ke clipboard!`);
  };

  const handleCopyLink = (code) => {
    const url = `${window.location.origin}/portal-progres`;
    navigator.clipboard.writeText(`${url} (Kode Akses: ${code})`);
    toast.success(`Tautan portal dengan kode ${code} disalin!`);
  };

  const handleShareWhatsApp = (p) => {
    const num = (p.clientWhatsapp || "").replace(/\D/g, "");
    const portalUrl = `${window.location.origin}/portal-progres`;
    const msg = `Halo ${p.clientName}, ini adalah akses ke Client Portal & Progress Tracker pengerjaan desain Anda bersama UnForeSeen Studio:\n\n🔗 Link Portal: ${portalUrl}\n🔑 Unique Access Code: *${p.code}*\n\nAnda dapat memantau tahapan progres, meninjau preview draft ber-watermark, dan memberikan catatan revisi langsung melalui portal. Terima kasih!`;
    const targetUrl = num ? `https://wa.me/${num}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    const link = document.createElement("a");
    link.href = targetUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
  };

  const handleSendAdminReply = async (e) => {
    e.preventDefault();
    if (!adminReplyText.trim() || !activeProjectDetail) return;

    try {
      await adminHttp.post(`${API}/portal/project/${activeProjectDetail.code}/comment`, {
        sender: "Studio Admin / Art Director",
        role: "admin",
        text: adminReplyText.trim()
      });
      toast.success("Balasan admin berhasil dikirim ke portal klien!");
      setAdminReplyText("");
      // refresh detail
      const res = await adminHttp.get(`${API}/portal/project/${activeProjectDetail.code}`);
      if (res.data?.project) {
        setActiveProjectDetail(res.data.project);
      }
      fetchProjects();
    } catch {
      toast.error("Gagal mengirim balasan.");
    }
  };

  const openProjectDetail = (p, tab = "briefing") => {
    setActiveProjectDetail(p);
    setDetailModalTab(tab);
    setIsEditingBriefing(false);
    setBriefingFormData({
      visualStyle: p.briefing?.visualStyle || "Minimalist Modern & Premium",
      targetAudience: p.briefing?.targetAudience || "Eksekutif Muda 25-40 Tahun",
      colorPaletteText: (p.briefing?.colorPalette || ["#1D4A2F (Deep Forest Green)", "#F5B301 (Warm Gold)"]).join(", "),
      deliverablesText: (p.briefing?.deliverables || ["Vector Logo (AI, EPS)", "PNG 300DPI", "Brand Guidelines"]).join(", "),
      notes: p.briefing?.notes || ""
    });
    setNewHistoryNote("");
  };

  const handleSaveBriefingAdmin = async (e) => {
    if (e) e.preventDefault();
    if (!activeProjectDetail) return;

    const palette = briefingFormData.colorPaletteText
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    const deliverables = briefingFormData.deliverablesText
      .split(",")
      .map((d) => d.trim())
      .filter(Boolean);

    const updatedBriefing = {
      ...activeProjectDetail.briefing,
      visualStyle: briefingFormData.visualStyle || "Modern & Clean",
      targetAudience: briefingFormData.targetAudience || "Umum",
      colorPalette: palette.length ? palette : ["#1D4A2F", "#F5B301"],
      deliverables: deliverables.length ? deliverables : ["Vector Logo", "PNG 300DPI"],
      notes: briefingFormData.notes || "",
      history: [
        ...(activeProjectDetail.briefing?.history || []),
        {
          date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
          time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          note: `Briefing diperbarui oleh Admin: Gaya "${briefingFormData.visualStyle}"`
        }
      ]
    };

    try {
      await adminHttp.put(`${API}/projects/${activeProjectDetail.id}`, {
        briefing: updatedBriefing
      });
      toast.success("Detail briefing berhasil disimpan & disinkronkan ke portal klien!");
      setActiveProjectDetail((prev) => ({ ...prev, briefing: updatedBriefing }));
      setIsEditingBriefing(false);
      fetchProjects();
    } catch {
      toast.error("Gagal menyimpan pembaruan briefing.");
    }
  };

  const handleAddBriefingHistoryNote = async (e) => {
    if (e) e.preventDefault();
    if (!newHistoryNote.trim() || !activeProjectDetail) return;

    const newLog = {
      date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      note: newHistoryNote.trim()
    };

    const updatedHistory = [...(activeProjectDetail.briefing?.history || []), newLog];
    const updatedBriefing = {
      ...activeProjectDetail.briefing,
      history: updatedHistory
    };

    try {
      await adminHttp.put(`${API}/projects/${activeProjectDetail.id}`, {
        briefing: updatedBriefing
      });
      toast.success("Catatan riwayat briefing berhasil ditambahkan!");
      setActiveProjectDetail((prev) => ({ ...prev, briefing: updatedBriefing }));
      setNewHistoryNote("");
      fetchProjects();
    } catch {
      toast.error("Gagal menambahkan riwayat briefing.");
    }
  };

  const handleApproveBriefingStage = async () => {
    if (!activeProjectDetail) return;
    try {
      const updatedHistory = [
        ...(activeProjectDetail.briefing?.history || []),
        {
          date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
          time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          note: "Briefing disetujui oleh Admin. Proyek berlanjut ke Tahap 2: Konsep & Eksplorasi Awal."
        }
      ];

      const approveMsg = {
        id: `msg-${Date.now()}`,
        sender: "Studio Art Director",
        role: "admin",
        time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        text: "Briefing telah kami tinjau dan disetujui! Tim desainer mulai mengerjakan sketsa & konsep awal."
      };

      await adminHttp.put(`${API}/projects/${activeProjectDetail.id}`, {
        currentStep: 2,
        statusLabel: STEP_LABELS[2],
        briefing: {
          ...activeProjectDetail.briefing,
          history: updatedHistory
        },
        messages: [...(activeProjectDetail.messages || []), approveMsg]
      });

      toast.success("Briefing disetujui! Proyek dilanjutkan ke Tahap 2 (Konsep Awal).");
      setActiveProjectDetail((prev) => ({
        ...prev,
        currentStep: 2,
        statusLabel: STEP_LABELS[2],
        briefing: { ...prev.briefing, history: updatedHistory },
        messages: [...(prev.messages || []), approveMsg]
      }));
      fetchProjects();
    } catch {
      toast.error("Gagal menyetujui tahapan briefing.");
    }
  };

  const handleAddDraftMedia = async (url) => {
    if (!activeProjectDetail) return;
    const newDraft = {
      id: `draft-${Date.now()}`,
      name: newDraftTitle || `Eksplorasi Konsep ${newDraftVersion}`,
      version: newDraftVersion,
      image: url,
      description: "Draft ber-watermark otomatis oleh sistem untuk kebutuhan diskusi & review."
    };

    const updatedDrafts = [...(activeProjectDetail.drafts || []), newDraft];
    try {
      await adminHttp.put(`${API}/projects/${activeProjectDetail.id}`, {
        drafts: updatedDrafts
      });
      toast.success("File draft berhasil ditambahkan ke portal klien!");
      setActiveProjectDetail((prev) => ({ ...prev, drafts: updatedDrafts }));
      setIsDraftPickerOpen(false);
      setNewDraftTitle("");
      fetchProjects();
    } catch {
      toast.error("Gagal menambahkan draft.");
    }
  };

  const handleDeleteDraft = async (draftId) => {
    if (!activeProjectDetail) return;
    const updatedDrafts = (activeProjectDetail.drafts || []).filter((d) => d.id !== draftId);
    try {
      await adminHttp.put(`${API}/projects/${activeProjectDetail.id}`, {
        drafts: updatedDrafts
      });
      toast.success("Draft berhasil dihapus.");
      setActiveProjectDetail((prev) => ({ ...prev, drafts: updatedDrafts }));
      fetchProjects();
    } catch {
      toast.error("Gagal menghapus draft.");
    }
  };

  // Filter projects by search
  const filteredProjects = projects.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      (p.title || "").toLowerCase().includes(q) ||
      (p.clientName || "").toLowerCase().includes(q) ||
      (p.code || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto" data-testid="admin-project-tracker-tab">
      
      {/* Top Banner Header */}
      <div className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-white dark:bg-[#14221A] p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-[#F5B301]/15 text-[#F5B301]">
              <KeyRound size={20} />
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Lacak Progres Proyek &amp; Client Portal
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#7C8C85] dark:text-[#7C9487] max-w-2xl mt-1">
            Kelola proyek pengerjaan desain grafis, terbitkan <strong>Unique Access Code</strong> untuk klien, pantau milestone pengerjaan, unggah draft ber-watermark, dan tanggapi sesi revisi klien.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            data-testid="admin-btn-create-project"
            onClick={openCreateModal}
            className="flex items-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-3 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <Plus size={16} /> Buat Proyek Baru
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 shadow-sm">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] block">
            Total Proyek
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#1D4A2F] dark:text-[#F5B301] mt-1">
            {projects.length}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 shadow-sm">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] block">
            Sedang Berjalan
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 mt-1">
            {projects.filter((p) => p.currentStep < 5).length}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 shadow-sm">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] block">
            Lunas &amp; Selesai
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#2BB36A] mt-1">
            {projects.filter((p) => p.isPaidOff).length}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#14221A] border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 shadow-sm">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487] block">
            Sesi Revisi Aktif
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-sky-500 mt-1">
            {projects.filter((p) => p.currentStep === 3).length}
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kode proyek, judul, atau klien..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] text-xs sm:text-sm text-stone-800 dark:text-stone-100 outline-none focus:border-[#F5B301]"
          />
        </div>

        <div className="text-xs text-[#7C8C85] dark:text-[#7C9487]">
          Menampilkan <strong>{filteredProjects.length}</strong> dari <strong>{projects.length}</strong> proyek
        </div>
      </div>

      {/* Projects List Grid */}
      {loading ? (
        <div className="p-12 text-center">
          <Loader2 size={28} className="animate-spin mx-auto text-[#F5B301]" />
          <span className="mt-3 block text-xs text-stone-400">Memuat data proyek portal...</span>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white/40 dark:bg-[#14221A]/40">
          <KeyRound size={36} className="mx-auto text-stone-400 mb-3" />
          <h4 className="font-bold text-sm text-stone-700 dark:text-stone-300">Belum Ada Proyek</h4>
          <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
            Tekan tombol "Buat Proyek Baru" di atas untuk menambahkan proyek pertama dan menghasilkan kode akses unik untuk klien.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((p) => (
            <div
              key={p.id || p.code}
              className="rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#14221A] p-5 sm:p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-stone-100 dark:border-white/5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    {/* Badge Unique Code */}
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5B301]/15 border border-[#F5B301]/30 text-[#1D4A2F] dark:text-[#F5B301] font-mono font-bold text-xs">
                      <KeyRound size={12} /> {p.code}
                    </span>

                    {/* Step Badge */}
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1D4A2F]/10 dark:bg-white/10 text-xs font-semibold">
                      {p.statusLabel || STEP_LABELS[p.currentStep]}
                    </span>

                    {/* Paid status */}
                    <button
                      type="button"
                      onClick={() => handleTogglePaid(p)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-transform hover:scale-105 cursor-pointer ${
                        p.isPaidOff
                          ? "bg-[#2BB36A]/20 text-[#2BB36A] dark:text-[#4ADE80]"
                          : "bg-rose-500/20 text-rose-500"
                      }`}
                      title="Klik untuk mengubah status lunas"
                    >
                      {p.isPaidOff ? "✓ Lunas (Paid Off)" : "Belum Lunas"}
                    </button>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                    {p.title}
                  </h3>
                  
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#7C8C85] dark:text-[#7C9487]">
                    <span>Klien: <strong className="text-stone-800 dark:text-stone-200">{p.clientName}</strong></span>
                    <span>•</span>
                    <span>Paket: <strong className="text-[#F5B301]">{p.packageName}</strong></span>
                    <span>•</span>
                    <span>Estimasi: <strong>{p.estimatedFinish || "-"}</strong></span>
                  </div>
                </div>

                {/* Quick Action Buttons for Code & Share */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyCode(p.code)}
                    className="p-2 rounded-xl bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 text-stone-600 dark:text-stone-300 transition-colors"
                    title="Salin Kode Akses Proyek"
                  >
                    <Copy size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyLink(p.code)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 text-xs font-semibold text-stone-700 dark:text-stone-200 transition-colors"
                    title="Salin Tautan Portal Klien"
                  >
                    <ExternalLink size={13} /> Link Portal
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShareWhatsApp(p)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#2BB36A] hover:bg-[#249658] text-white text-xs font-bold transition-all shadow-sm"
                    title="Bagikan Kode & Link ke WhatsApp Klien"
                  >
                    <Share2 size={13} /> WA
                  </button>

                  {/* Dedicated Detail Briefing Button */}
                  <button
                    type="button"
                    data-testid={`admin-btn-briefing-${p.code}`}
                    onClick={() => openProjectDetail(p, "briefing")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-[#F5B301] text-xs font-bold hover:bg-amber-500/25 transition-all shadow-sm cursor-pointer"
                  >
                    <FileText size={14} className="text-[#F5B301]" /> Detail Briefing
                  </button>

                  {/* Drafts Button */}
                  <button
                    type="button"
                    onClick={() => openProjectDetail(p, "drafts")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 text-xs font-semibold text-stone-700 dark:text-stone-200 transition-colors"
                  >
                    <ImageIcon size={13} /> Draft ({(p.drafts || []).length})
                  </button>

                  {/* Discussions Button */}
                  <button
                    type="button"
                    onClick={() => openProjectDetail(p, "messages")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 text-xs font-semibold text-stone-700 dark:text-stone-200 transition-colors"
                  >
                    <MessageSquare size={13} /> Diskusi ({(p.messages || []).length})
                  </button>
                </div>
              </div>

              {/* Bottom Quick Row: Step Selector & Admin Actions */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-500">Tahapan Milestone:</span>
                  <select
                    value={p.currentStep}
                    onChange={(e) => handleUpdateStep(p, e.target.value)}
                    className="bg-stone-50 dark:bg-[#0E1812] border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 rounded-xl px-2.5 py-1 text-xs font-bold text-stone-800 dark:text-stone-100 outline-none"
                  >
                    <option value="1">Langkah 1: Briefing &amp; Kuesioner</option>
                    <option value="2">Langkah 2: Konsep &amp; Eksplorasi Awal</option>
                    <option value="3">Langkah 3: Draft Desain &amp; Revisi</option>
                    <option value="4">Langkah 4: Finalisasi &amp; Approval</option>
                    <option value="5">Langkah 5: Pelunasan &amp; Serah Terima</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[#7C8C85] dark:text-[#7C9487]">
                    Tagihan: <strong>{p.totalPrice || "Rp 0"}</strong> (Sisa: <strong className="text-[#F5B301]">{p.remainingPayment || "Rp 0"}</strong>)
                  </span>

                  <button
                    type="button"
                    onClick={() => openEditModal(p)}
                    className="p-1.5 text-stone-500 hover:text-stone-900 dark:hover:text-white transition-colors"
                    title="Edit Proyek"
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p.id, p.code)}
                    className="p-1.5 text-rose-500 hover:text-rose-700 transition-colors"
                    title="Hapus Proyek"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: FORM BUAT / EDIT PROYEK                                          */}
      {/* ========================================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#14221A] border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-white/10 pb-4">
              <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-white flex items-center gap-2">
                <KeyRound size={20} className="text-[#F5B301]" />
                {editingProject ? "Edit Data Proyek" : "Buat Proyek Baru untuk Klien"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-white/10 text-stone-500"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Unique Access Code:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      className={`${inputCls} font-mono font-bold uppercase text-[#F5B301]`}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, code: generateRandomCode() })}
                      className="px-3 py-2 bg-stone-100 dark:bg-white/10 rounded-xl text-xs font-semibold hover:bg-stone-200"
                      title="Generate Acak"
                    >
                      Acak
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Paket Layanan:
                  </label>
                  <input
                    type="text"
                    list="admin-package-options"
                    value={formData.packageName}
                    onChange={(e) => setFormData({ ...formData, packageName: e.target.value })}
                    placeholder="Pilih atau ketik paket..."
                    className={inputCls}
                  />
                  <datalist id="admin-package-options">
                    <option value="Company Profile Design" />
                    <option value="Brand Guidelines System" />
                    <option value="Merchandise & Apparel Mockup" />
                    <option value="Packaging & Label Produk" />
                    <option value="Stationary & Corporate Collateral" />
                    <option value="Thumbnail Content High-CTR" />
                    <option value="Feed Sosmed & Carousel" />
                    <option value="Katalog Marketplace & E-Commerce" />
                    <option value="UMKM Accelerator Launch Pack" />
                    <option value="E-Commerce & Digital Brand Booster" />
                    <option value="Ultimate Brand & Manipulation Ecosystem" />
                    <option value="Starter Brand Kit" />
                    <option value="Pro Business Identity" />
                    <option value="Full Ecosystem Design" />
                  </datalist>

                  {/* Quick Pick Chips */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {[
                      "Company Profile",
                      "Brand Guidelines",
                      "Packaging",
                      "Merchandise",
                      "Stationary",
                      "Thumbnail",
                      "Feed Sosmed",
                      "Marketplace",
                      "Bundle Booster"
                    ].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => {
                          const mapping = {
                            "Company Profile": "Company Profile Design",
                            "Brand Guidelines": "Brand Guidelines System",
                            "Packaging": "Packaging & Label Produk",
                            "Merchandise": "Merchandise & Apparel Mockup",
                            "Stationary": "Stationary & Corporate Collateral",
                            "Thumbnail": "Thumbnail Content High-CTR",
                            "Feed Sosmed": "Feed Sosmed & Carousel",
                            "Marketplace": "Katalog Marketplace & E-Commerce",
                            "Bundle Booster": "E-Commerce & Digital Brand Booster"
                          };
                          setFormData({ ...formData, packageName: mapping[chip] || chip });
                        }}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 transition-colors"
                      >
                        +{chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Judul Proyek:
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Contoh: Rebranding Visual & Packaging Kemasan Kopi"
                  className={inputCls}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Nama Klien / Perusahaan:
                  </label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="Contoh: PT Artisan Kopi Nusantara"
                    className={inputCls}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    WhatsApp Klien (Opsional):
                  </label>
                  <input
                    type="text"
                    value={formData.clientWhatsapp}
                    onChange={(e) => setFormData({ ...formData, clientWhatsapp: e.target.value })}
                    placeholder="Contoh: 6281234567890"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Total Nilai Proyek:
                  </label>
                  <input
                    type="text"
                    value={formData.totalPrice}
                    onChange={(e) => setFormData({ ...formData, totalPrice: e.target.value })}
                    placeholder="Rp 3.500.000"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    DP Terbayar:
                  </label>
                  <input
                    type="text"
                    value={formData.depositPaid}
                    onChange={(e) => setFormData({ ...formData, depositPaid: e.target.value })}
                    placeholder="Rp 1.750.000"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Sisa Pelunasan:
                  </label>
                  <input
                    type="text"
                    value={formData.remainingPayment}
                    onChange={(e) => setFormData({ ...formData, remainingPayment: e.target.value })}
                    placeholder="Rp 1.750.000"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Tahapan Awal:
                  </label>
                  <select
                    value={formData.currentStep}
                    onChange={(e) => setFormData({ ...formData, currentStep: Number(e.target.value) })}
                    className={inputCls}
                  >
                    <option value="1">1. Briefing &amp; Kuesioner</option>
                    <option value="2">2. Konsep &amp; Eksplorasi Awal</option>
                    <option value="3">3. Draft Desain &amp; Sesi Revisi</option>
                    <option value="4">4. Finalisasi &amp; Approval</option>
                    <option value="5">5. Pelunasan &amp; Selesai</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Estimasi Selesai:
                  </label>
                  <input
                    type="text"
                    value={formData.estimatedFinish}
                    onChange={(e) => setFormData({ ...formData, estimatedFinish: e.target.value })}
                    placeholder="Contoh: 15 Oktober 2026"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="chkPaid"
                  checked={formData.isPaidOff}
                  onChange={(e) => setFormData({ ...formData, isPaidOff: e.target.checked })}
                  className="rounded text-[#2BB36A] focus:ring-0 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="chkPaid" className="text-xs text-stone-700 dark:text-stone-300 font-semibold cursor-pointer">
                  Tandai proyek ini sudah lunas 100% (Membuka unduh file asli di portal klien)
                </label>
              </div>

              <div className="pt-4 border-t border-stone-200 dark:border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 dark:border-white/10 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-md"
                >
                  {editingProject ? "Simpan Perubahan" : "Terbitkan Proyek"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: DETAIL PROYEK, FILE DRAFT (WATERMARK) & CHAT REVISI              */}
      {/* ========================================================================= */}
      {activeProjectDetail && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#14221A] border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F5B301]/20 text-[#F5B301]">
                    {activeProjectDetail.code}
                  </span>
                  <span className="text-xs text-stone-500">
                    {activeProjectDetail.statusLabel}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-white mt-1">
                  {activeProjectDetail.title} — {activeProjectDetail.clientName}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProjectDetail(null)}
                className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-white/10 text-stone-500"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Sub-Tabs Navigation */}
            <div className="flex items-center gap-2 border-b border-stone-200 dark:border-white/10 pb-2 overflow-x-auto">
              <button
                type="button"
                data-testid="admin-detail-tab-briefing"
                onClick={() => { setDetailModalTab("briefing"); setIsEditingBriefing(false); }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  detailModalTab === "briefing"
                    ? "bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5"
                }`}
              >
                <FileText size={16} /> Detail Briefing Klien
              </button>

              <button
                type="button"
                data-testid="admin-detail-tab-drafts"
                onClick={() => setDetailModalTab("drafts")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  detailModalTab === "drafts"
                    ? "bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5"
                }`}
              >
                <ImageIcon size={16} /> File Draft &amp; Watermark ({(activeProjectDetail.drafts || []).length})
              </button>

              <button
                type="button"
                data-testid="admin-detail-tab-messages"
                onClick={() => setDetailModalTab("messages")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  detailModalTab === "messages"
                    ? "bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5"
                }`}
              >
                <MessageSquare size={16} /> Diskusi &amp; Revisi ({(activeProjectDetail.messages || []).length})
              </button>

              <button
                type="button"
                data-testid="admin-detail-tab-financial"
                onClick={() => setDetailModalTab("financial")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  detailModalTab === "financial"
                    ? "bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5"
                }`}
              >
                <CheckCircle2 size={16} /> Status &amp; Finansial
              </button>
            </div>

            {/* ========================================================================= */}
            {/* SUB-TAB 1: DETAIL BRIEFING KLIEN                                          */}
            {/* ========================================================================= */}
            {detailModalTab === "briefing" && (
              <div className="space-y-6" data-testid="admin-briefing-view">
                
                {/* Header Action Banner */}
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-[#F5B301] block">
                      Tahapan Saat Ini: {activeProjectDetail.statusLabel}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white mt-0.5">
                      Kriteria &amp; Panduan Desain Proyek
                    </h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                      Data briefing ini terhubung langsung dengan apa yang dilihat dan diisi oleh klien di Client Portal.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {activeProjectDetail.currentStep === 1 && (
                      <button
                        type="button"
                        onClick={handleApproveBriefingStage}
                        className="px-4 py-2 rounded-xl bg-[#2BB36A] hover:bg-[#249658] text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                        title="Setujui dan lanjutkan ke tahap pembuatan konsep"
                      >
                        <CheckCircle2 size={14} /> Setujui Briefing &amp; Lanjut Step 2
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setIsEditingBriefing(!isEditingBriefing)}
                      className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-white/10 hover:bg-stone-200 dark:hover:bg-white/15 text-stone-800 dark:text-stone-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Pencil size={13} /> {isEditingBriefing ? "Batal Edit" : "Edit / Lengkapi Briefing"}
                    </button>
                  </div>
                </div>

                {/* Form Edit Briefing (Saat isEditingBriefing === true) */}
                {isEditingBriefing ? (
                  <form onSubmit={handleSaveBriefingAdmin} className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10 space-y-4">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-[#F5B301]">
                      Form Edit Briefing (Admin Mode)
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">
                          Gaya &amp; Karakter Visual:
                        </label>
                        <input
                          type="text"
                          value={briefingFormData.visualStyle}
                          onChange={(e) => setBriefingFormData({ ...briefingFormData, visualStyle: e.target.value })}
                          placeholder="Contoh: Minimalist Modern & Premium"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">
                          Target Audiens Brand:
                        </label>
                        <input
                          type="text"
                          value={briefingFormData.targetAudience}
                          onChange={(e) => setBriefingFormData({ ...briefingFormData, targetAudience: e.target.value })}
                          placeholder="Contoh: Eksekutif Muda 25-40 Tahun"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-500 mb-1">
                        Palet Warna Proyek (Pisahkan dengan koma):
                      </label>
                      <input
                        type="text"
                        value={briefingFormData.colorPaletteText}
                        onChange={(e) => setBriefingFormData({ ...briefingFormData, colorPaletteText: e.target.value })}
                        placeholder="#1D4A2F (Deep Forest Green), #F5B301 (Warm Gold)"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-500 mb-1">
                        Daftar Deliverables Aset (Pisahkan dengan koma):
                      </label>
                      <input
                        type="text"
                        value={briefingFormData.deliverablesText}
                        onChange={(e) => setBriefingFormData({ ...briefingFormData, deliverablesText: e.target.value })}
                        placeholder="Vector Logo (AI, EPS), PNG 300DPI, Brand Guidelines PDF"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-500 mb-1">
                        Catatan Khusus / Cerita Brand:
                      </label>
                      <textarea
                        rows={3}
                        value={briefingFormData.notes}
                        onChange={(e) => setBriefingFormData({ ...briefingFormData, notes: e.target.value })}
                        placeholder="Tambahkan catatan khusus dari klien..."
                        className={inputCls}
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingBriefing(false)}
                        className="px-4 py-2 rounded-xl border border-stone-300 dark:border-white/10 text-xs font-bold"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] text-xs font-bold hover:scale-105 transition-all shadow-sm"
                      >
                        Simpan Pembaruan Briefing
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Display Mode Briefing Cards */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Gaya Visual */}
                    <div className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                      <div className="flex items-center gap-2 mb-2">
                        <Palette size={16} className="text-[#F5B301]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                          Gaya &amp; Karakter Visual
                        </span>
                      </div>
                      <div className="text-base font-bold text-stone-900 dark:text-white">
                        {activeProjectDetail.briefing?.visualStyle || "Minimalist Modern & Premium"}
                      </div>
                      <p className="text-xs text-stone-500 mt-1">
                        Karakter estetika visual utama yang diutamakan oleh klien.
                      </p>
                    </div>

                    {/* Target Audiens */}
                    <div className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles size={16} className="text-[#F5B301]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                          Target Audiens Brand
                        </span>
                      </div>
                      <div className="text-base font-bold text-stone-900 dark:text-white">
                        {activeProjectDetail.briefing?.targetAudience || "Umum"}
                      </div>
                      <p className="text-xs text-stone-500 mt-1">
                        Segmen pasar sasaran dan demografi pengguna produk klien.
                      </p>
                    </div>

                    {/* Palet Warna */}
                    <div className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                      <div className="flex items-center gap-2 mb-2">
                        <Layers size={16} className="text-[#F5B301]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                          Palet Warna Terpilih
                        </span>
                      </div>
                      <div className="space-y-2 mt-2">
                        {(activeProjectDetail.briefing?.colorPalette || ["#1D4A2F (Deep Forest Green)", "#F5B301 (Warm Gold)"]).map((colorStr, i) => {
                          const hexMatch = colorStr.match(/#[0-9a-fA-F]{3,6}/);
                          const hex = hexMatch ? hexMatch[0] : "#1D4A2F";
                          return (
                            <div key={i} className="flex items-center gap-2.5 text-xs text-stone-700 dark:text-stone-300 font-mono">
                              <span 
                                className="w-4 h-4 rounded-full border border-stone-300 dark:border-white/20 shadow-sm shrink-0" 
                                style={{ backgroundColor: hex }} 
                              />
                              <span className="font-semibold">{colorStr}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={16} className="text-[#2BB36A]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                          Daftar Deliverables Aset
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300 mt-2">
                        {(activeProjectDetail.briefing?.deliverables || ["Vector Logo (AI, EPS)", "PNG 300DPI", "Brand Guidelines"]).map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2BB36A] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                )}

                {/* Catatan Khusus Brand */}
                {activeProjectDetail.briefing?.notes && (
                  <div className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                      Catatan Kebutuhan Khusus / Cerita Brand:
                    </span>
                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-line">
                      {activeProjectDetail.briefing.notes}
                    </p>
                  </div>
                )}

                {/* Section: Riwayat Pembaruan Briefing */}
                <div className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-stone-900 dark:text-white flex items-center gap-2">
                      <Clock size={15} className="text-[#F5B301]" /> Riwayat Pembaruan &amp; Log Briefing
                    </h5>
                    <span className="text-[11px] text-stone-500">
                      {(activeProjectDetail.briefing?.history || []).length} Catatan Log
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                    {(activeProjectDetail.briefing?.history || []).map((h, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white dark:bg-[#14221A] border border-stone-200 dark:border-white/5 text-xs flex items-start gap-2.5">
                        <Clock size={13} className="text-[#F5B301] shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-[11px] text-stone-400">
                            <span className="font-semibold text-stone-700 dark:text-stone-300">{h.date}</span>
                            {h.time && <span>{h.time}</span>}
                          </div>
                          <p className="text-stone-600 dark:text-stone-300 mt-0.5 leading-relaxed">{h.note}</p>
                        </div>
                      </div>
                    ))}
                    {(activeProjectDetail.briefing?.history || []).length === 0 && (
                      <div className="text-xs text-stone-400 italic">Belum ada riwayat perubahan briefing.</div>
                    )}
                  </div>

                  {/* Form Tambah Log Riwayat Manual oleh Admin */}
                  <form onSubmit={handleAddBriefingHistoryNote} className="flex gap-2 pt-2 border-t border-stone-200 dark:border-white/10">
                    <input
                      type="text"
                      value={newHistoryNote}
                      onChange={(e) => setNewHistoryNote(e.target.value)}
                      placeholder="Tambah catatan riwayat baru (misal: 'Klien konfirmasi warna via telepon')..."
                      className="flex-1 bg-white dark:bg-[#14221A] border border-stone-200 dark:border-white/10 rounded-xl px-3.5 py-2 text-xs text-stone-800 dark:text-stone-100 outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] text-xs font-bold shrink-0 hover:scale-105 transition-all shadow-sm"
                    >
                      + Tambah Log
                    </button>
                  </form>
                </div>

              </div>
            )}

            {/* ========================================================================= */}
            {/* SUB-TAB 2: FILE DRAFT & AUTO-WATERMARK                                    */}
            {/* ========================================================================= */}
            {detailModalTab === "drafts" && (
              <div className="space-y-4" data-testid="admin-drafts-view">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-stone-900 dark:text-white flex items-center gap-2">
                      <ImageIcon size={16} className="text-[#F5B301]" /> File Draft Desain (Auto-Watermark)
                    </h4>
                    <p className="text-xs text-stone-500">
                      Semua gambar draft di bawah otomatis ber-watermark untuk keamanan hak cipta agensi sebelum pelunasan.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsDraftPickerOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] text-xs font-bold flex items-center gap-1.5 hover:scale-105 transition-all shadow-sm cursor-pointer"
                  >
                    <Plus size={14} /> Unggah File Draft
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {(activeProjectDetail.drafts || []).map((draft) => (
                    <div
                      key={draft.id}
                      className="rounded-2xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-[#0E1812] overflow-hidden group relative"
                    >
                      <div className="relative aspect-video bg-black/40 overflow-hidden">
                        <img
                          src={mediaUrl(draft.image)}
                          alt={draft.name}
                          className="w-full h-full object-cover"
                        />
                        {/* Watermark badge indicator */}
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-bold text-[#F5B301]">
                          {draft.version || "Draft"} • Watermark
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteDraft(draft.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white shadow-md transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                          title="Hapus Draft"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="p-3">
                        <h5 className="font-bold text-xs text-stone-800 dark:text-stone-200 line-clamp-1">
                          {draft.name}
                        </h5>
                        <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">
                          {draft.description || "Draft review"}
                        </p>
                      </div>
                    </div>
                  ))}

                  {(activeProjectDetail.drafts || []).length === 0 && (
                    <div className="col-span-full p-8 text-center border border-dashed border-stone-200 dark:border-white/10 rounded-2xl text-xs text-stone-400">
                      Belum ada gambar draft yang diunggah. Tekan tombol "Unggah File Draft" di atas.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* SUB-TAB 3: DISKUSI & SESI REVISI                                          */}
            {/* ========================================================================= */}
            {detailModalTab === "messages" && (
              <div className="space-y-4" data-testid="admin-messages-view">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-stone-900 dark:text-white flex items-center gap-2">
                    <MessageSquare size={16} className="text-[#F5B301]" /> Riwayat Komentar &amp; Pengajuan Revisi Klien
                  </h4>
                  <span className="text-xs text-stone-500">
                    {(activeProjectDetail.messages || []).length} Pesan
                  </span>
                </div>

                <div className="space-y-3 max-h-72 overflow-y-auto p-4 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10 text-xs">
                  {(activeProjectDetail.messages || []).map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-3.5 rounded-xl ${
                        msg.role === "admin"
                          ? "bg-[#1D4A2F]/15 dark:bg-[#2BB36A]/15 border border-[#2BB36A]/30 ml-8 text-stone-800 dark:text-stone-100"
                          : "bg-white dark:bg-[#142E1F] border border-stone-200 dark:border-[#F5B301]/30 mr-8 text-stone-800 dark:text-stone-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-bold ${msg.role === "admin" ? "text-[#2BB36A] dark:text-[#4ADE80]" : "text-[#F5B301]"}`}>
                          {msg.sender}
                        </span>
                        <span className="text-[10px] text-stone-400">{msg.time}</span>
                      </div>
                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                    </div>
                  ))}

                  {(activeProjectDetail.messages || []).length === 0 && (
                    <span className="text-stone-400 italic">Belum ada percakapan.</span>
                  )}
                </div>

                {/* Form Balas Komentar Admin */}
                <form onSubmit={handleSendAdminReply} className="flex gap-2">
                  <input
                    type="text"
                    value={adminReplyText}
                    onChange={(e) => setAdminReplyText(e.target.value)}
                    placeholder="Ketik balasan desainer/admin untuk klien..."
                    className="flex-1 bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-[#F5B301]/20 rounded-xl px-4 py-2.5 text-xs text-stone-800 dark:text-stone-100 outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] text-white dark:text-[#1D4A2F] font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Send size={14} /> Balas Klien
                  </button>
                </form>
              </div>
            )}

            {/* ========================================================================= */}
            {/* SUB-TAB 4: STATUS & FINANSIAL                                             */}
            {/* ========================================================================= */}
            {detailModalTab === "financial" && (
              <div className="space-y-6" data-testid="admin-financial-view">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">Total Nilai Proyek</span>
                    <div className="text-lg font-bold text-stone-900 dark:text-white mt-1">
                      {activeProjectDetail.totalPrice || "Rp 0"}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">DP Terbayar</span>
                    <div className="text-lg font-bold text-[#2BB36A] mt-1">
                      {activeProjectDetail.depositPaid || "Rp 0"}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">Sisa Pelunasan</span>
                    <div className="text-lg font-bold text-[#F5B301] mt-1">
                      {activeProjectDetail.remainingPayment || "Rp 0"}
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-stone-50 dark:bg-[#0E1812] border border-stone-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h5 className="font-bold text-sm text-stone-900 dark:text-white">
                      Status Pelunasan (Master File Unlock)
                    </h5>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {activeProjectDetail.isPaidOff 
                        ? "Proyek berstatus LUNAS. Klien dapat mengunduh master file asli tanpa watermark di portal." 
                        : "Proyek BELUM LUNAS. Master file terkunci dan hanya draft ber-watermark yang bisa dilihat."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTogglePaid(activeProjectDetail)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer ${
                      activeProjectDetail.isPaidOff
                        ? "bg-rose-500 hover:bg-rose-600 text-white"
                        : "bg-[#2BB36A] hover:bg-[#249658] text-white"
                    }`}
                  >
                    {activeProjectDetail.isPaidOff ? "Ubah Jadi Belum Lunas" : "✓ Konfirmasi Sudah Lunas (Buka Master File)"}
                  </button>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-stone-200 dark:border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveProjectDetail(null)}
                className="px-5 py-2 rounded-xl bg-stone-100 dark:bg-white/10 text-xs font-bold"
              >
                Tutup Panel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media Picker for Draft Upload */}
      {isDraftPickerOpen && (
        <MediaPickerModal
          isOpen={isDraftPickerOpen}
          onClose={() => setIsDraftPickerOpen(false)}
          onSelect={handleAddDraftMedia}
          title="Pilih Gambar untuk Draft Proyek"
        />
      )}

    </div>
  );
}
