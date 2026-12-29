import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { 
  QrCode, 
  Save, 
  ShieldCheck, 
  Sparkles, 
  Loader2, 
  Download, 
  Copy, 
  Check, 
  Send,
  Building2,
  FileCheck,
  RotateCcw
} from "lucide-react";
import { adminHttp } from "@/pages/Admin";
import { API, useSite } from "@/context/SiteContext";
import MediaPickerModal from "@/components/admin/MediaPickerModal";

const inputCls =
  "w-full rounded-xl border border-[#1D4A2F]/20 dark:border-[#F5B301]/20 bg-white dark:bg-[#0E1812] px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#F5B301] focus:ring-2 focus:ring-[#F5B301]/20";

const Field = ({ label, helper, children }) => (
  <label className="block">
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-xs font-semibold text-[#1A221E] dark:text-[#F4F6F4]">
        {label}
      </span>
      {helper && (
        <span className="text-[11px] text-[#5F7067] dark:text-[#7C9487]">
          {helper}
        </span>
      )}
    </div>
    {children}
  </label>
);

const DEFAULT_PAYMENT = {
  qris_image: "https://api.qrserver.com/v1/create-qr-code/?size=350x350&data=https://unforeseen.agency/pay&format=svg",
  merchant_name: "UNFORESEEN STUDIO",
  account_name: "UNFORESEEN",
  city: "INDONESIA",
  nmid: "ID102029384756",
  badge: "PEMBAYARAN RESMI QRIS NASIONAL & SUPPORT",
  title: "Pusat Pembayaran & Support QRIS",
  subtitle: "Scan kode QRIS resmi di bawah ini menggunakan aplikasi M-Banking atau E-Wallet pilihan Anda untuk pelunasan proyek, DP invoice, atau memberikan tip apresiasi.",
  notes: "Mendukung seluruh M-Banking (BCA, Mandiri, BRI, BNI, CIMB, Permata, Jago) & E-Wallet (GoPay, OVO, DANA, ShopeePay, LinkAja).",
  wa_confirm_text: "Halo UnForeSeen Studio, saya ingin konfirmasi bahwa saya telah melakukan transaksi via QRIS. Berikut saya lampirkan bukti pembayaran/struk transfer. Terima kasih!"
};

export default function PaymentConfigTab({ payment = {}, onSaved, registerSaveAction }) {
  const { mediaUrl } = useSite();
  const [form, setForm] = useState({
    ...DEFAULT_PAYMENT,
    ...(payment || {})
  });
  const [saving, setSaving] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current && payment && Object.keys(payment).length > 0) {
      isInitializedRef.current = true;
      setForm((prev) => ({
        ...prev,
        ...payment
      }));
    }
  }, [payment]);

  const handleUpload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", f);
      const res = await adminHttp.post(`${API}/upload`, fd);
      setForm((prev) => ({ ...prev, qris_image: res.data.url }));
      toast.success("Foto QRIS berhasil diunggah");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Gagal mengunggah foto QRIS");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminHttp.put(`${API}/payment`, form);
      toast.success("Pengaturan Pembayaran & Foto QRIS berhasil disimpan!");
      isInitializedRef.current = false;
      if (onSaved) onSaved();
    } catch (err) {
      toast.error("Gagal menyimpan data pembayaran");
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

  const handleReset = () => {
    if (window.confirm("Kembalikan pengaturan pembayaran ke nilai default?")) {
      setForm(DEFAULT_PAYMENT);
    }
  };

  const previewImage = form.qris_image 
    ? mediaUrl(form.qris_image) 
    : DEFAULT_PAYMENT.qris_image;

  return (
    <div className="space-y-8">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-white/90 dark:bg-[#14221A]/90 p-5 shadow-sm backdrop-blur-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#1A221E] dark:text-[#F4F6F4]">
              Pengaturan Pembayaran QRIS &amp; Support
            </h2>
            <span className="rounded-full bg-[#2BB36A]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2BB36A] dark:text-[#4ADE80]">
              QRIS Only
            </span>
          </div>
          <p className="text-xs text-[#5F7067] dark:text-[#7C9487]">
            Unggah foto barcode QRIS studio, ubah nama merchant, nomor NMID, dan teks panduan pembayaran.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-[#173824] px-3.5 py-2.5 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5 transition-colors"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#1D4A2F] shadow-md hover:scale-105 transition-all disabled:opacity-60"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            <span>Simpan QRIS</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: 7 Cols */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Box 1: Foto Barcode QRIS */}
          <div className="rounded-3xl border border-stone-200 dark:border-[#173824] bg-white dark:bg-[#091B11] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-stone-100 dark:border-[#142E1F] pb-3">
              <QrCode size={18} className="text-[#F5B301]" />
              <h3 className="font-display text-sm sm:text-base font-bold text-[#1A221E] dark:text-white">
                Foto / Gambar Barcode QRIS
              </h3>
            </div>

            <Field label="URL atau Path Gambar QRIS" helper="Bisa upload file PNG/JPG/SVG atau link eksternal">
              <div className="flex flex-wrap sm:flex-nowrap gap-2">
                <input
                  type="text"
                  value={form.qris_image || ""}
                  onChange={(e) => setForm({ ...form, qris_image: e.target.value })}
                  placeholder="https://... atau /uploads/qris.png"
                  className={inputCls}
                />
                
                <button
                  type="button"
                  onClick={() => setIsPickerOpen(true)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 dark:border-[#173824] bg-stone-50 dark:bg-[#0E1812] text-xs font-semibold text-[#1A221E] dark:text-white hover:border-[#F5B301] transition-colors cursor-pointer"
                >
                  <FileCheck size={14} className="text-[#F5B301]" />
                  <span>Media Library</span>
                </button>

                <label className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1D4A2F] dark:bg-[#F5B301] text-xs font-bold text-white dark:text-[#07150E] hover:scale-105 transition-transform cursor-pointer shadow-sm">
                  {uploading ? <Loader2 size={14} className="animate-spin" /> : <QrCode size={14} />}
                  <span>Upload Foto</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                </label>
              </div>
            </Field>

            <MediaPickerModal
              isOpen={isPickerOpen}
              onClose={() => setIsPickerOpen(false)}
              onSelect={(url) => setForm((prev) => ({ ...prev, qris_image: url }))}
              accept="image/*"
              currentValue={form.qris_image}
            />
          </div>

          {/* Box 2: Identitas Merchant & QRIS Data */}
          <div className="rounded-3xl border border-stone-200 dark:border-[#173824] bg-white dark:bg-[#091B11] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-stone-100 dark:border-[#142E1F] pb-3">
              <Building2 size={18} className="text-[#F5B301]" />
              <h3 className="font-display text-sm sm:text-base font-bold text-[#1A221E] dark:text-white">
                Identitas Merchant &amp; Legalitas QRIS
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Nama Merchant">
                <input
                  type="text"
                  value={form.merchant_name || ""}
                  onChange={(e) => setForm({ ...form, merchant_name: e.target.value })}
                  placeholder="UNFORESEEN STUDIO"
                  className={inputCls}
                />
              </Field>

              <Field label="Atas Nama Pemilik / Rekening">
                <input
                  type="text"
                  value={form.account_name || ""}
                  onChange={(e) => setForm({ ...form, account_name: e.target.value })}
                  placeholder="UnForeSeen Studio"
                  className={inputCls}
                />
              </Field>

              <Field label="Nomor NMID QRIS">
                <input
                  type="text"
                  value={form.nmid || ""}
                  onChange={(e) => setForm({ ...form, nmid: e.target.value })}
                  placeholder="ID102029384756"
                  className={inputCls}
                />
              </Field>

              <Field label="Kota / Domisili Merchant">
                <input
                  type="text"
                  value={form.city || ""}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="indonesia"
                  className={inputCls}
                />
              </Field>
            </div>
          </div>

          {/* Box 3: Konten Teks Halaman & WhatsApp Template */}
          <div className="rounded-3xl border border-stone-200 dark:border-[#173824] bg-white dark:bg-[#091B11] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-stone-100 dark:border-[#142E1F] pb-3">
              <Sparkles size={18} className="text-[#F5B301]" />
              <h3 className="font-display text-sm sm:text-base font-bold text-[#1A221E] dark:text-white">
                Teks Halaman &amp; Template WhatsApp
              </h3>
            </div>

            <Field label="Badge Header Halaman">
              <input
                type="text"
                value={form.badge || ""}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field label="Judul Utama Halaman">
              <input
                type="text"
                value={form.title || ""}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field label="Deskripsi / Subtitle Halaman">
              <textarea
                rows={2}
                value={form.subtitle || ""}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field label="Catatan Aplikasi yang Didukung">
              <textarea
                rows={2}
                value={form.notes || ""}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field label="Pesan Template Konfirmasi WhatsApp" helper="Pesan otomatis ketika klien mengklik tombol Kirim Bukti via WA">
              <textarea
                rows={3}
                value={form.wa_confirm_text || ""}
                onChange={(e) => setForm({ ...form, wa_confirm_text: e.target.value })}
                className={inputCls}
              />
            </Field>
          </div>

        </div>

        {/* Right Preview: 5 Cols */}
        <div className="lg:col-span-5 sticky top-24 space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#1D4A2F] dark:text-[#F5B301]">
              Live Preview Kartu QRIS
            </span>
            <span className="text-[10px] text-stone-500">
              Tampilan persis di halaman pembayaran
            </span>
          </div>

          {/* QRIS Frame Box Card (Simulasi Tampilan User) */}
          <div className="p-6 bg-white rounded-3xl border-2 border-stone-800 text-black shadow-2xl w-full mx-auto flex flex-col items-center text-center">
            {/* Top QRIS Header */}
            <div className="w-full flex items-center justify-between border-b-2 border-stone-200 pb-2 mb-3">
              <span className="font-black text-sm tracking-wider text-red-600">QRIS</span>
              <span className="text-[10px] font-mono text-stone-500">NMID: {form.nmid || "ID102029384756"}</span>
            </div>

            <h3 className="font-extrabold text-base text-stone-900 tracking-tight">
              {form.merchant_name || "UNFORESEEN STUDIO"}
            </h3>
            <p className="text-[10px] text-stone-500 uppercase font-mono mt-0.5">
              A.N {form.account_name || "ALIF HAMDALAH"} • {form.city || "KOTA SURABAYA"}
            </p>

            {/* QR Image Frame */}
            <div className="my-4 p-3 bg-stone-50 rounded-2xl border border-stone-300 relative max-w-[260px] w-full">
              <img
                src={previewImage}
                alt={form.merchant_name || "QRIS"}
                className="w-full aspect-square object-contain mx-auto"
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_PAYMENT.qris_image;
                }}
              />
            </div>

            <p className="text-[10px] text-stone-600 font-medium leading-tight">
              {form.notes || "Mendukung: BCA, Mandiri, BRI, BNI, GoPay, OVO, DANA, ShopeePay"}
            </p>

            <div className="mt-4 pt-3 border-t border-stone-200 w-full flex items-center justify-center gap-1 text-[10px] text-stone-500 font-semibold">
              <ShieldCheck size={13} className="text-[#2BB36A]" />
              <span>QRIS Standar Pembayaran Nasional (ASPI / Bank Indonesia)</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-300">
            <p className="font-semibold mb-1">💡 Tips Foto QRIS:</p>
            <p className="text-[11px] leading-relaxed">
              Pastikan foto barcode QRIS memiliki kontras tinggi dan pencahayaan jelas agar mudah di-scan oleh kamera smartphone klien.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
