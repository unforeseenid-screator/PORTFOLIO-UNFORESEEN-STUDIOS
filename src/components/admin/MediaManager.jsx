import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  RefreshCw,
  Trash2,
  Copy,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Check,
  Search,
  Plus,
  Loader2,
  HardDrive,
  FolderSync,
  Layers,
  Sparkles,
  ArrowRight,
  Filter,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { API, useSite } from "@/context/SiteContext";
import { adminHttp } from "@/pages/Admin";
import { compressMultipleImagesToWebP } from "@/lib/imageCompressor";

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function formatDate(timestamp) {
  if (!timestamp) return "-";
  const d = new Date(timestamp);
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MediaManager({ onContentUpdated, onNavigateTab }) {
  const { data } = useSite();
  const portfolioCategories = Array.isArray(data?.portfolioCategories) && data.portfolioCategories.length > 0
    ? data.portfolioCategories
    : ["Design Grafis", "Motion Grafis", "Editing Komersil", "Brand Identity", "Visual Event", "Illustration & Print", "Wireframe Design"];
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [uploadingBatch, setUploadingBatch] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all"); // all, image, video, used, unused
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // Quick Assign Modal state
  const [assignModal, setAssignModal] = useState(null); // { file, target: 'portfolio' | 'logo' | ... }
  const [assignTitle, setAssignTitle] = useState("");
  const [assignCategory, setAssignCategory] = useState(portfolioCategories[0] || "Design Grafis");
  const [assigning, setAssigning] = useState(false);

  const fetchMedia = async (isSync = false) => {
    if (isSync) setSyncing(true);
    else setLoading(true);

    try {
      const endpoint = isSync ? `${API}/media/sync` : `${API}/media`;
      const res = isSync ? await adminHttp.post(endpoint) : await adminHttp.get(endpoint);
      setFiles(res.data.files || []);
      if (isSync) {
        toast.success(`Sinkronisasi berhasil! ${res.data.count || 0} file media aktif`);
      }
    } catch {
      toast.error("Gagal mengambil data file media");
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  // Handle batch file upload with automatic WebP compression via Canvas
  const handleUploadFiles = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    setUploadingBatch(true);
    setUploadProgress(10);

    try {
      // Otomatis kompres gambar ke format WebP di sisi klien (browser) sebelum upload
      const processedFiles = await compressMultipleImagesToWebP(fileList, {
        quality: 0.85,
        maxWidth: 2560,
        maxHeight: 2560,
      });

      const formData = new FormData();
      processedFiles.forEach((file) => {
        formData.append("files", file);
      });

      const res = await adminHttp.post(`${API}/upload/batch`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
          setUploadProgress(percent);
        },
      });

      toast.success(`Berhasil mengompres & mengunggah ${res.data.count || processedFiles.length} file (WebP)!`);
      await fetchMedia(true);
    } catch (err) {
      toast.error(err.response?.data?.error || "Gagal mengunggah kumpulan file");
    } finally {
      setUploadingBatch(false);
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer?.files?.length) {
      handleUploadFiles(e.dataTransfer.files);
    }
  };

  // Delete file
  const handleDelete = async (filename) => {
    try {
      await adminHttp.delete(`${API}/media/${filename}`);
      toast.success("File berhasil dihapus");
      setFiles((prev) => prev.filter((f) => f.filename !== filename));
      if (selectedFile?.filename === filename) setSelectedFile(null);
    } catch {
      toast.error("Gagal menghapus file");
    }
  };

  // Copy URL
  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    toast.success("URL file disalin ke clipboard!");
  };

  // Execute Quick Assign
  const executeAssign = async () => {
    if (!assignModal?.file) return;
    setAssigning(true);
    try {
      const payload = {
        target: assignModal.target,
        url: assignModal.file.url,
        title: assignTitle,
        category: assignCategory,
      };
      const res = await adminHttp.post(`${API}/media/quick-assign`, payload);
      toast.success(res.data.message || "Sinkronisasi berhasil!");
      setAssignModal(null);
      setAssignTitle("");
      if (onContentUpdated) onContentUpdated();
      await fetchMedia();
    } catch {
      toast.error("Gagal melakukan sinkronisasi");
    } finally {
      setAssigning(false);
    }
  };

  // Stats calculation
  const stats = useMemo(() => {
    const totalBytes = files.reduce((acc, f) => acc + (f.size || 0), 0);
    const imagesCount = files.filter((f) => f.type === "image").length;
    const videosCount = files.filter((f) => f.type === "video").length;
    const usedCount = files.filter((f) => f.isUsed).length;
    return {
      total: files.length,
      totalBytes,
      imagesCount,
      videosCount,
      usedCount,
    };
  }, [files]);

  // Filtering
  const filteredFiles = useMemo(() => {
    return files.filter((f) => {
      if (filterType === "image" && f.type !== "image") return false;
      if (filterType === "video" && f.type !== "video") return false;
      if (filterType === "used" && !f.isUsed) return false;
      if (filterType === "unused" && f.isUsed) return false;

      if (!search.trim()) return true;
      const q = search.toLowerCase();
      const matchName = (f.originalName || f.filename).toLowerCase().includes(q);
      const matchUsed = (f.usedIn || []).some((u) => u.toLowerCase().includes(q));
      return matchName || matchUsed;
    });
  }, [files, filterType, search]);

  return (
    <div className="space-y-6">
      {/* Top Header & Action Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl border border-[#1D4A2F]/10 dark:border-[#F5B301]/15 bg-white/70 dark:bg-[#14221A]/70 p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F]">
              <FolderSync size={20} />
            </span>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold">Manajer File & Media</h2>
              <p className="text-xs sm:text-sm text-[#5C6E63] dark:text-[#8EAE9B]">
                Upload kumpulan image dan video sekaligus, sinkronisasi file tanpa perlu upload ulang.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Synchronize Button */}
          <button
            type="button"
            data-testid="admin-media-sync-btn"
            onClick={() => fetchMedia(true)}
            disabled={syncing || loading}
            className="flex items-center gap-2 rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white dark:bg-[#1A2E23] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1A221E] dark:text-[#F4F6F4] shadow-sm hover:border-[#F5B301] hover:scale-105 transition-all disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw size={15} className={syncing ? "animate-spin text-[#F5B301]" : ""} />
            <span>{syncing ? "Sinkronisasi..." : "Sinkronisasi File"}</span>
          </button>

          {/* Batch Upload Button */}
          <label className="flex cursor-pointer items-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] shadow-sm hover:scale-105 transition-all">
            {uploadingBatch ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Upload size={15} />
            )}
            <span>Upload Kumpulan File</span>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={(e) => handleUploadFiles(e.target.files)}
              className="hidden"
              disabled={uploadingBatch}
            />
          </label>
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-[#1D4A2F]/10 dark:border-white/10 bg-white dark:bg-[#14221A] p-4 text-left">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487]">
            Total File Tersimpan
          </span>
          <p className="mt-1 font-display text-2xl font-bold">{stats.total} File</p>
          <span className="text-[10px] text-[#7C8C85] dark:text-[#7C9487]">
            Kapasitas: {formatBytes(stats.totalBytes)}
          </span>
        </div>

        <div className="rounded-2xl border border-[#1D4A2F]/10 dark:border-white/10 bg-white dark:bg-[#14221A] p-4 text-left">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487]">
            File Gambar (Foto/Logo)
          </span>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {stats.imagesCount}
          </p>
          <span className="text-[10px] text-[#7C8C85] dark:text-[#7C9487]">PNG, JPG, WEBP, SVG</span>
        </div>

        <div className="rounded-2xl border border-[#1D4A2F]/10 dark:border-white/10 bg-white dark:bg-[#14221A] p-4 text-left">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487]">
            File Video Reel
          </span>
          <p className="mt-1 font-display text-2xl font-bold text-amber-600 dark:text-[#F5B301]">
            {stats.videosCount}
          </p>
          <span className="text-[10px] text-[#7C8C85] dark:text-[#7C9487]">MP4, WEBM, MOV</span>
        </div>

        <div className="rounded-2xl border border-[#1D4A2F]/10 dark:border-white/10 bg-white dark:bg-[#14221A] p-4 text-left">
          <span className="text-[11px] font-mono-alt uppercase tracking-wider text-[#7C8C85] dark:text-[#7C9487]">
            Status Sinkronisasi
          </span>
          <p className="mt-1 font-display text-2xl font-bold text-[#1D4A2F] dark:text-[#F5B301]">
            {stats.usedCount} Terhubung
          </p>
          <span className="text-[10px] text-[#7C8C85] dark:text-[#7C9487]">
            {stats.total - stats.usedCount} file belum digunakan
          </span>
        </div>
      </div>

      {/* Drag & Drop Batch Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center transition-all cursor-pointer ${
          isDragging
            ? "border-[#F5B301] bg-[#F5B301]/10 scale-[1.01]"
            : "border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white/40 dark:bg-black/20 hover:border-[#1D4A2F] dark:hover:border-[#F5B301]"
        }`}
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/15 text-[#1D4A2F] dark:text-[#F5B301] mb-3">
          {uploadingBatch ? (
            <Loader2 size={28} className="animate-spin" />
          ) : (
            <Upload size={28} />
          )}
        </div>
        <h4 className="font-display text-base sm:text-lg font-bold">
          {uploadingBatch ? "Sedang Mengunggah File..." : "Tarik & Lepas Kumpulan File ke Sini"}
        </h4>
        <p className="text-xs text-[#5C6E63] dark:text-[#8EAE9B] mt-1 max-w-md">
          Pilih atau geser beberapa gambar dan video sekaligus (hingga 50 file per batch). File akan
          langsung otomatis terdaftar dan siap disinkronkan ke seluruh bagian situs.
        </p>

        {uploadingBatch && (
          <div className="w-full max-w-xs mt-4">
            <div className="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#F5B301] rounded-full transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-[11px] text-[#7C8C85] dark:text-[#7C9487] mt-1 text-center">
              Proses upload: {uploadProgress}%
            </p>
          </div>
        )}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C8C85] dark:text-[#7C9487]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari file media berdasarkan nama atau tempat penggunaan..."
            className="w-full rounded-full border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#1A2E23] py-2.5 pl-10 pr-4 text-xs font-medium focus:border-[#F5B301] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[#7C8C85] dark:text-[#7C9487] font-semibold mr-1 flex items-center gap-1">
            <Filter size={13} /> Filter:
          </span>
          {[
            { id: "all", label: `Semua (${stats.total})` },
            { id: "image", label: `Gambar (${stats.imagesCount})` },
            { id: "video", label: `Video (${stats.videosCount})` },
            { id: "used", label: `Terhubung (${stats.usedCount})` },
            { id: "unused", label: `Belum Terpakai (${stats.total - stats.usedCount})` },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilterType(btn.id)}
              className={`rounded-full px-3 py-1.5 font-bold transition-colors ${
                filterType === btn.id
                  ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F]"
                  : "bg-white dark:bg-[#1A2E23] border border-[#1D4A2F]/10 dark:border-white/10 text-[#5C6E63] dark:text-[#8EAE9B] hover:border-[#F5B301]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid Cards */}
      {loading ? (
        <div className="grid h-64 place-items-center">
          <Loader2 size={36} className="animate-spin text-[#F5B301]" />
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="rounded-3xl border border-[#1D4A2F]/10 dark:border-white/10 bg-white/50 dark:bg-[#14221A]/50 p-12 text-center">
          <ImageIcon size={48} className="mx-auto mb-3 text-[#7C8C85]/40" />
          <h4 className="font-display text-lg font-bold">Tidak ada file media yang sesuai</h4>
          <p className="text-xs text-[#5C6E63] dark:text-[#8EAE9B] mt-1">
            Gunakan tombol "Upload Kumpulan File" atau lakukan sinkronisasi untuk memuat ulang file.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredFiles.map((file) => (
            <motion.div
              layout
              key={file.filename}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1D4A2F]/10 dark:border-white/10 bg-white dark:bg-[#14221A] p-3 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Media Preview Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black/10">
                {file.type === "video" ? (
                  <div className="relative h-full w-full bg-black/70">
                    <video
                      src={file.url}
                      controls
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white flex items-center gap-1 pointer-events-none">
                      <Film size={11} /> Video
                    </span>
                  </div>
                ) : (
                  <div className="h-full w-full overflow-hidden relative">
                    <img
                      src={file.url}
                      alt={file.originalName}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white flex items-center gap-1">
                      <ImageIcon size={11} /> Image
                    </span>
                  </div>
                )}

                {/* Quick actions overlay top-right */}
                <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => copyUrl(file.url)}
                    title="Salin URL file"
                    className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-[#1A221E] shadow hover:bg-[#F5B301] hover:text-[#1D4A2F] transition-colors"
                  >
                    <Copy size={13} />
                  </button>
                  <button
                    onClick={() => handleDelete(file.filename)}
                    title="Hapus file dari server"
                    className="grid h-7 w-7 place-items-center rounded-full bg-red-600 text-white shadow hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {/* Media Info */}
              <div className="p-2 space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <h4
                    title={file.originalName}
                    className="font-display text-xs sm:text-sm font-bold line-clamp-1 group-hover:text-[#1D4A2F] dark:group-hover:text-[#F5B301] transition-colors"
                  >
                    {file.originalName}
                  </h4>
                  <div className="flex items-center justify-between text-[10px] text-[#7C8C85] dark:text-[#7C9487] mt-0.5">
                    <span>{formatBytes(file.size)}</span>
                    <span>{formatDate(file.modified)}</span>
                  </div>
                </div>

                {/* Usage tags */}
                {file.usedIn?.length > 0 ? (
                  <div className="pt-1">
                    <span className="inline-block rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#1D4A2F] dark:text-[#F5B301] line-clamp-1">
                      ✓ {file.usedIn[0]} {file.usedIn.length > 1 ? `(+${file.usedIn.length - 1})` : ""}
                    </span>
                  </div>
                ) : (
                  <div className="pt-1">
                    <span className="inline-block rounded-full bg-gray-100 dark:bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                      Belum terhubung
                    </span>
                  </div>
                )}

                {/* Quick Synchronize Action Button */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setAssignModal({
                        file,
                        target: file.type === "video" ? "portfolio" : "portfolio",
                      });
                      setAssignTitle(file.originalName.replace(/\.[^/.]+$/, ""));
                    }}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-[#1D4A2F]/5 dark:bg-[#F5B301]/10 py-1.5 text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301] hover:bg-[#1D4A2F] hover:text-white dark:hover:bg-[#F5B301] dark:hover:text-[#1D4A2F] transition-all"
                  >
                    <Sparkles size={13} />
                    <span>Sinkronkan ke...</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Quick Assign / Sinkronkan Modal */}
      <AnimatePresence>
        {assignModal && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-[#F9F8F3] dark:bg-[#0E1812] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold">Sinkronisasi File ke Situs</h3>
                <button
                  onClick={() => setAssignModal(null)}
                  className="grid h-8 w-8 place-items-center rounded-full hover:bg-black/10 dark:hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Preview Thumbnail */}
              <div className="flex items-center gap-3 rounded-2xl bg-black/5 dark:bg-white/5 p-3">
                <div className="h-14 w-14 rounded-xl overflow-hidden bg-black/10 shrink-0">
                  {assignModal.file.type === "video" ? (
                    <video src={assignModal.file.url} className="h-full w-full object-cover" />
                  ) : (
                    <img
                      src={assignModal.file.url}
                      alt="preview"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold truncate">{assignModal.file.originalName}</p>
                  <p className="text-[10px] text-[#7C8C85] dark:text-[#7C9487]">
                    {formatBytes(assignModal.file.size)} • {assignModal.file.type.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Destination selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4]">
                  Terapkan Sebagai:
                </label>
                <select
                  value={assignModal.target}
                  onChange={(e) => setAssignModal({ ...assignModal, target: e.target.value })}
                  className="w-full rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white dark:bg-[#1A2E23] p-2.5 text-xs font-semibold focus:outline-none"
                >
                  <option value="portfolio">Tambahkan ke Portfolio (Portofolio)</option>
                  {assignModal.file.type === "image" && (
                    <>
                      <option value="logo">Jadikan Logo Brand Utama &amp; Navbar</option>
                      <option value="founder">Jadikan Foto Profil Founder ALIF H</option>
                      <option value="hero">Jadikan Foto Profil Hero</option>
                      <option value="about">Jadikan Foto Bagian Tentang (About)</option>
                      <option value="testimonial">Tambahkan Sebagai Avatar Testimoni Klien Baru</option>
                      <option value="client">Tambahkan Sebagai Logo Brand Klien / Mitra</option>
                    </>
                  )}
                </select>
              </div>

              {/* Extra input if target is portfolio, testimonial, or client */}
              {(assignModal.target === "portfolio" || assignModal.target === "testimonial" || assignModal.target === "client") && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold">
                      {assignModal.target === "portfolio" ? "Judul Portfolio:" : assignModal.target === "testimonial" ? "Nama Klien / Tokoh:" : "Nama Brand Klien:"}
                    </label>
                    <input
                      type="text"
                      value={assignTitle}
                      onChange={(e) => setAssignTitle(e.target.value)}
                      placeholder={assignModal.target === "portfolio" ? "Masukkan nama proyek..." : assignModal.target === "testimonial" ? "Contoh: Jawak Flower" : "Contoh: Radol Store"}
                      className="w-full mt-1 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white dark:bg-[#1A2E23] p-2.5 text-xs font-medium focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold">
                      {assignModal.target === "portfolio" ? "Kategori Desain:" : "Kategori / Jabatan:"}
                    </label>
                    {assignModal.target === "portfolio" ? (
                      <select
                        value={assignCategory}
                        onChange={(e) => setAssignCategory(e.target.value)}
                        className="w-full mt-1 rounded-xl border border-[#1D4A2F]/20 bg-white p-2.5 text-xs font-medium text-[#18181B] focus:outline-none"
                      >
                        {portfolioCategories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        value={assignCategory}
                        onChange={(e) => setAssignCategory(e.target.value)}
                        placeholder="Contoh: Fresh Flower Shop / Creative Partner"
                        className="w-full mt-1 rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white dark:bg-[#1A2E23] p-2.5 text-xs font-medium focus:outline-none"
                      />
                    )}
                  </div>
                </div>
              )}

              <button
                onClick={executeAssign}
                disabled={assigning}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] py-3 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] hover:scale-[1.02] transition-transform disabled:opacity-60"
              >
                {assigning ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                <span>Terapkan Sinkronisasi Sekarang</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
