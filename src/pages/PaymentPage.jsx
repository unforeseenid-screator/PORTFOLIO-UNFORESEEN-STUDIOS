import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ShieldCheck, 
  Download, 
  Send, 
  Smartphone, 
  Check
} from "lucide-react";
import { toast } from "sonner";
import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";
import Nav from "@/components/portfolio/Nav";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_QRIS_URL = "/api/files/ALIF-portfolio/uploads/b4d71c70-14f0-48f0-be40-249c60ed0441.webp";

export default function PaymentPage() {
  const { data, waLink, mediaUrl } = useSite();
  const { t } = useLanguage();
  const [downloading, setDownloading] = useState(false);

  const agency = data?.agency || {};
  const agencyName = data?.navbar?.brand_name || agency.name || "UnForeSeen Studio";
  const payment = data?.payment || {};

  const qrisImageSrc = (payment.qris_image && mediaUrl(payment.qris_image)) 
    || (agency.qris_image && mediaUrl(agency.qris_image)) 
    || DEFAULT_QRIS_URL;

  const merchantName = payment.merchant_name || agency.name || "UNFORESEEN STUDIO";
  const accountName = payment.account_name || "";
  const city = payment.city || "INDONESIA";
  const nmid = payment.nmid || "ID102029384756";
  const pageBadge = payment.badge || t("pay.badge", "OFFICIAL PAYMENT & CREATOR APPRECIATION");
  const pageTitle = payment.title || t("pay.title", "Official QRIS Payment & Support");
  const pageSubtitle = payment.subtitle || t("pay.subtitle", "Scan the official QRIS code below using your preferred Mobile Banking or E-Wallet app for milestone invoices, initial deposit, or tip appreciation.");
  const supportedNotes = payment.notes || t("pay.supported", "Supports all Mobile Banking & E-Wallets.");
  const waConfirmText = payment.wa_confirm_text || "Halo UnForeSeen Studio, saya ingin konfirmasi pembayaran via QRIS. Terima kasih!";

  const handleDownloadQris = async () => {
    try {
      setDownloading(true);
      const res = await fetch(qrisImageSrc);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `QRIS-${merchantName.replace(/\s+/g, "_")}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      toast.success("Gambar QRIS berhasil diunduh!");
    } catch (e) {
      window.open(qrisImageSrc, "_blank");
      toast.info("Membuka gambar QRIS di tab baru");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] design-canvas-bg">
      <Seo
        title={`${pageTitle} — ${agencyName}`}
        siteName={agencyName}
        description={`Halaman resmi pembayaran QRIS Nasional & Donasi Apresiasi ${agencyName}. Mendukung seluruh M-Banking dan E-Wallet resmi di Indonesia.`}
      />
      <div className="grain" />
      <ScrollProgressBar />
      <Nav />

      {/* Ambient Orbs */}
      <div className="design-blur-orb top-20 left-1/2 -translate-x-1/2 h-[500px] w-[500px] bg-emerald-500/8 -z-10" />
      <div className="design-blur-orb top-96 right-10 h-[420px] w-[420px] bg-[#F5B301]/8 -z-10" />

      <main className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8 lg:px-12 w-full max-w-[1700px] mx-auto text-center relative z-10 flex flex-col items-center">
        
        {/* Breadcrumb Back Link */}
        <div className="w-full flex items-center justify-between mb-8 max-w-4xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D4A2F] hover:underline"
          >
            <ArrowLeft size={16} />
            <span>{t("common.back_home", "Back to Home")}</span>
          </Link>
          <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            QRIS Standar Nasional
          </span>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1D4A2F]/20 bg-[#1D4A2F]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1D4A2F] shadow-xs mb-4">
            <ShieldCheck size={15} className="text-[#1D4A2F]" />
            <span>{pageBadge}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#18181B]">
            {pageTitle}
          </h1>

          <p className="mt-3.5 text-xs sm:text-sm text-stone-600 max-w-lg mx-auto leading-relaxed">
            {pageSubtitle}
          </p>
        </div>

        {/* QRIS OFFICIAL CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md mx-auto mb-10"
        >
          <div className="relative bg-white/70 backdrop-blur-2xl border-2 border-[#1D4A2F]/20 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col items-center text-center overflow-hidden">
            
            {/* Top QRIS Banner */}
            <div className="w-full flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg tracking-widest text-red-600">
                  QRIS
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-100 border border-red-300 text-red-700">
                  ASPI
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold text-stone-500">
                NMID: {nmid}
              </span>
            </div>

            {/* Merchant Identity */}
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#18181B] tracking-tight">
              {merchantName}
            </h2>
            <p className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-0.5">
              A.N {accountName} • {city}
            </p>

            {/* QR Image Box */}
            <div className="my-5 p-3 sm:p-4 bg-white rounded-2xl border border-stone-200 shadow-sm relative group max-w-[280px] w-full">
              <img
                src={qrisImageSrc}
                alt={`QRIS ${merchantName}`}
                className="w-full aspect-square object-contain mx-auto transition-transform duration-300 group-hover:scale-102"
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_QRIS_URL;
                }}
              />
            </div>

            {/* Supported Banks & E-Wallets */}
            <div className="w-full text-center px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-600 leading-snug">
              {supportedNotes}
            </div>

            {/* Action Buttons */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-stone-200">
              <button
                type="button"
                onClick={handleDownloadQris}
                disabled={downloading}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-[#18181B] font-bold text-xs transition-colors shadow-xs cursor-pointer"
              >
                <Download size={14} className="text-[#1D4A2F]" />
                <span>{downloading ? "..." : t("pay.download", "Download QRIS Image")}</span>
              </button>

              <a
                href={waLink(waConfirmText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#F5B301] hover:bg-[#ffc629] text-[#122418] font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                <Send size={14} />
                <span>{t("pay.confirm_wa", "Confirm Payment via WhatsApp")}</span>
              </a>
            </div>

          </div>
        </motion.div>

        {/* PANDUAN CARA PEMBAYARAN 3 LANGKAH */}
        <div className="w-full max-w-2xl mx-auto rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl p-6 sm:p-8 shadow-md mb-10 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4A2F] uppercase tracking-wider mb-2">
            <Smartphone size={14} />
            <span>{t("pay.badge", "OFFICIAL PAYMENT")}</span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181B] mb-6">
            {t("pay.subtitle", "3 Practical Steps for QRIS Payment")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            
            {/* Step 1 */}
            <div className="p-4 rounded-2xl bg-white/70 border border-stone-200/80 shadow-xs flex flex-col items-center">
              <div className="h-8 w-8 rounded-full bg-[#1D4A2F] text-[#F5B301] font-extrabold text-sm flex items-center justify-center mb-2">
                1
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#18181B]">{t("pay.step_1", "1. Open Banking / E-Wallet app")}</h4>
              <p className="text-[11px] text-stone-600 mt-1 leading-relaxed">
                BCA, Mandiri, BRI, BNI, GoPay, OVO, DANA, ShopeePay.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-2xl bg-white/70 border border-stone-200/80 shadow-xs flex flex-col items-center">
              <div className="h-8 w-8 rounded-full bg-[#1D4A2F] text-[#F5B301] font-extrabold text-sm flex items-center justify-center mb-2">
                2
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#18181B]">{t("pay.step_2", "2. Scan or upload downloaded QRIS")}</h4>
              <p className="text-[11px] text-stone-600 mt-1 leading-relaxed">
                {t("pay.step_3", "3. Enter nominal amount & confirm transfer")}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-2xl bg-white/70 border border-stone-200/80 shadow-xs flex flex-col items-center">
              <div className="h-8 w-8 rounded-full bg-[#1D4A2F] text-[#F5B301] font-extrabold text-sm flex items-center justify-center mb-2">
                3
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#18181B]">{t("pay.step_4", "4. Send proof to WhatsApp for verification")}</h4>
              <p className="text-[11px] text-stone-600 mt-1 leading-relaxed">
                {t("contact.chat_wa", "Chat via WhatsApp")}
              </p>
            </div>

          </div>
        </div>

        {/* Security and Guarantee Badge */}
        <div className="max-w-md mx-auto text-center border-t border-stone-200 pt-6 text-xs text-stone-500 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-[#1D4A2F] font-bold">
            <ShieldCheck size={16} />
            <span>QRIS Resmi Terdaftar Bank Indonesia &amp; ASPI</span>
          </div>
          <p className="leading-relaxed">
            Seluruh transaksi hanya dilakukan melalui atas nama <strong>{merchantName}</strong>. Transaksi aman, instan, dan terverifikasi secara real-time.
          </p>
        </div>

      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
