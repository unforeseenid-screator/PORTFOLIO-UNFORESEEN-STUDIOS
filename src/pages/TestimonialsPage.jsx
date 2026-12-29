import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  Quote, 
  ArrowLeft, 
  Send, 
  MessageSquareHeart, 
  Sparkles, 
  ShieldCheck, 
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";
import Nav from "@/components/portfolio/Nav";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const Stars = ({ rating = 5, size = 18 }) => (
  <div className="flex gap-1" data-testid="testimonial-rating-star">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={size}
        className={i <= rating ? "fill-[#F5B301] text-[#F5B301]" : "text-stone-300"}
      />
    ))}
  </div>
);

export default function TestimonialsPage() {
  const { data, mediaUrl, waLink } = useSite();
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = data?.testimonials || [];
  const clients = data?.clients || [];
  const agency = data?.agency || {};
  const agencyName = agency.name || "UnForeSeen Studio";

  // Compute average rating
  const avgRating = testimonials.length
    ? (testimonials.reduce((acc, cur) => acc + (Number(cur.rating) || 5), 0) / testimonials.length).toFixed(1)
    : "5.0";

  // Auto-swipe timer for featured testimonials
  useEffect(() => {
    if (!isAutoPlaying || testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const activeTestimonial = testimonials[currentSlide] || testimonials[0];

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] design-canvas-bg">
      <Seo
        title={`${t("testi.badge", "Verified Client Reviews")} — ${agencyName}`}
        siteName={agencyName}
        description={`Kumpulan testimoni, pengalaman, dan ulasan kepuasan klien atas pengerjaan Brand Identity, Wireframe Design, dan Video Motion oleh ${agencyName}.`}
      />
      <div className="grain" />
      <ScrollProgressBar />
      <Nav />

      {/* Ambient Glow Orbs */}
      <div className="design-blur-orb top-20 left-1/4 h-[480px] w-[480px] bg-emerald-500/8 -z-10" />
      <div className="design-blur-orb top-96 right-10 h-[420px] w-[420px] bg-[#F5B301]/8 -z-10" />

      <main className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8 lg:px-12 w-full max-w-[1700px] mx-auto relative z-10">
        
        {/* Breadcrumb & Back Link */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1D4A2F] hover:underline"
          >
            <ArrowLeft size={16} />
            <span>{t("common.back_home", "Back to Home")}</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1D4A2F]/20 bg-[#1D4A2F]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1D4A2F] shadow-xs mb-4">
            <MessageSquareHeart size={14} className="text-[#1D4A2F]" />
            <span>{t("testi.badge", "Verified Client Reviews")}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#18181B]">
            {t("testi.title", "What Clients Say About")} <span className="gradient-green-text">{agencyName}</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
            {t("testi.desc", "Real stories and verified experiences from business partners, startups, and enterprises scaling their visual presence with UnForeSeen Studio.")}
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto text-center">
            <div className="p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#1D4A2F]">
                <Star size={22} className="text-[#F5B301] fill-[#F5B301] shrink-0" />
                <span>{avgRating}</span>
                <span className="text-sm font-bold text-stone-500">/ 5.0</span>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-600 mt-1.5 font-semibold">
                {t("testi.satisfaction", "Satisfaction Score")}
              </p>
            </div>

            <div className="p-3 text-center">
              <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#1D4A2F] block">
                {testimonials.length}+
              </span>
              <p className="text-[11px] sm:text-xs text-stone-600 mt-1.5 font-semibold">
                {t("testi.all_reviews", "All Client Testimonials")}
              </p>
            </div>

            <div className="p-3 text-center">
              <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#1D4A2F] block">
                100%
              </span>
              <p className="text-[11px] sm:text-xs text-stone-600 mt-1.5 font-semibold">
                Tepat Waktu
              </p>
            </div>
          </div>
        </div>

        {/* CLIENT LOGOS SHOWCASE */}
        {clients.length > 0 && (
          <div className="mb-16 py-8 px-4 sm:px-8 bg-white/50 backdrop-blur-2xl border border-white/80 shadow-md rounded-3xl max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#1D4A2F] font-bold mb-2">
                <Sparkles size={13} />
                <span>Klien &amp; Brand Terpercaya</span>
              </span>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Koleksi brand yang telah mempercayakan identitas visual dan kampanye komersial mereka kepada kami.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-10">
              {clients.map((client, idx) => (
                <div
                  key={client.id || idx}
                  className="group flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1.5"
                >
                  <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full overflow-hidden flex items-center justify-center bg-white border border-stone-200/80 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300 p-3.5 aspect-square">
                    {client.logo && mediaUrl(client.logo) ? (
                      <img
                        src={mediaUrl(client.logo)}
                        alt={client.name}
                        className="h-full w-full object-contain rounded-full"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-full w-full rounded-full grid place-items-center bg-[#1D4A2F] text-[#F5B301] font-black text-lg sm:text-xl">
                        {(client.name || "C")[0]}
                      </div>
                    )}
                  </div>

                  <h5 className="font-display text-xs font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors mt-3 truncate max-w-[110px]">
                    {client.name}
                  </h5>
                  {client.category && (
                    <p className="text-[10px] text-stone-500 truncate max-w-[110px] mt-0.5">
                      {client.category}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AUTO-SWIPING FEATURED TESTIMONIAL SLIDER */}
        {testimonials.length > 0 && activeTestimonial && (
          <div 
            className="mb-16 relative overflow-hidden rounded-3xl border border-[#1D4A2F]/20 bg-gradient-to-br from-[#123320] via-[#1D4A2F] to-[#0D2416] text-white p-6 sm:p-8 md:p-10 shadow-xl max-w-3xl mx-auto"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <Quote className="absolute -bottom-6 -right-6 text-white/5 h-48 w-48 pointer-events-none rotate-12" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B301]/20 border border-[#F5B301]/40 px-3.5 py-1 text-[11px] font-bold text-[#F5B301] mb-5 backdrop-blur-md">
                <Sparkles size={13} />
                <span>Ulasan Pilihan Mitra Klien</span>
              </div>

              <div className="mb-4">
                <Stars rating={activeTestimonial.rating || 5} size={20} />
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={currentSlide}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="font-display text-sm sm:text-base md:text-lg italic text-white/95 max-w-2xl leading-relaxed mb-6 font-normal"
                >
                  &ldquo;{activeTestimonial.text}&rdquo;
                </motion.p>
              </AnimatePresence>

              <div className="flex items-center gap-3.5 mt-2">
                <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full overflow-hidden border-2 border-[#F5B301] shadow-md bg-white">
                  {activeTestimonial.avatar && mediaUrl(activeTestimonial.avatar) ? (
                    <img
                      src={mediaUrl(activeTestimonial.avatar)}
                      alt={activeTestimonial.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full grid place-items-center bg-[#1D4A2F] text-[#F5B301] font-bold">
                      {(activeTestimonial.name || "A")[0]}
                    </div>
                  )}
                </div>

                <div className="text-left">
                  <h4 className="font-display text-sm sm:text-base font-bold text-white">
                    {activeTestimonial.name}
                  </h4>
                  <p className="text-xs text-white/80">
                    {activeTestimonial.role}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Testimoni Sebelumnya"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-[#F5B301] hover:text-[#122418] transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex items-center gap-1.5">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        currentSlide === idx ? "w-6 bg-[#F5B301]" : "w-2 bg-white/30"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Testimoni Berikutnya"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-[#F5B301] hover:text-[#122418] transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GRID OF ALL TESTIMONIALS */}
        <div className="mb-16">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#18181B] mb-8 text-center">
            Semua Ulasan &amp; Pengalaman Klien
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((item, index) => (
              <div
                key={item.id || index}
                className="group flex flex-col justify-between rounded-3xl border border-white/80 bg-white/50 backdrop-blur-2xl p-6 shadow-md hover:shadow-xl hover:border-[#1D4A2F]/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Stars rating={item.rating || 5} size={15} />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#1D4A2F] px-2.5 py-0.5 rounded-full bg-[#1D4A2F]/10 border border-[#1D4A2F]/20 font-bold">
                      Verified Client
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 italic leading-relaxed mb-6">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200/80 flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full overflow-hidden border border-[#1D4A2F]/30 shadow-xs bg-stone-100 shrink-0">
                    {item.avatar && mediaUrl(item.avatar) ? (
                      <img
                        src={mediaUrl(item.avatar)}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-full w-full grid place-items-center bg-[#1D4A2F] text-[#F5B301] font-bold text-sm">
                        {(item.name || "A")[0]}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="font-display text-sm font-bold text-[#18181B] truncate">
                        {item.name}
                      </h5>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-stone-400 hover:text-[#1D4A2F] transition-colors p-0.5"
                          title="Buka Website Klien"
                        >
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] text-stone-500 truncate">
                      {item.role}{item.company ? ` • ${item.company}` : ""}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA BANNER */}
        <div className="rounded-3xl p-8 sm:p-12 text-center bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#275E3E] text-white shadow-xl relative overflow-hidden max-w-4xl mx-auto">
          <div className="relative z-10 max-w-2xl mx-auto">
            <ShieldCheck size={36} className="mx-auto text-[#F5B301] mb-3" />
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {t("testi.cta_title", "Ready for High-Converting Visuals?")}
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-white/85 leading-relaxed">
              {t("testi.cta_desc", "Join dozens of satisfied brands who transformed their digital presence.")}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waLink("Halo UnForeSeen Studio, saya membaca ulasan klien dan ingin segera memulai proyek bersama")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5B301] hover:bg-[#ffc629] px-6 py-3 text-xs sm:text-sm font-bold text-[#122418] hover:scale-105 transition-transform shadow-md cursor-pointer"
              >
                <Send size={15} />
                <span>{t("contact.chat_wa", "Chat via WhatsApp")}</span>
              </a>

              <Link
                to="/layanan"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                <span>{t("previews.services_cta", "View Packages & Pricing")} →</span>
              </Link>
            </div>
          </div>
        </div>

      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
