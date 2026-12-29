import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  KeyRound, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft,
  MessageSquare, 
  FileEdit, 
  Download, 
  Lock, 
  QrCode, 
  Send, 
  Eye, 
  Info,
  Layers,
  Palette,
  ExternalLink,
  ChevronRight,
  AlertCircle,
  LogOut
} from "lucide-react";
import { API, useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";
import Seo from "@/components/Seo";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";

// Mock preset project for interactive demo
const DEMO_PROJECT = {
  code: "PRJ-UF-2026",
  title: "Brand Identity & Social Media Visual System",
  clientName: "PT Artisan Kopi Nusantara",
  packageName: "Brand Identity Full Suite",
  startDate: "24 September 2026",
  estimatedFinish: "15 Oktober 2026",
  currentStep: 3, // 1 to 5
  statusLabel: "Dalam Tahap Revisi Draft 1",
  totalPrice: "Rp 3.500.000",
  depositPaid: "Rp 1.750.000 (DP 50% Lunas)",
  remainingPayment: "Rp 1.750.000",
  isPaidOff: false,
  briefing: {
    visualStyle: "Minimalist Modern & Premium Organic",
    colorPalette: ["#1D4A2F (Deep Forest Green)", "#F5B301 (Warm Gold)", "#F9F8F3 (Cream Ivory)"],
    targetAudience: "Eksekutif Muda & Pecinta Specialty Coffee Usia 22-40 Tahun",
    deliverables: ["Vector Logo (AI, EPS, SVG)", "Brand Guidelines PDF", "Instagram Post & Story Templates", "Kemasan Kopi Standup Pouch"],
    history: [
      { date: "24 Sep 2026, 14:20", note: "Briefing awal diserahkan oleh Klien via Portal." },
      { date: "25 Sep 2026, 09:15", note: "Penambahan preferensi warna gold diganti ke aksen warm gold." }
    ]
  },
  drafts: [
    {
      id: "draft-1",
      name: "Konsep 01 - Monogram Simetris & Typo Serif Modern",
      version: "Draft v1.2",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      description: "Eksplorasi logo monogram daun kopi dan biji geometri dengan sentuhan modern mewah."
    },
    {
      id: "draft-2",
      name: "Konsep 02 - Organic Minimalist Emblem",
      version: "Draft v1.1",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      description: "Emblem lingkaran ramah alam yang cocok untuk stempel cup, kemasan pouch, dan feed media sosial."
    }
  ],
  messages: [
    {
      id: "msg-1",
      sender: "Studio Art Director (UnForeSeen)",
      role: "admin",
      time: "26 Sep 2026, 11:30",
      text: "Halo Kak! Kami telah mengunggah 2 eksplorasi draft awal di bawah. File yang ditampilkan memiliki watermark keamanan sistem. Silakan diperiksa dan beri kami tanggapan ya!"
    },
    {
      id: "msg-2",
      sender: "PT Artisan Kopi (Klien)",
      role: "client",
      time: "26 Sep 2026, 14:15",
      text: "Terima kasih tim! Kami sangat menyukai Konsep 01, namun pada bagian lengkungan monogram apakah bisa dibuat sedikit lebih tebal agar lebih kontras di media cetak kecil?"
    },
    {
      id: "msg-3",
      sender: "Studio Designer",
      role: "admin",
      time: "27 Sep 2026, 10:05",
      text: "Sudah kami revisi pada versi Draft v1.2! Ketebalan stroke dinaikkan 20% dan proporsi typografi sudah disesuaikan. Mohon dicek kembali."
    }
  ]
};

const STEPS = [
  { id: 1, title: "Briefing & Kebutuhan", desc: "Penentuan gaya, warna, & brand story" },
  { id: 2, title: "Konsep Awal", desc: "Eksplorasi sketsa & moodboard desainer" },
  { id: 3, title: "Draft & Sesi Revisi", desc: "Uji draft berwatermark & feedback" },
  { id: 4, title: "Finalisasi & Approval", desc: "Persetujuan final desain oleh klien" },
  { id: 5, title: "Pelunasan & Master File", desc: "Download aset asli resolusi tinggi" }
];

export default function ClientPortalPage() {
  const { data, theme, setTheme } = useSite();
  const { t } = useLanguage();
  const agencyName = data?.agency?.name || "UnForeSeen Studio";

  // Login-less code state
  const [accessCodeInput, setAccessCodeInput] = useState("");
  const [activeProject, setActiveProject] = useState<typeof DEMO_PROJECT | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "briefing" | "chat" | "revisi">("overview");

  // Chat message input state
  const [newMsgText, setNewMsgText] = useState("");
  const [chatList, setChatList] = useState(DEMO_PROJECT.messages);

  // Revision modal or form state
  const [revisionNotes, setRevisionNotes] = useState("");
  const [revisionSubmitted, setRevisionSubmitted] = useState(false);
  const [approvalConfirmed, setApprovalConfirmed] = useState(false);

  // Interactive Briefing Form state
  const [isBriefingFormOpen, setIsBriefingFormOpen] = useState(false);
  const [briefingForm, setBriefingForm] = useState({
    visualStyle: "Minimalist Modern & Premium",
    moodTags: ["Elegan", "Eksklusif"],
    colorPalettePreset: "Emerald & Warm Gold",
    customColors: "#1D4A2F, #F5B301",
    targetAudience: "Eksekutif Muda & Komunitas Kreatif (25-40 Tahun)",
    deliverables: ["Vector Logo (AI, EPS, SVG)", "Brand Guidelines System PDF", "Thumbnail Content High-CTR"],
    brandStory: ""
  });
  const [briefingSaveSuccess, setBriefingSaveSuccess] = useState(false);

  // Zoomed draft preview modal
  const [previewDraft, setPreviewDraft] = useState<any | null>(null);

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = accessCodeInput.trim().toUpperCase();
    if (!cleanCode) {
      setErrorMessage("Silakan masukkan Kode Akses Proyek Anda.");
      return;
    }

    try {
      const res = await axios.get(`${API}/portal/project/${encodeURIComponent(cleanCode)}`);
      if (res.data && res.data.code) {
        setActiveProject(res.data);
        setChatList(res.data.messages || []);
        setErrorMessage("");
        return;
      }
    } catch {
      // Fallback check against preset project demo
      if (cleanCode === "PRJ-UF-2026") {
        setActiveProject(DEMO_PROJECT);
        setChatList(DEMO_PROJECT.messages);
        setErrorMessage("");
        return;
      }
      setErrorMessage(`Kode Akses "${cleanCode}" tidak ditemukan atau belum aktif. Silakan hubungi Admin Studio.`);
    }
  };

  const handleUseDemo = () => {
    setActiveProject(DEMO_PROJECT);
    setChatList(DEMO_PROJECT.messages);
    setErrorMessage("");
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsgText.trim() || !activeProject) return;

    const newComment = {
      id: `msg-${Date.now()}`,
      sender: "Klien (Anda)",
      role: "client" as const,
      time: "Baru saja",
      text: newMsgText.trim()
    };

    setChatList((prev) => [...prev, newComment]);
    axios.post(`${API}/portal/project/${encodeURIComponent(activeProject.code)}/comment`, {
      sender: "Klien (Anda)",
      role: "client",
      text: newMsgText.trim()
    }).catch((err) => console.log("Comment sync err:", err));

    setNewMsgText("");
  };

  const handleSubmitRevision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revisionNotes.trim() || !activeProject) return;

    const newRevisionMsg = {
      id: `rev-${Date.now()}`,
      sender: "Pengajuan Revisi Klien",
      role: "client" as const,
      time: "Baru saja",
      text: `[CATATAN REVISI DIAJUKAN]: ${revisionNotes.trim()}`
    };

    setChatList((prev) => [...prev, newRevisionMsg]);
    setRevisionSubmitted(true);
    axios.post(`${API}/portal/project/${encodeURIComponent(activeProject.code)}/revision`, {
      notes: revisionNotes.trim()
    }).catch((err) => console.log("Revision sync err:", err));

    setRevisionNotes("");
  };

  const handleSubmitClientBriefing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject) return;

    let paletteArray = briefingForm.customColors
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    if (paletteArray.length === 0) {
      if (briefingForm.colorPalettePreset === "Emerald & Warm Gold") {
        paletteArray = ["#1D4A2F (Deep Forest Green)", "#F5B301 (Warm Gold)"];
      } else if (briefingForm.colorPalettePreset === "Midnight Navy & Champagne") {
        paletteArray = ["#0E1B2E (Midnight Navy)", "#E8C37B (Champagne Gold)"];
      } else if (briefingForm.colorPalettePreset === "Monochrome Minimalist") {
        paletteArray = ["#111111 (Carbon Black)", "#E5E5E5 (Soft Silver)"];
      } else if (briefingForm.colorPalettePreset === "Warm Terracotta & Cream") {
        paletteArray = ["#9C4124 (Terracotta)", "#F5ECE1 (Warm Cream)"];
      } else {
        paletteArray = ["#1D4A2F", "#F5B301"];
      }
    }

    const moodStr = briefingForm.moodTags.length ? ` • Karakter: ${briefingForm.moodTags.join(", ")}` : "";
    const styleWithMood = `${briefingForm.visualStyle}${moodStr}`;

    const payload = {
      visualStyle: styleWithMood,
      colorPalette: paletteArray,
      targetAudience: briefingForm.targetAudience,
      deliverables: briefingForm.deliverables,
      notes: briefingForm.brandStory,
      updatedBy: activeProject.clientName || "Klien"
    };

    try {
      const res = await axios.post(`${API}/portal/project/${encodeURIComponent(activeProject.code)}/briefing`, payload);
      if (res.data?.success && res.data.project) {
        setActiveProject(res.data.project);
        setChatList(res.data.project.messages || []);
      } else {
        setActiveProject((prev: any) => ({
          ...prev,
          briefing: {
            ...prev.briefing,
            visualStyle: payload.visualStyle,
            colorPalette: payload.colorPalette,
            targetAudience: payload.targetAudience,
            deliverables: payload.deliverables,
            notes: payload.notes,
            history: [
              ...(prev.briefing?.history || []),
              {
                date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
                time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
                note: `Briefing diperbarui oleh Klien: Gaya "${payload.visualStyle}"`
              }
            ]
          }
        }));
      }
      setBriefingSaveSuccess(true);
      setIsBriefingFormOpen(false);
      setTimeout(() => setBriefingSaveSuccess(false), 5000);
    } catch (err) {
      console.error("Briefing submit error:", err);
      setActiveProject((prev: any) => ({
        ...prev,
        briefing: {
          ...prev.briefing,
          visualStyle: payload.visualStyle,
          colorPalette: payload.colorPalette,
          targetAudience: payload.targetAudience,
          deliverables: payload.deliverables,
          notes: payload.notes,
          history: [
            ...(prev.briefing?.history || []),
            {
              date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
              time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
              note: `Briefing diperbarui oleh Klien: Gaya "${payload.visualStyle}"`
            }
          ]
        }
      }));
      setBriefingSaveSuccess(true);
      setIsBriefingFormOpen(false);
      setTimeout(() => setBriefingSaveSuccess(false), 5000);
    }
  };

  const handleApproveDesign = async () => {
    if (!activeProject) return;
    setApprovalConfirmed(true);
    try {
      const res = await axios.post(`${API}/portal/project/${encodeURIComponent(activeProject.code)}/approve`);
      if (res.data?.success && res.data.project) {
        setActiveProject(res.data.project);
        setChatList(res.data.project.messages || []);
      }
    } catch {
      setActiveProject((prev: any) => ({
        ...prev,
        currentStep: Math.max(prev.currentStep, 4),
        statusLabel: "Desain Disetujui (Menunggu Pelunasan)"
      }));
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] flex flex-col justify-between design-canvas-bg">
      <Seo 
        title={`Client Portal & Lacak Progres Proyek — ${agencyName}`}
        siteName={agencyName}
        image=""
        jsonLd={null}
        description="Pantau progres pengerjaan desain grafis Anda secara transparan dan realtime dengan Unique Access Code tanpa perlu login rumit."
      />

      <ScrollProgressBar />

      {/* Client Portal Header Bar - Transparent Glassmorphism */}
      <header className="w-full border-b border-white/10 bg-[#06120B]/70 backdrop-blur-2xl sticky top-0 z-40 py-3.5 px-4 sm:px-8 shadow-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link 
            to="/" 
            data-testid="portal-back-to-home"
            className="inline-flex items-center gap-2 group text-[#A8BCB0] hover:text-white transition-colors text-xs font-semibold"
          >
            <span className="p-1 rounded-lg bg-white/5 border border-white/10 group-hover:border-[#F5B301]/50 text-[#F5B301] transition-colors">
              <ArrowLeft size={14} />
            </span>
            <span>{t("common.back_home", "Back to Home")}</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A8BCB0] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2BB36A] animate-pulse" />
              Secure Client Portal
            </span>

            {activeProject && (
              <button
                type="button"
                onClick={() => {
                  setActiveProject(null);
                  setAccessCodeInput("");
                  setErrorMessage("");
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/5 hover:bg-rose-100 dark:bg-white/5 dark:hover:bg-rose-950/40 border border-black/10 dark:border-white/10 hover:border-rose-400 text-stone-600 dark:text-stone-300 hover:text-rose-600 dark:hover:text-rose-400 text-xs font-medium transition-all cursor-pointer"
                title="Keluar dari proyek ini dan masukkan kode lain"
              >
                <LogOut size={12} />
                <span>Ganti Proyek</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 pb-24 pt-8 sm:pt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* ========================================================================= */}
        {/* 1. PORTAL ACCESS CODE SCREEN (If Not Logged In)                           */}
        {/* ========================================================================= */}
        {!activeProject ? (
          <div className="max-w-xl mx-auto text-center mt-4 sm:mt-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/15 border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 text-[#1D4A2F] dark:text-[#F5B301] text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
              <KeyRound size={14} /> Client Portal &amp; Progress Tracker
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A221E] dark:text-white tracking-tight leading-tight">
              Lacak Progres Desain <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1D4A2F] via-[#2BB36A] to-[#F5B301] dark:from-[#F5B301] dark:via-amber-300 dark:to-[#2BB36A]">
                Tanpa Ribet Buat Akun
              </span>
            </h1>

            <p className="mt-4 text-[#5F7067] dark:text-stone-300 text-sm sm:text-base leading-relaxed">
              Cukup masukkan <strong>Unique Access Code</strong> yang diberikan oleh Admin saat pemesanan proyek untuk melihat tahapan pengerjaan, memberi catatan revisi, hingga menyetujui draft desain.
            </p>

            {/* Input Access Form */}
            <form onSubmit={handleVerifyCode} className="mt-8 bg-white/50 backdrop-blur-2xl border border-white/80 p-5 sm:p-7 rounded-3xl shadow-xl transition-colors">
              <label className="block text-left text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                Masukkan Kode Akses Proyek Anda:
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={accessCodeInput}
                    onChange={(e) => setAccessCodeInput(e.target.value.toUpperCase())}
                    placeholder="Contoh: PRJ-UF-2026"
                    className="w-full bg-white/60 backdrop-blur-md border border-stone-200/80 rounded-2xl px-4 py-3.5 text-center sm:text-left text-[#1A221E] font-mono tracking-widest text-lg focus:outline-none focus:border-[#1D4A2F] transition-colors placeholder:text-stone-400"
                  />
                  <KeyRound size={18} className="hidden sm:block absolute right-4 top-1/2 -translate-y-1/2 text-stone-400" />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-[#1D4A2F] hover:bg-[#143B25] text-white font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  Buka Progres <ArrowRight size={16} />
                </button>
              </div>

              {errorMessage && (
                <div className="mt-3.5 flex items-center gap-2 text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl text-left">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Demo Shortcut */}
              <div className="mt-6 pt-5 border-t border-[#1D4A2F]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5F7067]">
                <span>Ingin mencoba preview simulasi portal?</span>
                <button
                  type="button"
                  onClick={handleUseDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1D4A2F]/10 hover:bg-[#1D4A2F]/15 text-[#1D4A2F] font-semibold border border-[#1D4A2F]/20 transition-colors cursor-pointer"
                >
                  <Sparkles size={13} /> Coba Demo: PRJ-UF-2026
                </button>
              </div>
            </form>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 sm:mt-10 text-left">
              <div className="p-4 rounded-2xl bg-white/50 backdrop-blur-xl border border-white/70 shadow-xs">
                <ShieldCheck size={20} className="text-[#1D4A2F] mb-2" />
                <h4 className="text-xs font-bold text-[#1A221E] uppercase tracking-wider">Akses Terproteksi</h4>
                <p className="text-xs text-[#5F7067] mt-1 leading-relaxed">Hanya pihak dengan kode unik yang dapat melihat file dan catatan proyek.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/50 backdrop-blur-xl border border-white/70 shadow-xs">
                <Clock size={20} className="text-[#1D4A2F] mb-2" />
                <h4 className="text-xs font-bold text-[#1A221E] uppercase tracking-wider">Live Tracking</h4>
                <p className="text-xs text-[#5F7067] mt-1 leading-relaxed">Pantau milestone dari tahap briefing hingga draft final siap unduh.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/50 backdrop-blur-xl border border-white/70 shadow-xs">
                <QrCode size={20} className="text-[#1D4A2F] mb-2" />
                <h4 className="text-xs font-bold text-[#1A221E] uppercase tracking-wider">Pelunasan Instan</h4>
                <p className="text-xs text-[#5F7067] mt-1 leading-relaxed">Terhubung langsung ke gateway QRIS resmi studio untuk serah terima aset bersih.</p>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* 2. ACTIVE PROJECT DASHBOARD (When Access Code Entered)                     */
          /* ========================================================================= */
          <div className="space-y-8 animate-fadeIn">
            
            {/* Top Bar: Project Meta & Exit Button */}
            <div className="bg-white/50 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md relative overflow-hidden transition-colors">
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="px-3 py-1 rounded-full bg-[#1D4A2F]/10 border border-[#1D4A2F]/20 text-[#1D4A2F] text-xs font-mono font-bold">
                    {activeProject.code}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    {activeProject.statusLabel}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A221E] tracking-tight">
                  {activeProject.title}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#5F7067]">
                  <span>Klien: <strong className="text-[#1A221E]">{activeProject.clientName}</strong></span>
                  <span>•</span>
                  <span>Paket: <strong className="text-[#1D4A2F]">{activeProject.packageName}</strong></span>
                  <span>•</span>
                  <span>Estimasi Selesai: <strong className="text-[#1A221E]">{activeProject.estimatedFinish}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-[#1A221E] transition-colors border border-stone-200 cursor-pointer"
                >
                  Ganti Kode Akses
                </button>
                <Link
                  to="/pembayaran"
                  className="px-4 py-2.5 rounded-xl bg-[#1D4A2F] hover:bg-[#143B25] text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                >
                  <QrCode size={14} /> Bayar &amp; Pelunasan
                </Link>
              </div>
            </div>

            {/* Live Progress Visual Stepper */}
            <div className="bg-white/50 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-8 shadow-md transition-colors">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A221E] flex items-center gap-2">
                  <Clock size={16} className="text-[#1D4A2F]" /> Tahapan Pengerjaan Proyek (Milestone)
                </h3>
                <span className="text-xs text-[#1D4A2F] dark:text-[#F5B301] font-semibold">
                  Langkah {activeProject.currentStep} dari 5 Selesai
                </span>
              </div>

              {/* Stepper Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {STEPS.map((step) => {
                  const isCompleted = step.id < activeProject.currentStep;
                  const isCurrent = step.id === activeProject.currentStep;

                  return (
                    <div 
                      key={step.id}
                      className={`relative p-4 rounded-2xl border transition-all ${
                        isCurrent
                          ? "bg-[#1D4A2F]/8 dark:bg-[#142E1F] border-[#1D4A2F] dark:border-[#F5B301] shadow-md shadow-[#F5B301]/10"
                          : isCompleted
                          ? "bg-emerald-50 dark:bg-[#0D2317] border-emerald-300 dark:border-[#2BB36A]/40"
                          : "bg-[#F9F8F3]/60 dark:bg-[#07150E]/60 border-[#1D4A2F]/10 dark:border-white/5 opacity-70"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isCompleted
                            ? "bg-emerald-600 dark:bg-[#2BB36A] text-white"
                            : isCurrent
                            ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E]"
                            : "bg-stone-200 text-stone-600 dark:bg-white/10 dark:text-stone-400"
                        }`}>
                          {isCompleted ? "✓" : step.id}
                        </span>

                        {isCurrent && (
                          <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-[#1D4A2F]/15 dark:bg-[#F5B301]/20 text-[#1D4A2F] dark:text-[#F5B301]">
                            Aktif
                          </span>
                        )}
                      </div>

                      <div className="font-bold text-xs text-[#1A221E] dark:text-white leading-snug">
                        {step.title}
                      </div>
                      <div className="text-[11px] text-[#5F7067] dark:text-stone-400 mt-1 leading-relaxed">
                        {step.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-[#1D4A2F]/15 dark:border-[#173824] gap-2 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "overview"
                    ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                Ringkasan &amp; Draft Desain
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("briefing")}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "briefing"
                    ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                Formulir &amp; Riwayat Briefing
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("chat")}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "chat"
                    ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                Diskusi &amp; Catatan ({chatList.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("revisi")}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "revisi"
                    ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E] shadow-sm"
                    : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                Ajukan Revisi / Setujui Desain
              </button>
            </div>

            {/* ===================================================================== */}
            {/* TAB CONTENT 1: OVERVIEW & WATERMARKED DRAFTS                         */}
            {/* ===================================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                
                {/* Auto-Watermark Info Banner */}
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                  <ShieldCheck size={20} className="text-[#1D4A2F] dark:text-[#F5B301] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#1D4A2F] dark:text-[#F5B301] block mb-0.5">Sistem Auto-Watermark Aktif</strong>
                    File draft di bawah otomatis diberi watermark proteksi hak cipta oleh sistem kami. Klien dapat mengunduh dan meninjau konsep ini untuk kebutuhan diskusi. File master asli beresolusi tinggi (Vector AI, PDF, PNG transparan) akan terbuka secara otomatis setelah pembayaran terverifikasi.
                  </div>
                </div>

                {/* Drafts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeProject.drafts.map((draft) => (
                    <div 
                      key={draft.id} 
                      className="bg-white dark:bg-[#091B11] border border-[#1D4A2F]/15 dark:border-[#173824] rounded-3xl overflow-hidden shadow-sm dark:shadow-xl flex flex-col group hover:border-[#1D4A2F]/40 dark:hover:border-[#F5B301]/40 transition-all"
                    >
                      {/* Image Preview with Watermark Overlay */}
                      <div className="relative aspect-video bg-black/80 overflow-hidden">
                        <img 
                          src={draft.image} 
                          alt={draft.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Diagonal Watermark Overlay Text */}
                        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
                          <div className="rotate-[-25deg] select-none text-white/20 font-black tracking-widest text-lg sm:text-2xl uppercase border-y-2 border-dashed border-white/20 px-8 py-2 text-center whitespace-nowrap">
                            UNFORESEEN STUDIO DRAFT • WATERMARKED
                          </div>
                        </div>

                        {/* Tag Version */}
                        <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#F5B301] border border-white/10">
                          {draft.version}
                        </div>

                        {/* Click to Preview button */}
                        <button
                          type="button"
                          onClick={() => setPreviewDraft(draft)}
                          className="absolute bottom-3 right-3 p-2 rounded-xl bg-black/70 hover:bg-black/90 text-white backdrop-blur-md transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye size={14} /> Perbesar
                        </button>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-[#1A221E] dark:text-white text-base">{draft.name}</h4>
                          <p className="text-xs text-[#5F7067] dark:text-stone-400 mt-1 leading-relaxed">{draft.description}</p>
                        </div>

                        <div className="mt-4 pt-4 border-t border-[#1D4A2F]/10 dark:border-white/5 flex items-center justify-between text-xs">
                          <span className="text-[#5F7067] dark:text-stone-400 flex items-center gap-1">
                            <Lock size={12} className="text-[#1D4A2F] dark:text-[#F5B301]" /> File Master Terkunci
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveTab("revisi")}
                            className="text-[#1D4A2F] dark:text-[#F5B301] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            Beri Feedback <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Final Payment Card */}
                <div className="bg-gradient-to-br from-[#EAF4EE] to-[#D8EADB] dark:from-[#0D2317] dark:to-[#123320] border border-[#1D4A2F]/20 dark:border-[#2BB36A]/40 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md dark:shadow-2xl transition-colors">
                  <div>
                    <span className="text-[10px] uppercase font-extrabold tracking-wider px-2.5 py-1 rounded-full bg-[#1D4A2F]/15 dark:bg-[#2BB36A]/20 text-[#1D4A2F] dark:text-[#4ADE80]">
                      Tahap Akhir Serah Terima
                    </span>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-[#1A221E] dark:text-white mt-2">
                      Siap Unduh File Master Tanpa Watermark?
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5F7067] dark:text-stone-300 mt-1 max-w-xl leading-relaxed">
                      Setelah seluruh revisi disetujui, lakukan pelunasan sisa tagihan ({activeProject.remainingPayment}) melalui laman pembayaran QRIS resmi kami untuk membuka unduhan master file resolusi tinggi.
                    </p>
                  </div>

                  <Link
                    to="/pembayaran"
                    className="px-6 py-3.5 rounded-2xl bg-[#1D4A2F] hover:bg-[#143B25] text-white dark:bg-gradient-to-r dark:from-[#F5B301] dark:to-[#E5A100] dark:text-[#07150E] font-bold text-sm shrink-0 shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    <QrCode size={18} /> Menuju Laman Pembayaran
                  </Link>
                </div>
              </div>
            )}

            {/* ===================================================================== */}
            {/* TAB CONTENT 2: INTERACTIVE BRIEFING FORM & HISTORY                    */}
            {/* ===================================================================== */}
            {activeTab === "briefing" && (
              <div className="bg-white/50 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-8 space-y-8 shadow-md transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1D4A2F]/10 dark:border-[#173824] pb-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#1A221E] dark:text-white flex items-center gap-2">
                      <Palette size={20} className="text-[#1D4A2F] dark:text-[#F5B301]" /> Data Kebutuhan Desain &amp; Briefing
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5F7067] dark:text-stone-400 mt-1">
                      Klien dapat menentukan kriteria brand, warna, audiens, serta deliverables melalui form interaktif di bawah.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsBriefingFormOpen(!isBriefingFormOpen)}
                    className="px-4 py-2.5 rounded-2xl bg-[#1D4A2F] hover:bg-[#143B25] text-white dark:bg-gradient-to-r dark:from-[#F5B301] dark:to-[#E5A100] dark:text-[#07150E] font-bold text-xs sm:text-sm hover:scale-105 transition-all shadow-md flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <FileEdit size={16} /> {isBriefingFormOpen ? "Tutup Form Kuesioner" : "Isi / Perbarui Kuesioner Briefing"}
                  </button>
                </div>

                {/* Briefing Save Success Banner */}
                {briefingSaveSuccess && (
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-[#2BB36A]/20 border border-emerald-300 dark:border-[#2BB36A]/40 text-xs sm:text-sm text-emerald-800 dark:text-[#4ADE80] flex items-center gap-3">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>Briefing berhasil disimpan dan disinkronkan ke panel admin desainer!</span>
                  </div>
                )}

                {/* Interactive Briefing Form (Accordion / Collapsible) */}
                {isBriefingFormOpen && (
                  <form onSubmit={handleSubmitClientBriefing} className="p-6 rounded-3xl bg-[#F9F8F3] dark:bg-[#0D2317] border border-[#1D4A2F]/20 dark:border-[#2BB36A]/30 space-y-6 transition-colors">
                    <div className="border-b border-[#1D4A2F]/10 dark:border-white/10 pb-3">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301] flex items-center gap-2">
                        <Sparkles size={16} /> Formulir Kuesioner Briefing Interaktif
                      </h4>
                      <p className="text-xs text-[#5F7067] dark:text-stone-400 mt-0.5">
                        Pilih opsi deskriptif berikut agar tim desainer dapat memahami karakter brand Anda secara akurat tanpa perlu mengetik panjang lebar.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Pilihan Gaya Desain */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                          1. Gaya Desain Visual Utama (Dropdown)
                        </label>
                        <select
                          value={briefingForm.visualStyle}
                          onChange={(e) => setBriefingForm({ ...briefingForm, visualStyle: e.target.value })}
                          className="w-full bg-white dark:bg-[#07150E] border border-[#1D4A2F]/20 dark:border-[#173824] rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#1A221E] dark:text-white focus:outline-none focus:border-[#1D4A2F] dark:focus:border-[#F5B301] transition-colors"
                        >
                          <option value="Minimalist Modern & Premium">Minimalist Modern &amp; Premium (Bersih, Tajam, Monokromatik)</option>
                          <option value="Luxury & Monogram Elegan">Luxury &amp; Monogram Elegan (Emas, Serif, Eksklusif)</option>
                          <option value="Bold & Colorful Pop">Bold &amp; Colorful Pop (Berani, Dinamis, Kontras Tinggi)</option>
                          <option value="Vintage & Retro Classic">Vintage &amp; Retro Classic (Karakter Klasik, Heritage)</option>
                          <option value="Corporate & Clean Professional">Corporate Clean &amp; Formal (Struktur Rapi, Terpercaya)</option>
                          <option value="Playful & Friendly Creative">Playful &amp; Creative (Hangat, Bersahabat, Fun)</option>
                        </select>
                      </div>

                      {/* Target Audiens */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                          2. Target Audiens Sasaran Brand
                        </label>
                        <select
                          value={briefingForm.targetAudience}
                          onChange={(e) => setBriefingForm({ ...briefingForm, targetAudience: e.target.value })}
                          className="w-full bg-white dark:bg-[#07150E] border border-[#1D4A2F]/20 dark:border-[#173824] rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#1A221E] dark:text-white focus:outline-none focus:border-[#1D4A2F] dark:focus:border-[#F5B301] transition-colors"
                        >
                          <option value="Eksekutif Muda & Komunitas Kreatif (25-40 Tahun)">Eksekutif Muda &amp; Komunitas Kreatif (25-40 Tahun)</option>
                          <option value="Gen-Z & Kalangan Urban Muda (17-25 Tahun)">Gen-Z &amp; Kalangan Urban Muda (17-25 Tahun)</option>
                          <option value="Keluarga, Ibu Rumah Tangga & Anak">Keluarga, Ibu Rumah Tangga &amp; Anak</option>
                          <option value="B2B, Korporasi & Pengusaha Profesional">B2B, Korporasi &amp; Pengusaha Profesional</option>
                          <option value="Segmen Pasar Menengah ke Atas (High-End & Luxury)">Segmen Pasar Menengah ke Atas (High-End &amp; Luxury)</option>
                          <option value="Masyarakat Umum & UMKM">Masyarakat Umum &amp; UMKM</option>
                        </select>
                      </div>

                    </div>

                    {/* Mood & Karakter Tags */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                        3. Karakter / Mood Brand yang Diinginkan
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {["Elegan", "Eksklusif", "Modern", "Ramah", "Dinamis", "Terpercaya", "Futuristik", "Hangat"].map((tag) => {
                          const active = briefingForm.moodTags.includes(tag);
                          return (
                            <button
                              type="button"
                              key={tag}
                              onClick={() => {
                                const newTags = active
                                  ? briefingForm.moodTags.filter((t) => t !== tag)
                                  : [...briefingForm.moodTags, tag];
                                setBriefingForm({ ...briefingForm, moodTags: newTags });
                              }}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                active
                                  ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E] shadow-sm"
                                  : "bg-white dark:bg-[#07150E] border border-[#1D4A2F]/20 dark:border-[#173824] text-stone-600 dark:text-stone-300 hover:border-[#1D4A2F]/50"
                              }`}
                            >
                              {active ? "✓ " : "+ "} {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Palet Warna Preset & Custom */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                          4. Pilihan Palet Warna Populer
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { name: "Emerald & Warm Gold", colors: ["#1D4A2F", "#F5B301"] },
                            { name: "Midnight Navy & Champagne", colors: ["#0E1B2E", "#E8C37B"] },
                            { name: "Monochrome Minimalist", colors: ["#111111", "#E5E5E5"] },
                            { name: "Warm Terracotta & Cream", colors: ["#9C4124", "#F5ECE1"] }
                          ].map((preset) => {
                            const isSelected = briefingForm.colorPalettePreset === preset.name;
                            return (
                              <button
                                type="button"
                                key={preset.name}
                                onClick={() =>
                                  setBriefingForm({
                                    ...briefingForm,
                                    colorPalettePreset: preset.name,
                                    customColors: preset.colors.join(", ")
                                  })
                                }
                                className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                                  isSelected
                                    ? "bg-[#1D4A2F]/10 border-[#1D4A2F] text-[#1D4A2F] dark:bg-[#142E1F] dark:border-[#F5B301] dark:text-white"
                                    : "bg-white dark:bg-[#07150E] border-[#1D4A2F]/15 dark:border-[#173824] text-stone-600 dark:text-stone-300 hover:border-black/20"
                                }`}
                              >
                                <span className="font-semibold text-[11px] line-clamp-1">{preset.name}</span>
                                <div className="flex gap-1 shrink-0 ml-1">
                                  {preset.colors.map((c, i) => (
                                    <span key={i} className="w-3.5 h-3.5 rounded-full border border-black/10 dark:border-white/20" style={{ backgroundColor: c }} />
                                  ))}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                          Kode Warna Kustom (Opsional):
                        </label>
                        <input
                          type="text"
                          value={briefingForm.customColors}
                          onChange={(e) => setBriefingForm({ ...briefingForm, customColors: e.target.value })}
                          placeholder="Contoh: #1D4A2F, #F5B301, #FFFFFF"
                          className="w-full bg-white dark:bg-[#07150E] border border-[#1D4A2F]/20 dark:border-[#173824] rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#1A221E] dark:text-white focus:outline-none focus:border-[#1D4A2F] dark:focus:border-[#F5B301] transition-colors"
                        />
                        <span className="text-[11px] text-[#5F7067] dark:text-stone-500 mt-1 block">
                          Masukkan kode warna hex brand Anda bila sudah memiliki brand guideline sebelumnya.
                        </span>
                      </div>
                    </div>

                    {/* Deliverables Checkboxes */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                        5. Deliverables Aset yang Diharapkan
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {[
                          "Vector Logo (AI, EPS, SVG)",
                          "Brand Guidelines System PDF",
                          "Company Profile Booklet / PDF",
                          "Packaging & Label (3D Render + Dieline)",
                          "Merchandise & Apparel Mockup",
                          "Stationary & Corporate Collateral",
                          "Thumbnail Content High-CTR",
                          "Feed Media Sosial & Carousel",
                          "Katalog & Banner Marketplace",
                          "Master File Layered PSD / AI 300DPI"
                        ].map((item) => {
                          const checked = briefingForm.deliverables.includes(item);
                          return (
                            <label
                              key={item}
                              className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs cursor-pointer transition-colors ${
                                checked
                                  ? "bg-[#1D4A2F]/10 border-[#1D4A2F] text-[#1D4A2F] dark:bg-[#142E1F] dark:border-[#2BB36A] dark:text-white font-semibold"
                                  : "bg-white dark:bg-[#07150E] border-[#1D4A2F]/15 dark:border-[#173824] text-stone-600 dark:text-stone-400 hover:text-black dark:hover:text-white"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  const updated = e.target.checked
                                    ? [...briefingForm.deliverables, item]
                                    : briefingForm.deliverables.filter((d) => d !== item);
                                  setBriefingForm({ ...briefingForm, deliverables: updated });
                                }}
                                className="rounded text-[#1D4A2F] dark:text-[#2BB36A] focus:ring-0"
                              />
                              <span>{item}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Cerita Brand & Catatan Tambahan */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-300 mb-2">
                        6. Cerita Brand, Filosofi, atau Catatan Tambahan
                      </label>
                      <textarea
                        rows={3}
                        value={briefingForm.brandStory}
                        onChange={(e) => setBriefingForm({ ...briefingForm, brandStory: e.target.value })}
                        placeholder="Contoh: Kami ingin kesan kopi artisan yang hangat dan berkelas. Hindari gambar cangkir kopi standar, lebih prefer ke tipografi monogram modern..."
                        className="w-full bg-white dark:bg-[#07150E] border border-[#1D4A2F]/20 dark:border-[#173824] rounded-2xl p-4 text-xs sm:text-sm text-[#1A221E] dark:text-white focus:outline-none focus:border-[#1D4A2F] dark:focus:border-[#F5B301] transition-colors resize-none placeholder:text-stone-400 dark:placeholder:text-stone-600"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsBriefingFormOpen(false)}
                        className="px-5 py-3 rounded-2xl border border-stone-300 dark:border-white/10 text-xs font-semibold text-stone-600 dark:text-stone-400 hover:text-black dark:hover:text-white cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-2xl bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E] font-bold text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-2 cursor-pointer"
                      >
                        <Send size={15} /> Simpan &amp; Kirim Briefing ke Desainer
                      </button>
                    </div>

                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-2xl bg-[#F6F9F7] dark:bg-[#0D2317] border border-[#1D4A2F]/15 dark:border-[#173824]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-400 block mb-1">
                      Gaya &amp; Karakter Visual
                    </span>
                    <div className="text-base font-bold text-[#1D4A2F] dark:text-[#F5B301]">
                      {activeProject.briefing.visualStyle}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F6F9F7] dark:bg-[#0D2317] border border-[#1D4A2F]/15 dark:border-[#173824]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-400 block mb-1">
                      Target Audiens Brand
                    </span>
                    <div className="text-sm font-semibold text-[#1A221E] dark:text-white">
                      {activeProject.briefing.targetAudience}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F6F9F7] dark:bg-[#0D2317] border border-[#1D4A2F]/15 dark:border-[#173824]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-400 block mb-2">
                      Palet Warna Terpilih
                    </span>
                    <div className="space-y-1.5">
                      {activeProject.briefing.colorPalette.map((c, i) => (
                        <div key={i} className="text-xs text-[#1A221E] dark:text-stone-300 font-mono flex items-center gap-2">
                          <span className="w-3.5 h-3.5 rounded-full border border-black/10 dark:border-white/20" style={{ backgroundColor: c.split(" ")[0] }} />
                          {c}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F6F9F7] dark:bg-[#0D2317] border border-[#1D4A2F]/15 dark:border-[#173824]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F7067] dark:text-stone-400 block mb-2">
                      Daftar Deliverables Aset
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#1A221E] dark:text-stone-300">
                      {activeProject.briefing.deliverables.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-emerald-600 dark:text-[#2BB36A] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* History Timeline of Briefing */}
                <div className="pt-6 border-t border-[#1D4A2F]/10 dark:border-[#173824]">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A221E] dark:text-white mb-4">
                    Riwayat Pembaruan Briefing
                  </h4>
                  <div className="space-y-3">
                    {activeProject.briefing.history.map((h, i) => (
                      <div key={i} className="p-4 rounded-xl bg-[#F9F8F3] dark:bg-[#07150E] border border-[#1D4A2F]/10 dark:border-white/5 text-xs flex items-start gap-3">
                        <Clock size={15} className="text-[#1D4A2F] dark:text-[#F5B301] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#1A221E] dark:text-stone-300 block">{h.date}</span>
                          <p className="text-[#5F7067] dark:text-stone-400 mt-0.5">{h.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ===================================================================== */}
            {/* TAB CONTENT 3: CHAT & DISCUSSION TIMELINE                             */}
            {/* ===================================================================== */}
            {activeTab === "chat" && (
              <div className="bg-white/50 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-md transition-colors">
                <div>
                  <h3 className="text-xl font-bold text-[#1A221E] dark:text-white flex items-center gap-2">
                    <MessageSquare size={20} className="text-[#1D4A2F] dark:text-[#F5B301]" /> Diskusi &amp; Catatan Tim Proyek
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5F7067] dark:text-stone-400 mt-1">
                    Komunikasi langsung antara desainer studio dan klien untuk setiap masukan atau pertanyaan terkait progres.
                  </p>
                </div>

                {/* Chat Feed */}
                <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2">
                  {chatList.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`p-4 sm:p-5 rounded-2xl text-xs sm:text-sm ${
                        msg.role === "admin"
                          ? "bg-[#1D4A2F]/10 dark:bg-[#0D2317] border border-[#1D4A2F]/20 dark:border-[#2BB36A]/30 ml-0 mr-8"
                          : "bg-[#F5B301]/15 dark:bg-[#142E1F] border border-[#F5B301]/30 ml-8 mr-0"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`font-bold ${msg.role === "admin" ? "text-[#1D4A2F] dark:text-[#4ADE80]" : "text-[#B8860B] dark:text-[#F5B301]"}`}>
                          {msg.sender}
                        </span>
                        <span className="text-[10px] text-stone-500 dark:text-stone-400">{msg.time}</span>
                      </div>
                      <p className="text-[#1A221E] dark:text-stone-200 leading-relaxed whitespace-pre-line">{msg.text}</p>
                    </div>
                  ))}
                </div>

                {/* Send Chat Form */}
                <form onSubmit={handleSendChat} className="pt-4 border-t border-[#1D4A2F]/10 dark:border-[#173824] flex gap-3">
                  <input
                    type="text"
                    value={newMsgText}
                    onChange={(e) => setNewMsgText(e.target.value)}
                    placeholder="Tulis pesan atau pertanyaan untuk tim desainer..."
                    className="flex-1 bg-[#F9F8F3] dark:bg-[#07150E] border border-[#1D4A2F]/20 dark:border-[#173824] rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#1A221E] dark:text-white focus:outline-none focus:border-[#1D4A2F] dark:focus:border-[#F5B301] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-2xl bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#07150E] font-bold text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-sm"
                  >
                    <Send size={15} /> Kirim
                  </button>
                </form>
              </div>
            )}

            {/* ===================================================================== */}
            {/* TAB CONTENT 4: SUBMIT REVISION / APPROVAL                             */}
            {/* ===================================================================== */}
            {activeTab === "revisi" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Form Ajukan Revisi */}
                <div className="bg-white/50 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-md transition-colors">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase mb-3">
                      <FileEdit size={14} /> Sesi Revisi Draft
                    </div>
                    <h3 className="text-xl font-bold text-[#1A221E] dark:text-white">Ajukan Catatan Revisi</h3>
                    <p className="text-xs text-[#5F7067] dark:text-stone-400 mt-1 leading-relaxed">
                      Sebutkan elemen yang ingin diubah (warna, tipografi, proporsi logo, atau tata letak) agar desainer dapat melakukan penyesuaian cepat.
                    </p>

                    <form onSubmit={handleSubmitRevision} className="mt-5 space-y-4">
                      <textarea
                        rows={5}
                        value={revisionNotes}
                        onChange={(e) => setRevisionNotes(e.target.value)}
                        placeholder="Contoh: Mohon ubah font subjudul menjadi sans-serif modern, serta ganti background mockup ke nuansa cream ivory..."
                        className="w-full bg-[#F9F8F3] dark:bg-[#07150E] border border-[#1D4A2F]/20 dark:border-[#173824] rounded-2xl p-4 text-xs sm:text-sm text-[#1A221E] dark:text-white focus:outline-none focus:border-[#1D4A2F] dark:focus:border-[#F5B301] transition-colors resize-none placeholder:text-stone-400 dark:placeholder:text-stone-600"
                      />

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-2xl bg-[#1D4A2F] hover:bg-[#143B25] text-white dark:bg-[#F5B301] dark:text-[#07150E] font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send size={16} /> Kirim Catatan Revisi ke Desainer
                      </button>
                    </form>

                    {revisionSubmitted && (
                      <div className="mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-[#2BB36A]/20 border border-emerald-300 dark:border-[#2BB36A]/40 text-xs text-emerald-800 dark:text-[#4ADE80] flex items-center gap-2">
                        <CheckCircle2 size={16} className="shrink-0" />
                        Catatan revisi Anda berhasil diteruskan ke tim desainer! Cek tab Diskusi untuk melihat responsnya.
                      </div>
                    )}
                  </div>
                </div>

                {/* Setujui Desain & Pembayaran */}
                <div className="bg-[#F6F9F7] dark:bg-[#0D2317] border border-[#1D4A2F]/20 dark:border-[#2BB36A]/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm transition-colors">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 dark:bg-[#2BB36A]/20 text-emerald-700 dark:text-[#4ADE80] text-xs font-bold uppercase mb-3">
                      <CheckCircle2 size={14} /> Desain Sudah Cocok
                    </div>
                    <h3 className="text-xl font-bold text-[#1A221E] dark:text-white">Setujui Desain &amp; Selesaikan Proyek</h3>
                    <p className="text-xs text-[#5F7067] dark:text-stone-300 mt-1 leading-relaxed">
                      Jika konsep desain sudah 100% sesuai dengan ekspektasi Anda, tekan tombol persetujuan di bawah ini untuk melangkah ke tahap pelunasan dan penyerahan file asli tanpa watermark.
                    </p>

                    <div className="mt-6 p-4 rounded-2xl bg-white dark:bg-[#07150E] border border-[#1D4A2F]/15 dark:border-white/10 space-y-2 text-xs">
                      <div className="flex justify-between text-[#5F7067] dark:text-stone-400">
                        <span>Total Nilai Proyek:</span>
                        <span className="text-[#1A221E] dark:text-white font-bold">{activeProject.totalPrice}</span>
                      </div>
                      <div className="flex justify-between text-[#5F7067] dark:text-stone-400">
                        <span>DP Telah Dibayar:</span>
                        <span className="text-emerald-600 dark:text-[#4ADE80] font-semibold">{activeProject.depositPaid}</span>
                      </div>
                      <div className="pt-2 border-t border-[#1D4A2F]/10 dark:border-white/10 flex justify-between text-[#1A221E] dark:text-white font-bold text-sm">
                        <span>Sisa Pelunasan:</span>
                        <span className="text-[#1D4A2F] dark:text-[#F5B301]">{activeProject.remainingPayment}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <button
                      type="button"
                      onClick={handleApproveDesign}
                      className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-[#2BB36A] dark:hover:bg-[#249658] font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 size={16} /> Setujui Desain Final Ini
                    </button>

                    {approvalConfirmed && (
                      <div className="p-3 rounded-xl bg-amber-50 dark:bg-[#F5B301]/20 border border-amber-300 dark:border-[#F5B301]/40 text-xs text-amber-800 dark:text-[#F5B301] text-center">
                        Desain telah disetujui! Silakan lanjutkan ke laman pembayaran untuk menyelesaikan pelunasan.
                      </div>
                    )}

                    <Link
                      to="/pembayaran"
                      className="w-full py-3 rounded-2xl bg-[#1D4A2F]/10 hover:bg-[#1D4A2F]/20 dark:bg-white/10 dark:hover:bg-white/15 text-[#1D4A2F] dark:text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <QrCode size={14} /> Menuju Menu Pembayaran QRIS Resmi <ExternalLink size={13} />
                    </Link>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </div>

      {/* Draft Zoom Modal with Watermark */}
      {previewDraft && (
        <div 
          onClick={() => setPreviewDraft(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="max-w-4xl w-full bg-white dark:bg-[#0D2317] border border-[#1D4A2F]/20 dark:border-[#173824] rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <div className="relative aspect-video w-full bg-black">
              <img 
                src={previewDraft.image} 
                alt={previewDraft.name} 
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
                <div className="rotate-[-25deg] select-none text-white/25 font-black tracking-widest text-2xl sm:text-4xl uppercase border-y-2 border-dashed border-white/20 px-12 py-3 text-center">
                  UNFORESEEN STUDIO DRAFT • PROTECTED
                </div>
              </div>
            </div>

            <div className="p-5 flex items-center justify-between">
              <div>
                <h4 className="text-[#1A221E] dark:text-white font-bold text-base">{previewDraft.name}</h4>
                <p className="text-[#5F7067] dark:text-stone-400 text-xs">{previewDraft.version} — {previewDraft.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDraft(null)}
                className="px-4 py-2 rounded-xl bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 text-[#1A221E] dark:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      </main>

      <WhatsAppFloat />
      <Footer />
    </div>
  );
}
