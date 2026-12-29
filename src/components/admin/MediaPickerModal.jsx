import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Search,
  Upload,
  RefreshCw,
  Check,
  Film,
  Image as ImageIcon,
  Loader2,
  HardDrive,
} from "lucide-react";
import { toast } from "sonner";
import { API } from "@/context/SiteContext";
import { adminHttp } from "@/pages/Admin";
import { compressImageToWebP } from "@/lib/imageCompressor";

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export default function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  accept = "image/*,video/*",
  currentValue = "",
}) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const isOnlyImage = accept.includes("image") && !accept.includes("video");
  const isOnlyVideo = accept.includes("video") && !accept.includes("image");

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await adminHttp.get(`${API}/media`);
      setFiles(res.data.files || []);
    } catch {
      toast.error("Gagal memuat perpustakaan media");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      loadMedia();
    }
  }, [isOpen]);

  const handleUploadSingle = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      // Otomatis kompres ke format WebP di sisi browser
      const processedFile = await compressImageToWebP(file, {
        quality: 0.85,
        maxWidth: 2560,
        maxHeight: 2560,
      });

      const fd = new FormData();
      fd.append("file", processedFile);
      const res = await adminHttp.post(`${API}/upload`, fd);
      toast.success("File berhasil dikompres ke WebP & diunggah");
      await loadMedia();
      if (res.data?.url) {
        onSelect(res.data.url);
        onClose();
      }
    } catch {
      toast.error("Gagal mengunggah file");
    }
    setUploading(false);
    e.target.value = "";
  };

  const filteredFiles = useMemo(() => {
    return files.filter((item) => {
      if (isOnlyImage && item.type !== "image") return false;
      if (isOnlyVideo && item.type !== "video") return false;
      if (typeFilter === "image" && item.type !== "image") return false;
      if (typeFilter === "video" && item.type !== "video") return false;

      if (!search.trim()) return true;
      const q = search.toLowerCase();
      const matchName = (item.originalName || item.filename).toLowerCase().includes(q);
      const matchUsed = (item.usedIn || []).some((u) => u.toLowerCase().includes(q));
      return matchName || matchUsed;
    });
  }, [files, search, typeFilter, isOnlyImage, isOnlyVideo]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative flex h-[85vh] w-full max-w-4xl flex-col rounded-3xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-[#F9F8F3] dark:bg-[#0E1812] text-[#1A221E] dark:text-[#F4F6F4] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#1D4A2F]/10 dark:border-white/10 px-6 py-4 bg-white/50 dark:bg-[#14221A]/50">
            <div>
              <div className="flex items-center gap-2">
                <HardDrive size={18} className="text-[#1D4A2F] dark:text-[#F5B301]" />
                <h3 className="font-display text-lg font-bold">Sinkronisasi & Pilih File Media</h3>
              </div>
              <p className="text-xs text-[#5C6E63] dark:text-[#8EAE9B]">
                Pilih file image atau video yang sudah tersimpan tanpa perlu upload ulang.
              </p>
            </div>
            <button
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Search, Filter & Quick Upload Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D4A2F]/10 dark:border-white/10 px-6 py-3 bg-white/30 dark:bg-black/20">
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7C8C85] dark:text-[#7C9487]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama file atau penggunaan..."
                className="w-full rounded-full border border-[#1D4A2F]/15 dark:border-[#F5B301]/20 bg-white dark:bg-[#1A2E23] py-2 pl-9 pr-4 text-xs font-medium focus:border-[#F5B301] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              {!isOnlyImage && !isOnlyVideo && (
                <div className="flex rounded-full border border-[#1D4A2F]/15 dark:border-white/15 p-0.5 text-xs bg-white dark:bg-[#1A2E23]">
                  <button
                    onClick={() => setTypeFilter("all")}
                    className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                      typeFilter === "all"
                        ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F]"
                        : "text-[#5C6E63] dark:text-[#8EAE9B]"
                    }`}
                  >
                    Semua
                  </button>
                  <button
                    onClick={() => setTypeFilter("image")}
                    className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                      typeFilter === "image"
                        ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F]"
                        : "text-[#5C6E63] dark:text-[#8EAE9B]"
                    }`}
                  >
                    Gambar
                  </button>
                  <button
                    onClick={() => setTypeFilter("video")}
                    className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                      typeFilter === "video"
                        ? "bg-[#1D4A2F] text-white dark:bg-[#F5B301] dark:text-[#1D4A2F]"
                        : "text-[#5C6E63] dark:text-[#8EAE9B]"
                    }`}
                  >
                    Video
                  </button>
                </div>
              )}

              <button
                onClick={loadMedia}
                disabled={loading}
                title="Sinkronisasi file dari server"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#1D4A2F]/15 dark:border-white/15 bg-white dark:bg-[#1A2E23] hover:bg-black/5 dark:hover:bg-white/5 transition-transform"
              >
                <RefreshCw size={15} className={loading ? "animate-spin text-[#F5B301]" : ""} />
              </button>

              <label className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1D4A2F] dark:bg-[#F5B301] px-4 py-2 text-xs font-bold text-white dark:text-[#1D4A2F] shadow-sm hover:scale-105 transition-transform">
                {uploading ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Upload size={14} />
                )}
                <span>Upload Baru</span>
                <input
                  type="file"
                  accept={accept}
                  onChange={handleUploadSingle}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
            </div>
          </div>

          {/* Media Grid */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
            {loading && files.length === 0 ? (
              <div className="grid h-48 place-items-center">
                <Loader2 size={32} className="animate-spin text-[#F5B301]" />
              </div>
            ) : filteredFiles.length === 0 ? (
              <div className="grid h-56 place-items-center text-center">
                <div>
                  <ImageIcon size={36} className="mx-auto mb-2 text-[#7C8C85]/50" />
                  <p className="text-sm font-semibold text-[#5C6E63] dark:text-[#8EAE9B]">
                    Tidak ada file media yang cocok
                  </p>
                  <p className="text-xs text-[#7C8C85] dark:text-[#7C9487] mt-1">
                    Silakan unggah file baru menggunakan tombol di atas
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {filteredFiles.map((file) => {
                  const isSelected = currentValue === file.url;
                  return (
                    <button
                      key={file.filename}
                      onClick={() => {
                        onSelect(file.url);
                        onClose();
                      }}
                      className={`group relative flex flex-col rounded-2xl border p-2.5 text-left transition-all hover:scale-[1.02] ${
                        isSelected
                          ? "border-[#F5B301] bg-[#F5B301]/10 ring-2 ring-[#F5B301]"
                          : "border-[#1D4A2F]/10 dark:border-white/10 bg-white dark:bg-[#14221A] hover:border-[#1D4A2F]/30 dark:hover:border-[#F5B301]/40"
                      }`}
                    >
                      {/* Thumbnail Container */}
                      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-black/10">
                        {file.type === "video" ? (
                          <div className="relative h-full w-full bg-black/60 grid place-items-center">
                            <video
                              src={file.url}
                              className="h-full w-full object-cover opacity-75"
                              preload="metadata"
                            />
                            <span className="absolute grid h-9 w-9 place-items-center rounded-full bg-[#F5B301] text-[#1D4A2F] shadow-lg">
                              <Film size={16} />
                            </span>
                          </div>
                        ) : (
                          <img
                            src={file.url}
                            alt={file.originalName}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                            loading="lazy"
                          />
                        )}

                        {/* Selected Indicator */}
                        {isSelected && (
                          <span className="absolute top-2 right-2 grid h-6 w-6 place-items-center rounded-full bg-[#F5B301] text-[#1D4A2F] shadow">
                            <Check size={14} />
                          </span>
                        )}

                        {/* Type badge */}
                        <span className="absolute bottom-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          {file.type}
                        </span>
                      </div>

                      {/* File Details */}
                      <div className="mt-2 flex-1 flex flex-col justify-between">
                        <div>
                          <p
                            title={file.originalName}
                            className="text-xs font-bold line-clamp-1 group-hover:text-[#1D4A2F] dark:group-hover:text-[#F5B301] transition-colors"
                          >
                            {file.originalName}
                          </p>
                          <p className="text-[10px] text-[#7C8C85] dark:text-[#7C9487] mt-0.5">
                            {formatBytes(file.size)}
                          </p>
                        </div>

                        {file.usedIn?.length > 0 && (
                          <span className="mt-1.5 inline-block rounded bg-[#1D4A2F]/10 dark:bg-[#F5B301]/15 px-1.5 py-0.5 text-[9px] font-medium text-[#1D4A2F] dark:text-[#F5B301] line-clamp-1">
                            {file.usedIn[0]}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="flex items-center justify-between border-t border-[#1D4A2F]/10 dark:border-white/10 px-6 py-3 bg-white/40 dark:bg-[#14221A]/40 text-xs text-[#7C8C85] dark:text-[#7C9487]">
            <span>{filteredFiles.length} file tersedia</span>
            <span>Klik pada salah satu file untuk langsung menerapkan</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
