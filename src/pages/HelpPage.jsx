import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  HelpCircle, 
  ChevronDown, 
  Send, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles,
  Search
} from "lucide-react";
import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";
import Nav from "@/components/portfolio/Nav";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const COMPREHENSIVE_FAQS = [
  {
    category: "Layanan & Desain",
    q: "Berapa lama estimasi waktu pengerjaan sebuah proyek desain?",
    a: "Durasi tergantung pada skala dan kompleksitas proyek. Desain Identitas Brand & Logo umumnya memakan waktu 7—14 hari kerja. Animasi Kinetik Video/Reels membutuhkan waktu 3—5 hari kerja. Sementara paket Enterprise Design System atau Wireframe berkisar antara 2—4 minggu."
  },
  {
    category: "Pembayaran & Keuangan",
    q: "Bagaimana sistem pembayaran dan termin proyek di UnForeSeen Studio?",
    a: "Kami menerapkan sistem pembayaran bertahap standar industri: Uang Muka (Down Payment) 50% sebelum riset & pengerjaan dimulai, dan pelunasan sisa 50% setelah konsep final disetujui sebelum penyerahan master file beresolusi tinggi. Kami juga menerima pembayaran via QRIS resmi."
  },
  {
    category: "Layanan & Desain",
    q: "Berapa kali batas revisi yang diberikan untuk setiap proyek?",
    a: "Setiap proyek standar mencakup 2 hingga 3 putaran revisi terarah (major feedback rounds) untuk memastikan hasil akhir selaras sempurna dengan tujuan bisnis Anda. Untuk klien Program Retainer Bulanan, revisi diberikan tanpa batasan kuota selama periode kontrak berjalan."
  },
  {
    category: "Komunitas Kreatif",
    q: "Apakah bergabung dengan komunitas UnForeSeen berbayar?",
    a: "Tidak! Keanggotaan komunitas 100% GRATIS dan terbuka bagi seluruh praktisi kreatif, desainer, fotografer, videografer, serta pemilik brand yang ingin bertumbuh bersama."
  },
  {
    category: "Komunitas Kreatif",
    q: "Bagaimana cara bergabung ke Discord dan TikTok komunitas?",
    a: "Cukup buka halaman Komunitas (/komunitas) lalu klik tombol 'Gabung Discord Server' atau 'Follow TikTok @unforeseen'. Anda akan langsung diarahkan ke server komunitas dan channel video edukasi kami."
  },
  {
    category: "Aset & Hak Cipta",
    q: "Format berkas apa saja yang akan diserahkan setelah proyek selesai?",
    a: "Anda akan menerima seluruh Master File berstandar industri dengan resolusi tak terbatas: berkas vektor asli (.AI, .SVG, .EPS), berkas prototipe interaktif (.FIG), berkas aset raster (.PSD, .PNG transparan 300DPI), serta berkas video (.MP4 ProRes / 4K 60fps) dan Pedoman Identitas Merek (Brand Guidelines PDF)."
  },
  {
    category: "Aset & Hak Cipta",
    q: "Apakah hak cipta desain menjadi milik saya sepenuhnya?",
    a: "Ya, 100%. Setelah pelunasan selesai, seluruh hak kepemilikan komersial (commercial copyright) secara hukum dialihkan sepenuhnya kepada Anda sebagai klien tanpa royalti tersembunyi."
  },
  {
    category: "Proses & Komunikasi",
    q: "Bagaimana alur komunikasi selama proyek berjalan?",
    a: "Seluruh komunikasi dilakukan secara transparan melalui grup WhatsApp terdedikasi atau Slack bersama Tim langsung, lengkap dengan laporan progres berkala di setiap tahap metodologi."
  },
  {
    category: "Komunitas Kreatif",
    q: "Bagaimana cara mengakses info detail brand yang mendukung komunitas?",
    a: "Pada halaman Komunitas di bagian 'Didukung oleh Brand', klik tombol 'Info Brand' pada kartu brand (Adobe, Sony, DJI, dll) untuk melihat profil lengkap, spesifikasi alat, dan link langsung menuju website resmi masing-masing brand."
  },
  {
    category: "Komunitas Kreatif",
    q: "Di mana kegiatan dan sharing session komunitas diadakan?",
    a: "Kegiatan rutin berlangsung secara daring di Discord & Google Meet setiap pekan, serta gathering tatap muka berkala / workshop bersama para mitra brand pendukung."
  },
  {
    category: "Foto & Video",
    q: "Apakah sesi foto komersial sudah termasuk talent/model dan studio?",
    a: "Untuk paket Ultimate & Commercial Bundle, sewa studio dan koordinasi talent/model dasar sudah termasuk dalam penawaran. Untuk paket custom, kami dapat menyediakan opsi talent kurasi profesional sesuai target demografi brand Anda."
  },
  {
    category: "Layanan & Desain",
    q: "Apa keuntungan mengambil paket Studio Bundle dibandingkan pesan terpisah?",
    a: "Paket Bundle (Creative Design + Foto Studio + Video Drone) memberikan efisiensi biaya hingga 30% lebih hemat, keselarasan visual (tone & mood) yang 100% konsisten di semua channel promosi, serta penanganan satu pintu tanpa repot koordinasi vendor terpisah."
  },
  {
    category: "Proses & Komunikasi",
    q: "Bagaimana jika saya belum memiliki konsep atau brief desain yang matang?",
    a: "Jangan khawatir! Tim kami menyediakan sesi Discovery & Moodboarding gratis untuk membantu memetakan arah visual, target audiens, dan referensi desain sebelum produksi resmi dimulai."
  }
];

