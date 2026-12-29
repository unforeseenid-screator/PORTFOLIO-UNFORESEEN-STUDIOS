import { useState, useRef, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Images,
  Image as ImageIcon,
  ExternalLink,
  Layers
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_PORTFOLIO_CATEGORIES = [
  "Design Grafis",
  "Motion Grafis",
  "Editing Komersil",
  "Brand Identity",
  "Visual Event",
  "Illustration & Print",
  "Wireframe Design"
];

function CategorySliderRow({ category, items, mediaUrl, translateCategory, t, onSelectItem }) {
  const trackRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, didDrag: false });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = trackRef.current;
    if (!el) return;
    const onResize = () => updateScrollButtons();
    window.addEventListener("resize", onResize);
    const timer = setTimeout(updateScrollButtons, 150);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
    };
  }, [items, updateScrollButtons]);

  const slideBy = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 300);
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  const handleMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      didDrag: false
    };
  };

  const handleMouseMove = (e) => {
    const el = trackRef.current;
    if (!el || !dragState.current.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 6) {
      dragState.current.didDrag = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - walk * 1.15;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  const handleCardClick = (item) => {
    if (dragState.current.didDrag) {
      dragState.current.didDrag = false;
      return;
    }
    onSelectItem(item);
  };

  return (
    <div className="relative" data-testid={`portfolio-category-row-${category}`}>
      {/* Category Row Header with Slide Arrows */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-[#F5B301] to-[#1D4A2F] shrink-0" />
          <h3 className="font-display text-lg sm:text-2xl font-extrabold text-[#18181B] tracking-tight truncate">
            {translateCategory(category)}
          </h3>
          <span className="shrink-0 rounded-full border border-[#1D4A2F]/15 bg-[#1D4A2F]/8 px-2.5 py-0.5 text-[11px] font-mono-alt font-bold text-[#1D4A2F]">
            {t("portfolio.items_count", "{count} Projects").replace("{count}", items.length)}
          </span>
        </div>

        {/* Left / Right Slide Navigation Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => slideBy(-1)}
            disabled={!canScrollLeft}
            aria-label={t("portfolio.slide_prev", "Slide Left")}
            data-testid={`portfolio-slide-prev-${category}`}
            className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full border border-stone-200 bg-white text-[#18181B] shadow-xs transition-all hover:border-[#1D4A2F] hover:bg-[#1D4A2F] hover:text-white active:scale-95 disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#18181B] disabled:hover:border-stone-200 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => slideBy(1)}
            disabled={!canScrollRight}
            aria-label={t("portfolio.slide_next", "Slide Right")}
            data-testid={`portfolio-slide-next-${category}`}
            className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full border border-stone-200 bg-white text-[#18181B] shadow-xs transition-all hover:border-[#1D4A2F] hover:bg-[#1D4A2F] hover:text-white active:scale-95 disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#18181B] disabled:hover:border-stone-200 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Horizontal Slide Track */}
      {items.length > 0 ? (
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 pt-1 cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <div
              key={item.id ? `${item.id}-${idx}` : idx}
              data-testid="portfolio-card-item"
              onClick={() => handleCardClick(item)}
              className="w-[270px] sm:w-[320px] lg:w-[355px] shrink-0 snap-start column-card-design group relative flex flex-col justify-between items-center text-center overflow-hidden rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-[#1D4A2F]/40 transition-all duration-300 cursor-pointer select-none"
            >
              {/* Top gradient hairline */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#2B6846]" />

              {/* Top Media Thumbnail Container (Aspect 16/10) */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/40 border border-[#1D4A2F]/15 mb-4">
                {item.url && mediaUrl(item.url) ? (
                  <img
                    src={mediaUrl(item.url)}
                    alt={item.title}
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-black/40 text-stone-400 text-xs font-mono">
                    {item.title}
                  </div>
                )}

                {/* Video Play Badge */}
                {item.type === "video" && (
                  <div className="absolute inset-0 grid place-items-center bg-black/30 backdrop-blur-[1px]">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#F5B301] to-[#E5A100] text-[#1D4A2F] shadow-xl group-hover:scale-110 transition-transform">
                      <Play size={16} fill="currentColor" className="ml-0.5" />
                    </span>
                  </div>
                )}

                {/* Multi-Photo indicator */}
                {Array.isArray(item.images) && item.images.length > 0 && (
                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/75 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white border border-white/15">
                      <Images size={10} className="text-[#F5B301]" />
                      <span>{item.images.length}</span>
                    </span>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-3 inset-x-0 flex justify-center">
                  <span className="inline-block rounded-full bg-black/75 backdrop-blur-md px-3 py-0.5 text-[10px] font-mono-alt font-bold uppercase tracking-wider text-white border border-white/10 shadow-sm">
                    {translateCategory(item.category)}
                  </span>
                </div>
              </div>

              {/* Bottom Row: Title, Description & Action */}
              <div className="flex flex-col items-center justify-between text-center gap-2.5 w-full flex-1">
                <div className="w-full">
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#18181B] group-hover:text-[#1D4A2F] transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2 mt-1">
                    {item.description || translateCategory(item.category)}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-stone-200 bg-stone-100 backdrop-blur-md text-xs font-semibold text-[#18181B] group-hover:bg-[#1D4A2F] group-hover:text-white group-hover:border-[#1D4A2F] transition-all duration-300 shadow-xs">
                  <span>{t("portfolio.view_details", "View Project Details")}</span>
                  <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50/70 px-6 py-8 text-center flex flex-col items-center justify-center gap-2">
          <Layers size={22} className="text-[#1D4A2F]/45" />
          <p className="text-xs sm:text-sm font-medium text-stone-500">
            {t("portfolio.empty_category", "New works in this category are coming soon.")}
          </p>
        </div>
      )}
    </div>
  );
}

export default function Portfolio() {
  const { data, mediaUrl, waLink } = useSite();
  const { t, translateCategory } = useLanguage();
  const items = useMemo(() => data?.portfolio || [], [data?.portfolio]);
  const [active, setActive] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Ordered category list synced with Admin Panel
  const categoryList = useMemo(() => {
    const base =
      Array.isArray(data?.portfolioCategories) && data.portfolioCategories.length > 0
        ? [...data.portfolioCategories]
        : [...DEFAULT_PORTFOLIO_CATEGORIES];

    items.forEach((item) => {
      const cat = typeof item?.category === "string" ? item.category.trim() : "";
      if (cat && !base.some((c) => c.toLowerCase() === cat.toLowerCase())) {
        base.push(cat);
      }
    });
    return base;
  }, [data?.portfolioCategories, items]);

  const categoryRows = useMemo(() => {
    return categoryList.map((category) => ({
      category,
      items: items.filter(
        (i) => (i.category || "").toLowerCase().trim() === category.toLowerCase().trim()
      )
    }));
  }, [categoryList, items]);

  // Kumpulkan semua foto dalam 1 kotak detail proyek
  const activeImages = useMemo(() => {
    if (!active) return [];
    const list = [
      active.url,
      ...(Array.isArray(active.images) ? active.images : [])
    ].filter(Boolean);
    return Array.from(new Set(list));
  }, [active]);

  // Reset image index when active project changes
  useEffect(() => {
    setActiveImageIndex(0);
  }, [active]);

  // Keyboard navigation when modal is open
  useEffect(() => {
    if (!active) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft" && activeImages.length > 1) {
        setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : activeImages.length - 1));
      }
      if (e.key === "ArrowRight" && activeImages.length > 1) {
        setActiveImageIndex((prev) => (prev < activeImages.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active, activeImages.length]);

  const prevImage = (e) => {
    e?.stopPropagation?.();
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : activeImages.length - 1));
  };

  const nextImage = (e) => {
    e?.stopPropagation?.();
    setActiveImageIndex((prev) => (prev < activeImages.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 mx-auto w-full max-w-[1700px] relative overflow-hidden"
      data-testid="portfolio-section"
    >
      {/* Design Ambient Blur Orbs */}
      <div className="design-blur-orb -right-20 top-1/3 h-96 w-96 bg-emerald-600/10 -z-10" />
      <div className="design-blur-orb -left-20 bottom-10 h-80 w-80 bg-[#F5B301]/10 -z-10" />

      {/* Section Header (Centered) */}
      <div className="mb-12 sm:mb-14 max-w-3xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1D4A2F]/25 bg-white/85 backdrop-blur-xl px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1D4A2F] shadow-xs mb-3">
          <FolderGit2 size={13} className="text-[#F5B301]" />
          <span>{t("portfolio.badge", "Curated Project Collection")}</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-center">
          {t("portfolio.title_1", "FEATURED")} <span className="gradient-green-text">{t("portfolio.title_2", "PROJECTS")}</span>
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-stone-600 text-center max-w-2xl mx-auto">
          {t("portfolio.desc", "Exploring UnForeSeen Studio's featured works in Graphic Design, Motion Graphics, and Commercial Editing.")}
        </p>
      </div>

      {/* Category-by-Category Horizontal Slider Rows with Divider Lines */}
      <div className="max-w-7xl mx-auto">
        {categoryRows.map((row, idx) => (
          <div key={row.category}>
            <CategorySliderRow
              category={row.category}
              items={row.items}
              mediaUrl={mediaUrl}
              translateCategory={translateCategory}
              t={t}
              onSelectItem={setActive}
            />

            {/* Divider line separating each category row */}
            {idx < categoryRows.length - 1 && (
              <div
                className="my-9 sm:my-12 flex items-center gap-3"
                aria-hidden="true"
                data-testid="portfolio-category-divider"
              >
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-stone-300 to-[#1D4A2F]/25" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5B301] ring-4 ring-[#F5B301]/15" />
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-stone-300 to-[#1D4A2F]/25" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal Media Detail Preview */}
      <AnimatePresence>
        {active && (
          <motion.div
            data-testid="portfolio-media-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-xl"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden border border-stone-200 bg-white/95 backdrop-blur-3xl text-stone-900 shadow-[0_16px_50px_rgba(0,0,0,0.1)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-stone-50">
                <div>
                  <span className="text-[11px] font-mono-alt uppercase tracking-widest text-[#1D4A2F]">
                    {translateCategory(active.category)}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-stone-900">
                    {active.title}
                  </h3>
                </div>
                <button
                  type="button"
                  data-testid="portfolio-modal-close"
                  onClick={() => setActive(null)}
                  className="grid h-9 w-9 place-items-center rounded-full bg-stone-100 text-stone-700 hover:bg-[#1D4A2F] hover:text-white transition-colors cursor-pointer"
                  aria-label={t("common.close", "Close")}
                >
                  <X size={17} />
                </button>
              </div>

              {/* Media Player / Image Display inside 1 Box */}
              <div className="relative aspect-video w-full bg-stone-100 flex items-center justify-center overflow-hidden group/modalMedia select-none">
                {active.type === "video" && activeImageIndex === 0 ? (
                  <video
                    src={mediaUrl(active.videoUrl || active.url)}
                    poster={mediaUrl(active.url)}
                    controls
                    autoPlay
                    className="h-full w-full object-contain"
                  />
                ) : (
                  (activeImages[activeImageIndex] || active.url) && (
                    <img
                      key={activeImages[activeImageIndex] || active.url}
                      src={mediaUrl(activeImages[activeImageIndex] || active.url)}
                      alt={`${active.title} - Photo ${activeImageIndex + 1}`}
                      className="h-full w-full object-contain transition-opacity duration-300"
                    />
                  )
                )}

                {/* Floating Navigation Arrows when there are multiple photos */}
                {activeImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Previous Photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/60 hover:bg-white/90 text-stone-900 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg border border-stone-200 cursor-pointer"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next Photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/60 hover:bg-white/90 text-stone-900 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg border border-stone-200 cursor-pointer"
                    >
                      <ChevronRight size={22} />
                    </button>

                    {/* Counter Badge */}
                    <div className="absolute top-3 right-3 z-20">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 backdrop-blur-md border border-stone-200 text-xs font-mono font-bold text-stone-900 shadow-md">
                        <ImageIcon size={13} className="text-[#1D4A2F]" />
                        <span>{t("portfolio.photo_count", "Photo {current} / {total}").replace("{current}", activeImageIndex + 1).replace("{total}", activeImages.length)}</span>
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Multi-Photo Thumbnail Strip inside the same box */}
              {activeImages.length > 1 && (
                <div className="px-6 py-3 bg-stone-50 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#1D4A2F] font-semibold shrink-0">
                    <Images size={15} />
                    <span>{t("portfolio.gallery", "Photo Gallery")} ({activeImages.length}):</span>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-thin">
                    {activeImages.map((imgUrl, imgIdx) => (
                      <button
                        key={imgIdx}
                        type="button"
                        onClick={() => setActiveImageIndex(imgIdx)}
                        className={`relative shrink-0 rounded-xl overflow-hidden h-12 w-14 sm:h-14 sm:w-16 border-2 transition-all cursor-pointer ${
                          activeImageIndex === imgIdx
                            ? "border-[#1D4A2F] ring-2 ring-[#1D4A2F]/20 scale-105 shadow-md"
                            : "border-stone-200 opacity-60 hover:opacity-100 hover:border-stone-400"
                        }`}
                      >
                        <img
                          src={mediaUrl(imgUrl)}
                          alt={`Thumbnail ${imgIdx + 1}`}
                          className="h-full w-full object-cover"
                        />
                        {active.type === "video" && imgIdx === 0 && (
                          <span className="absolute inset-0 grid place-items-center bg-black/40 text-white">
                            <Play size={12} fill="currentColor" />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer info & CTA */}
              <div className="p-6 bg-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs sm:text-sm text-stone-700 max-w-xl">
                  {active.description || "Proyek desain grafis dan visual kinetik yang dikembangkan dengan presisi dan dedikasi penuh."}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {active.link && (
                    <a
                      href={active.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-stone-200 hover:border-[#1D4A2F] bg-white hover:bg-stone-50 px-4 py-2.5 text-xs font-bold text-stone-900 transition-all shadow-xs"
                    >
                      <span>{t("portfolio.view_live", "View Live / Behance")}</span>
                      <ExternalLink size={13} className="text-[#1D4A2F]" />
                    </a>
                  )}

                  <a
                    href={waLink(`Halo UnForeSeen Studio, saya tertarik memesan proyek desain serupa dengan "${active.title}"!`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D4A2F] hover:bg-[#153823] hover:scale-105 px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all shrink-0"
                  >
                    <span>{t("portfolio.order_similar", "Order Similar Design")}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
