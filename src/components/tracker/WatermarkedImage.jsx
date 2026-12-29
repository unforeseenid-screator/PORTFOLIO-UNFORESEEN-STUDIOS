import { useState, useRef, useEffect } from "react";
import { Download, Eye, ShieldCheck, Loader2 } from "lucide-react";
import { useSite } from "@/context/SiteContext";

/**
 * WatermarkedImage Component
 * Menampilkan gambar draft desain dengan lapisan Auto-Watermark protektif
 * Dilengkapi kemampuan download gambar dengan watermark permanen yang di-bake via Canvas
 */
export default function WatermarkedImage({
  src,
  alt = "Draft Preview",
  title = "Draft Desain",
  watermarkText = "UNFORESEEN STUDIO • DRAFT PREVIEW • NOT FOR COMMERCIAL USE",
  allowDownload = true,
  className = "",
}) {
  const { mediaUrl } = useSite();
  const [isZoomed, setIsZoomed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const canvasRef = useRef(null);

  const fullUrl = mediaUrl(src);

  // Fungsi bake watermark permanen ke dalam file unduhan via HTML5 Canvas
  const handleDownloadWatermarked = async () => {
    if (!fullUrl) return;
    setDownloading(true);

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = fullUrl;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;

        // 1. Gambar foto asli
        ctx.drawImage(img, 0, 0);

        // 2. Buat grid watermark diagonal berulang
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((-28 * Math.PI) / 180);

        const fontSize = Math.max(18, Math.floor(canvas.width / 24));
        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
        ctx.strokeStyle = "rgba(0, 0, 0, 0.55)";
        ctx.lineWidth = Math.max(2, fontSize / 12);
        ctx.textAlign = "center";

        const stepY = fontSize * 3.5;
        const stepX = canvas.width * 0.9;
        const range = Math.max(canvas.width, canvas.height) * 1.6;

        for (let y = -range; y <= range; y += stepY) {
          for (let x = -range; x <= range; x += stepX) {
            ctx.strokeText(watermarkText, x, y);
            ctx.fillText(watermarkText, x, y);
          }
        }
        ctx.restore();

        // 3. Stempel badge pengaman resmi di sudut kanan bawah
        ctx.save();
        const stampW = Math.max(220, canvas.width * 0.28);
        const stampH = Math.max(45, canvas.height * 0.07);
        const stampX = canvas.width - stampW - 20;
        const stampY = canvas.height - stampH - 20;

        ctx.fillStyle = "rgba(10, 20, 14, 0.85)";
        ctx.strokeStyle = "rgba(245, 179, 1, 0.9)";
        ctx.lineWidth = 3;
        ctx.fillRect(stampX, stampY, stampW, stampH);
        ctx.strokeRect(stampX, stampY, stampW, stampH);

        ctx.fillStyle = "#F5B301";
        ctx.font = `bold ${Math.max(12, Math.floor(stampH * 0.36))}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("UNFORESEEN STUDIO • DRAFT", stampX + stampW / 2, stampY + stampH * 0.45);

        ctx.fillStyle = "#ffffff";
        ctx.font = `${Math.max(9, Math.floor(stampH * 0.26))}px sans-serif`;
        ctx.fillText("LUNASI UNTUK UNDUH VERSI ASLI (NO WATERMARK)", stampX + stampW / 2, stampY + stampH * 0.8);
        ctx.restore();

        // 4. Download file hasil render watermark
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `DRAFT-WATERMARK-${title.replace(/[^a-zA-Z0-9]/g, "-")}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setDownloading(false);
      };

      img.onerror = () => {
        // Fallback jika CORS membatasi canvas
        const a = document.createElement("a");
        a.href = fullUrl;
        a.download = `DRAFT-${title}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setDownloading(false);
      };
    } catch {
      setDownloading(false);
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-black/90 group select-none ${className}`}>
      {/* Gambar Konten */}
      <img
        src={fullUrl}
        alt={alt}
        className="w-full h-full object-contain max-h-[500px] transition-transform duration-300 group-hover:scale-[1.01]"
        loading="lazy"
      />

      {/* ========================================================================= */}
      {/* 🛡️ LAPISAN AUTO-WATERMARK DI LAYAR (SEMI-TRANSPARENT REPEATED GRID)        */}
      {/* ========================================================================= */}
      <div 
        className="absolute inset-0 pointer-events-none flex flex-col justify-around overflow-hidden opacity-85 z-10"
        style={{
          background: "radial-gradient(circle, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
      >
        {/* Pattern Watermark Diagonal Miring */}
        <div className="absolute inset-0 flex flex-col justify-around -rotate-12 scale-125 opacity-40">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="flex justify-around text-white font-mono font-extrabold text-xs sm:text-sm tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            >
              <span>{watermarkText}</span>
              <span className="hidden sm:inline">{watermarkText}</span>
            </div>
          ))}
        </div>

        {/* Badge Watermark Tengah */}
        <div className="relative mx-auto py-1 px-4 rounded-full bg-black/75 border border-[#F5B301]/70 backdrop-blur-md shadow-2xl flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#F5B301]" />
          <span className="text-[11px] font-mono font-bold tracking-wider text-[#F5B301] uppercase">
            PROTECTED DRAFT PREVIEW
          </span>
        </div>
      </div>

      {/* Floating Action Bar (Zoom & Download Watermarked) */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsZoomed(true)}
          title="Perbesar Tampilan"
          className="p-2 rounded-xl bg-black/75 hover:bg-black text-white border border-white/20 backdrop-blur-md shadow-md hover:scale-105 transition-all cursor-pointer"
        >
          <Eye size={15} />
        </button>

        {allowDownload && (
          <button
            type="button"
            onClick={handleDownloadWatermarked}
            disabled={downloading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5B301] hover:bg-[#ffc629] text-[#122418] text-xs font-bold shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
          >
            {downloading ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Download size={13} />
            )}
            <span>Unduh Draft (Watermark)</span>
          </button>
        )}
      </div>

      {/* Modal Zoom Preview */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/20">
            <img src={fullUrl} alt={alt} className="w-full h-full object-contain max-h-[85vh]" />
            <div className="absolute inset-0 pointer-events-none -rotate-12 flex flex-col justify-around opacity-30 text-white font-mono font-bold text-lg text-center">
              {[...Array(5)].map((_, i) => (
                <div key={i}>{watermarkText}</div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsZoomed(false)}
              className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/80 text-white flex items-center justify-center border border-white/20 text-sm font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