export default function HelpPage() {
  const { data, waLink } = useSite();
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const agency = data?.agency || {};
  const agencyName = data?.navbar?.brand_name || agency.name || "UnForeSeen Studio";

  const helpData = data?.helpPage || {};
  const helpBadge = helpData.badge || t("help.badge", "Comprehensive FAQ & Studio Policies");
  const helpTitle = helpData.title || t("help.title", "How Can We Help You?");
  const helpDesc = helpData.desc || t("help.desc", "Find answers regarding design collaboration, payment terms, revision rounds, and commercial copyright ownership.");
  const faqsList = helpData.faqs?.length ? helpData.faqs : COMPREHENSIVE_FAQS;

  const filteredFaqs = faqsList.filter(
    (f) =>
      f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (f.category && f.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const isSearching = searchQuery.trim().length > 0;
  const displayedFaqs = isSearching || showAllFaqs ? filteredFaqs : filteredFaqs.slice(0, 10);
  const remainingCount = Math.max(0, filteredFaqs.length - 10);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] design-canvas-bg">
      <Seo
        title={`${t("help.title", "Help Center")} — ${agencyName}`}
        siteName={agencyName}
        description={`Pusat bantuan resmi ${agencyName}: Tanya jawab seputar alur kerja desain, estimasi waktu, garansi revisi, hak cipta, dan kontak support WhatsApp.`}
      />
      <div className="grain" />
      <ScrollProgressBar />
      <Nav />

      {/* Ambient Glow Orbs */}
      <div className="design-blur-orb top-20 left-1/2 -translate-x-1/2 h-[500px] w-[500px] bg-emerald-500/8 -z-10" />
      <div className="design-blur-orb top-96 right-10 h-[420px] w-[420px] bg-[#F5B301]/8 -z-10" />

      <main className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 w-full max-w-[1700px] mx-auto relative z-10">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D4A2F] hover:underline"
          >
            <ArrowLeft size={16} />
            <span>{t("common.back_home", "Back to Home")}</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1D4A2F]/20 bg-[#1D4A2F]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1D4A2F] shadow-xs mb-4">
            <HelpCircle size={14} className="text-[#1D4A2F]" />
            <span>{helpBadge}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#18181B]">
            {helpTitle}
          </h1>

          <p className="mt-3 text-sm text-stone-600 leading-relaxed">
            {helpDesc}
          </p>

          {/* Search Box */}
          <div className="mt-6 relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("help.search_placeholder", "Search topics (e.g. revisions, payments, copyright, files)...")}
              className="w-full rounded-full border border-stone-300 bg-white/80 backdrop-blur-md pl-11 pr-4 py-3 text-xs sm:text-sm text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:border-[#1D4A2F] focus:ring-1 focus:ring-[#1D4A2F] shadow-xs"
            />
          </div>
        </div>

        {/* Fast Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
          <a
            href={waLink("Halo UnForeSeen Studio, saya butuh konsultasi cepat terkait rencana proyek desain saya.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center p-6 rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl hover:border-[#1D4A2F]/40 shadow-md transition-all"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
              <MessageCircle size={22} />
            </div>
            <h3 className="font-display text-sm font-bold text-[#18181B]">Live Chat WhatsApp</h3>
            <p className="text-xs text-stone-600 mt-1">Konsultasi langsung bersama admin dalam hitungan menit.</p>
          </a>

          <Link
            to="/layanan"
            className="group flex flex-col items-center text-center p-6 rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl hover:border-[#1D4A2F]/40 shadow-md transition-all"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#D49B00]/10 text-[#D49B00] mb-3 group-hover:scale-110 transition-transform">
              <Sparkles size={22} />
            </div>
            <h3 className="font-display text-sm font-bold text-[#18181B]">Paket &amp; Layanan</h3>
            <p className="text-xs text-stone-600 mt-1">Katalog paket Creative Design, Foto komersial &amp; Drone 4K.</p>
          </Link>

          <Link
            to="/testimoni"
            className="group flex flex-col items-center text-center p-6 rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl hover:border-[#1D4A2F]/40 shadow-md transition-all"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/10 text-blue-600 mb-3 group-hover:scale-110 transition-transform">
              <ShieldCheck size={22} />
            </div>
            <h3 className="font-display text-sm font-bold text-[#18181B]">Ulasan &amp; Testimoni</h3>
            <p className="text-xs text-stone-600 mt-1">Baca rekam jejak kepuasan 100% dari para klien sebelumnya.</p>
          </Link>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-16 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
                Pertanyaan Yang Sering Diajukan (FAQ)
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {isSearching 
                  ? `Ditemukan ${filteredFaqs.length} pertanyaan yang cocok`
                  : `Menampilkan ${displayedFaqs.length} dari ${filteredFaqs.length} pertanyaan teratas`}
              </p>
            </div>

            {!isSearching && remainingCount > 0 && (
              <button
                type="button"
                onClick={() => setShowAllFaqs(!showAllFaqs)}
                className="self-start sm:self-auto text-xs font-bold text-[#1D4A2F] hover:underline flex items-center gap-1.5 py-1.5 px-3.5 rounded-full bg-white border border-stone-200 hover:border-[#1D4A2F]/40 transition-all shadow-xs"
              >
                <span>{showAllFaqs ? "Tampilkan 10 Pertanyaan Teratas" : `Lihat ${remainingCount} Pertanyaan Lainnya`}</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${showAllFaqs ? "rotate-180" : ""}`} />
              </button>
            )}
          </div>

          {displayedFaqs.length === 0 ? (
            <div className="text-center py-12 rounded-2xl border border-dashed border-stone-300 p-6 bg-white/50 backdrop-blur-md">
              <p className="text-sm text-stone-600">Tidak ada pertanyaan yang cocok dengan &ldquo;{searchQuery}&rdquo;</p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-3 text-xs font-bold text-[#1D4A2F] hover:underline cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            displayedFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/80 bg-white/60 backdrop-blur-xl overflow-hidden transition-all shadow-xs hover:border-[#1D4A2F]/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-start justify-between p-4 sm:p-5 text-left font-display text-sm sm:text-base font-bold text-[#18181B] hover:text-[#1D4A2F] transition-colors gap-3 cursor-pointer"
                  >
                    <div className="flex flex-col gap-1 pr-2">
                      {faq.category && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#1D4A2F]">
                          {faq.category}
                        </span>
                      )}
                      <span>{faq.q}</span>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-stone-400 transition-transform duration-300 mt-1 ${
                        isOpen ? "rotate-180 text-[#1D4A2F]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-200/60">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}

          {/* Bottom Expand Toggle Button */}
          {!isSearching && remainingCount > 0 && (
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAllFaqs(!showAllFaqs)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-stone-200 hover:border-[#1D4A2F]/40 text-xs sm:text-sm font-bold text-[#1D4A2F] hover:bg-stone-50 transition-all shadow-xs cursor-pointer"
              >
                <span>{showAllFaqs ? "Sembunyikan Sebagian (Kembali ke 10 Pertanyaan)" : `Tampilkan ${remainingCount} Pertanyaan Lainnya (Lengkap)`}</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${showAllFaqs ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>

        {/* Bottom Help Desk Banner */}
        <div className="rounded-3xl p-8 sm:p-10 text-center bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#275E3E] text-white shadow-xl max-w-4xl mx-auto">
          <Sparkles size={32} className="mx-auto text-[#F5B301] mb-2" />
          <h3 className="font-display text-xl sm:text-2xl font-bold">
            {t("help.contact_support", "Still have questions? Chat with our team anytime.")}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-lg mx-auto leading-relaxed">
            {t("help.desc", "Find answers regarding design collaboration, payment terms, revision rounds, and commercial copyright ownership.")}
          </p>
          <div className="mt-6">
            <a
              href={waLink("Halo UnForeSeen Studio, saya ingin berdiskusi mengenai proyek desain baru.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] px-6 py-3 text-xs sm:text-sm font-bold text-[#122418] hover:scale-105 transition-transform shadow-md"
            >
              <Send size={15} />
              <span>{t("contact.chat_wa", "Chat via WhatsApp")}</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
