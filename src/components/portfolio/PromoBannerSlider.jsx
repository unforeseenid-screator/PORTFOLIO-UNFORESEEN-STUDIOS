import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  ExternalLink, 
  Zap, 
  Heart,
  ArrowRight,
  ShieldCheck,
  Clock,
  Flame,
  Star,
  Gift,
  Tag
} from "lucide-react";
import { useSite } from "@/context/SiteContext";

// Expanded Gradient Theme Map with High-Impact Color Harmonies
export const GRADIENT_THEMES = {
  "magenta-blue": "from-[#FF007A] via-[#8A00E6] to-[#0055FE]",
  "emerald-gold": "from-[#081F13] via-[#143B25] to-[#D49B00]",
  "purple-cyan": "from-[#2A0845] via-[#6441A5] to-[#00B4D8]",
  "sunset-fire": "from-[#D90429] via-[#EF233C] to-[#FF9F1C]",
  "dark-gold": "from-[#0A120D] via-[#152B1E] to-[#B8860B]",
  "ocean-blue": "from-[#03045E] via-[#0077B6] to-[#00B4D8]",
  "neon-mint": "from-[#051610] via-[#0D3822] to-[#10B981]",
  "hologram-pink": "from-[#4A0E4E] via-[#8B008B] to-[#FF1493]",
  "crimson-gold": "from-[#3A0007] via-[#7F0909] to-[#F5B301]",
  "carbon-slate": "from-[#111827] via-[#1F2937] to-[#4B5563]",
  "aurora-borealis": "from-[#051F20] via-[#0B3C5D] to-[#14532D]",
  "cyber-sunset": "from-[#3B0066] via-[#7B1173] to-[#FF5E7E]",
  "luxury-emerald": "from-[#020D08] via-[#072417] to-[#0D5C3A]",
  "electric-violet": "from-[#240046] via-[#5A189A] to-[#9D4EDD]",
};

// 3D Highlight Styles Map
export const HIGHLIGHT_STYLES = {
  "cyan-blue": "from-[#00D2FF] to-[#0066FF] shadow-[0_6px_0_#003399,0_12px_20px_rgba(0,0,0,0.35)] text-white",
  "gold-amber": "from-[#F5B301] to-[#D48B00] shadow-[0_6px_0_#9E6500,0_12px_20px_rgba(0,0,0,0.35)] text-[#07150E]",
  "emerald-neon": "from-[#10B981] to-[#059669] shadow-[0_6px_0_#047857,0_12px_20px_rgba(0,0,0,0.35)] text-white",
  "ruby-red": "from-[#FF1E56] to-[#C70039] shadow-[0_6px_0_#900C3F,0_12px_20px_rgba(0,0,0,0.35)] text-white",
  "purple-violet": "from-[#8A2BE2] to-[#4B0082] shadow-[0_6px_0_#2E0854,0_12px_20px_rgba(0,0,0,0.35)] text-white",
  "sunset-orange": "from-[#FF7A00] to-[#FF0055] shadow-[0_6px_0_#A80038,0_12px_20px_rgba(0,0,0,0.35)] text-white",
};

// CTA Button Styles Map
export const CTA_STYLES = {
  "gradient-blue": "bg-gradient-to-r from-[#0055FE] to-[#0088FF] hover:from-[#0044CC] hover:to-[#0077EE] text-white shadow-blue-900/40",
  "gold": "bg-[#F5B301] hover:bg-[#E0A200] text-[#07150E] font-black shadow-amber-900/40",
  "emerald": "bg-[#10B981] hover:bg-[#059669] text-white font-black shadow-emerald-900/40",
  "white-glass": "bg-white/95 hover:bg-white text-[#07150E] font-black shadow-black/20",
  "ruby": "bg-gradient-to-r from-[#E11D48] to-[#F43F5E] hover:from-[#BE123C] hover:to-[#E11D48] text-white shadow-rose-900/40",
  "dark-glow": "bg-[#0E1812] hover:bg-black text-[#F5B301] border-2 border-[#F5B301]/60 shadow-[0_0_15px_rgba(245,179,1,0.35)]",
};

export default function PromoBannerSlider() {
  const { data, mediaUrl, waLink } = useSite();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);
  const timerRef = useRef(null);

  const bannerSettings = data?.bannerSettings || {
    enabled: true,
    autoPlay: true,
    interval: 4500,
    showArrows: true,
    showDots: true,
    showProgressBar: true,
    showCounter: true,
    bannerHeight: "standard",
    borderRadius: "standard",
    pauseOnHover: true,
  };

  const banners = (data?.banners || []).filter((b) => b && b.isActive !== false);
  const total = banners.length;

  // Safeguard: keep current index valid
  useEffect(() => {
    if (total > 0 && currentIndex >= total) {
      setCurrentIndex(0);
    }
  }, [total, currentIndex]);

  const nextSlide = () => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [total]);

  // Auto-play timer
  useEffect(() => {
    const shouldPause = bannerSettings.pauseOnHover && isHovered;
    if (!bannerSettings.autoPlay || total <= 1 || shouldPause) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalTime = Math.max(2500, Number(bannerSettings.interval) || 4500);
    timerRef.current = setInterval(() => {
      nextSlide();
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isHovered, bannerSettings.autoPlay, bannerSettings.interval, bannerSettings.pauseOnHover, total]);

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const diff = touchStartX - touchEndX;
    if (diff > 50) nextSlide();
    else if (diff < -50) prevSlide();
    setTouchStartX(null);
    setTouchEndX(null);
  };

  if (!bannerSettings.enabled || total === 0) {
    return null;
  }

  const currentBanner = banners[currentIndex] || banners[0];
  if (!currentBanner) return null;

  // Resolve background style
  const bgType = currentBanner.bgType || "gradient";
  const gradientClass = GRADIENT_THEMES[currentBanner.gradientTheme] || GRADIENT_THEMES["magenta-blue"];

  let customBgStyle = {};
  if (bgType === "custom_gradient") {
    const direction = currentBanner.customGradientDirection || "135deg";
    const from = currentBanner.customGradientFrom || "#081F13";
    const via = currentBanner.customGradientVia ? `${currentBanner.customGradientVia}, ` : "";
    const to = currentBanner.customGradientTo || "#F5B301";
    customBgStyle = { background: `linear-gradient(${direction}, ${from}, ${via}${to})` };
  } else if (bgType === "solid") {
    customBgStyle = { backgroundColor: currentBanner.solidBgColor || "#091B11" };
  } else if (bgType === "image_bg" && currentBanner.bgImageUrl) {
    const resolvedImg = mediaUrl(currentBanner.bgImageUrl) || currentBanner.bgImageUrl;
    customBgStyle = {
      backgroundImage: `url(${resolvedImg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  } else if (bgType === "mesh_glow") {
    customBgStyle = {
      backgroundColor: "#060F0A",
      backgroundImage: `radial-gradient(at 0% 0%, #153E26 0px, transparent 50%), radial-gradient(at 100% 100%, #8A5A00 0px, transparent 50%)`,
    };
  }

  // Height class mapping
  const heightClass = 
    bannerSettings.bannerHeight === "compact"
      ? "min-h-[200px] sm:min-h-[240px] md:min-h-[270px]"
      : bannerSettings.bannerHeight === "hero"
      ? "min-h-[280px] sm:min-h-[350px] md:min-h-[410px]"
      : "min-h-[220px] sm:min-h-[280px] md:min-h-[330px]";

  // Border radius class mapping
  const radiusClass =
    bannerSettings.borderRadius === "subtle"
      ? "rounded-2xl"
      : bannerSettings.borderRadius === "extra"
      ? "rounded-[32px] sm:rounded-[42px]"
      : "rounded-[24px] sm:rounded-[36px]";

  // Helper for CTA click
  const resolveCtaUrl = (link) => {
    if (!link) return waLink("Halo UnForeSeen Studio, saya tertarik dengan promo di banner!");
    if (link.startsWith("wa:") || link.includes("wa.me")) return waLink();
    return link;
  };

  const ctaUrl = resolveCtaUrl(currentBanner.ctaLink);
  const isExternal = ctaUrl.startsWith("http") || ctaUrl.startsWith("https");

  const secondaryCtaUrl = currentBanner.secondaryCtaLink ? resolveCtaUrl(currentBanner.secondaryCtaLink) : null;
  const isSecondaryExternal = secondaryCtaUrl && (secondaryCtaUrl.startsWith("http") || secondaryCtaUrl.startsWith("https"));

  // Highlight style & CTA style
  const highlightClass = HIGHLIGHT_STYLES[currentBanner.highlightStyle] || HIGHLIGHT_STYLES["cyan-blue"];
  const ctaButtonClass = CTA_STYLES[currentBanner.ctaStyle] || CTA_STYLES["gradient-blue"];
  const layout = currentBanner.layout || "split"; // "split" | "centered" | "reversed"

  // Badge icon helper
  const renderBadgeIcon = () => {
    const iconType = currentBanner.badgeIcon || "Sparkles";
    if (iconType === "Flame") return <Flame size={13} className="text-[#FF4500]" />;
    if (iconType === "Zap") return <Zap size={13} className="text-[#F5B301]" />;
    if (iconType === "Clock") return <Clock size={13} className="text-[#00D2FF]" />;
    if (iconType === "Star") return <Star size={13} className="text-[#F5B301] fill-[#F5B301]" />;
    if (iconType === "Gift") return <Gift size={13} className="text-[#EC4899]" />;
    if (iconType === "Tag") return <Tag size={13} className="text-[#10B981]" />;
    if (iconType === "ShieldCheck") return <ShieldCheck size={13} className="text-[#10B981]" />;
    return <Sparkles size={13} className="text-[#F5B301]" />;
  };

  // Pattern style helper
  const patternType = currentBanner.patternType || "dots";
  const patternOpacity = typeof currentBanner.patternOpacity === "number" ? currentBanner.patternOpacity / 100 : 0.15;

  let patternBgStyle = {};
  if (currentBanner.showPattern !== false) {
    if (patternType === "grid") {
      patternBgStyle = {
        backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
        opacity: patternOpacity,
      };
    } else if (patternType === "lines") {
      patternBgStyle = {
        backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.15), rgba(255,255,255,0.15) 1px, transparent 1px, transparent 14px)`,
        opacity: patternOpacity,
      };
    } else {
      // Default: dots
      patternBgStyle = {
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
        backgroundSize: "24px 24px",
        opacity: patternOpacity,
      };
    }
  }

  return (
    <div 
      className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 pt-2 pb-6 sm:pb-8 relative z-20 select-none"
      data-testid="promo-banner-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Banner Card Container */}
      <div className={`relative w-full ${radiusClass} overflow-hidden shadow-2xl shadow-black/25 ${heightClass} flex items-center`}>
        
        {/* Animated Progress Bar */}
        {bannerSettings.showProgressBar !== false && bannerSettings.autoPlay && total > 1 && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-black/30 z-40 overflow-hidden">
            <motion.div
              key={`${currentIndex}-${isHovered}`}
              initial={{ width: "0%" }}
              animate={{ width: isHovered && bannerSettings.pauseOnHover ? "0%" : "100%" }}
              transition={{ duration: (bannerSettings.interval || 4500) / 1000, ease: "linear" }}
              className="h-full bg-gradient-to-r from-[#F5B301] via-white to-[#F5B301] shadow-sm"
            />
          </div>
        )}

        {/* Animated Slide Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner.id || currentIndex}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            style={customBgStyle}
            className={`w-full h-full ${heightClass} ${
              bgType === "gradient" ? `bg-gradient-to-r ${gradientClass}` : ""
            } relative overflow-hidden flex items-center justify-between p-5 sm:p-8 md:p-12`}
          >
            {/* Background Image Overlay Tint */}
            {bgType === "image_bg" && (
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity"
                style={{ 
                  backgroundColor: currentBanner.bgOverlayColor || "#000000",
                  opacity: (currentBanner.bgOverlayOpacity ?? 55) / 100 
                }}
              />
            )}

            {/* Geometric Pattern Overlay */}
            {currentBanner.showPattern !== false && (
              <div 
                className="absolute inset-0 pointer-events-none"
                style={patternBgStyle}
              />
            )}

            {/* FULL IMAGE BANNER MODE */}
            {currentBanner.type === "image" && currentBanner.imageUrl && (mediaUrl(currentBanner.imageUrl) || currentBanner.imageUrl) ? (
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={mediaUrl(currentBanner.imageUrl) || currentBanner.imageUrl}
                  alt={currentBanner.title || "Banner Promo"}
                  className="w-full h-full object-cover object-center"
                />
                {ctaUrl && (
                  <a
                    href={ctaUrl}
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="absolute inset-0 z-10"
                    aria-label={currentBanner.title}
                  />
                )}
              </div>
            ) : (
              /* DYNAMIC DESIGNER BANNER MODE */
              <div className={`w-full flex ${
                layout === "centered"
                  ? "flex-col items-center text-center justify-center"
                  : layout === "reversed"
                  ? "flex-col md:flex-row-reverse items-center justify-between gap-6"
                  : "flex-col md:flex-row items-center justify-between gap-6"
              } relative z-10`}>
                
                {/* CONTENT SECTION */}
                <div className={`flex-1 ${
                  layout === "centered" ? "text-center max-w-2xl mx-auto" : "text-left max-w-xl"
                } space-y-3 sm:space-y-4`}>
                  
                  {/* Badges Bar (Pill, Promo Tag, Urgency / Expiry) */}
                  <div className={`flex items-center gap-2 flex-wrap ${layout === "centered" ? "justify-center" : "justify-start"}`}>
                    {currentBanner.badge && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] sm:text-xs font-bold text-white tracking-wide shadow-sm border border-white/25">
                        {renderBadgeIcon()}
                        {currentBanner.badge}
                      </span>
                    )}
                    {currentBanner.tag && (
                      <span className="px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#F5B301] border border-[#F5B301]/30">
                        {currentBanner.tag}
                      </span>
                    )}
                    {/* Urgency / Expiry Tag */}
                    {currentBanner.expiryText && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-600/90 text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-wider animate-pulse shadow-md">
                        <Clock size={11} />
                        {currentBanner.expiryText}
                      </span>
                    )}
                  </div>

                  {/* Headline & 3D Glossy Highlight */}
                  <div className="space-y-1 sm:space-y-2">
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight drop-shadow-md font-display leading-[1.1]">
                      {currentBanner.title || "Creative Agency"}
                    </h2>

                    {currentBanner.highlight && (
                      <div className="inline-block mt-1">
                        <div className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-2xl bg-gradient-to-r ${highlightClass} border-2 border-white/60 transform transition-transform hover:scale-105`}>
                          <span className="font-black text-xl sm:text-3xl md:text-4xl tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] uppercase">
                            {currentBanner.highlight}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Subtitle / Description */}
                  {currentBanner.subtitle && (
                    <p className={`text-white/90 text-xs sm:text-sm md:text-base font-medium ${
                      layout === "centered" ? "max-w-xl mx-auto" : "max-w-lg"
                    } drop-shadow-sm leading-relaxed`}>
                      {currentBanner.subtitle}
                    </p>
                  )}

                  {/* Action Buttons Group */}
                  <div className={`pt-2 sm:pt-3 flex items-center gap-3 flex-wrap ${layout === "centered" ? "justify-center" : "justify-start"}`}>
                    {/* Primary CTA Button */}
                    {isExternal ? (
                      <a
                        href={ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-full ${ctaButtonClass} font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg border border-white/30 transition-all hover:scale-105 active:scale-95`}
                      >
                        <span>{currentBanner.ctaText || "Beli sekarang"}</span>
                        <ArrowRight size={15} />
                      </a>
                    ) : (
                      <Link
                        to={ctaUrl}
                        className={`inline-flex items-center gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-full ${ctaButtonClass} font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg border border-white/30 transition-all hover:scale-105 active:scale-95`}
                      >
                        <span>{currentBanner.ctaText || "Beli sekarang"}</span>
                        <ArrowRight size={15} />
                      </Link>
                    )}

                    {/* Secondary CTA Button (Optional) */}
                    {secondaryCtaUrl && currentBanner.secondaryCtaText && (
                      isSecondaryExternal ? (
                        <a
                          href={secondaryCtaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm backdrop-blur-md border border-white/30 transition-all hover:scale-105"
                        >
                          <span>{currentBanner.secondaryCtaText}</span>
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <Link
                          to={secondaryCtaUrl}
                          className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm backdrop-blur-md border border-white/30 transition-all hover:scale-105"
                        >
                          <span>{currentBanner.secondaryCtaText}</span>
                          <ArrowRight size={13} />
                        </Link>
                      )
                    )}
                  </div>

                </div>

                {/* RIGHT VISUAL: Custom Image OR 3D Dispenser Ticket Mockup */}
                <div className="relative shrink-0 flex items-center justify-center pt-2 md:pt-0">
                  {currentBanner.imageUrl && (mediaUrl(currentBanner.imageUrl) || currentBanner.imageUrl) ? (
                    <img
                      src={mediaUrl(currentBanner.imageUrl) || currentBanner.imageUrl}
                      alt={currentBanner.title}
                      className="max-h-[160px] sm:max-h-[220px] md:max-h-[260px] w-auto object-contain rounded-2xl drop-shadow-2xl"
                    />
                  ) : (
                    /* 3D Dispenser Ticket Machine Graphic */
                    <div className="relative w-52 sm:w-64 md:w-80 h-44 sm:h-52 md:h-60 flex items-center justify-center">
                      <div className="absolute -top-2 left-6 z-20 animate-bounce duration-1000">
                        <Heart className="w-6 h-6 text-white fill-white/80 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                      </div>
                      <div className="absolute top-2 right-2 z-20 bg-blue-600 border border-white/50 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg">
                        {currentBanner.tag || "HOT"}
                      </div>
                      <div className="absolute bottom-4 right-1 z-20 text-2xl drop-shadow-lg animate-pulse">
                        🤩
                      </div>
                      <div className="absolute bottom-1 left-2 z-20 text-xl drop-shadow-lg">
                        👍
                      </div>

                      {/* 3D Blue Cash / Ticket Dispenser Frame */}
                      <div className="w-48 sm:w-60 md:w-72 h-36 sm:h-44 md:h-48 rounded-3xl bg-gradient-to-b from-[#00A2FF] to-[#0052CC] p-3 shadow-2xl border-2 border-white/30 flex flex-col items-center justify-start relative overflow-hidden">
                        <div className="w-full h-4 sm:h-5 rounded-full bg-[#002B66] shadow-inner mb-2 border border-white/20" />
                        <div className="w-[90%] bg-white rounded-t-lg rounded-b-sm shadow-xl p-3 sm:p-4 text-center transform -translate-y-2 border-dashed border-b-2 border-gray-300">
                          <p className="text-[10px] sm:text-xs text-gray-500 font-semibold uppercase tracking-wider">
                            {currentBanner.priceLabel || "Mulai dari"}
                          </p>
                          <p className="text-base sm:text-xl md:text-2xl font-black text-[#0055FE] tracking-tight py-0.5 whitespace-nowrap">
                            {currentBanner.priceValue || "Update Rate"}
                          </p>
                          <p className="text-[9px] sm:text-[11px] text-gray-400 font-medium italic mt-0.5">
                            {currentBanner.badge || "Khusus untuk kamu"}
                          </p>
                          <div className="flex justify-between items-center mt-2 px-1 text-gray-300 text-[8px]">
                            <span>•••••••••••••••••••••••••</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* Ambient subtle glow lights */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-black/20 rounded-full blur-3xl pointer-events-none" />
          </motion.div>
        </AnimatePresence>

        {/* LEFT ARROW BUTTON */}
        {bannerSettings.showArrows !== false && total > 1 && (
          <button
            type="button"
            data-testid="banner-prev-button"
            onClick={(e) => { e.stopPropagation(); prevSlide(); }}
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg border border-white/20 cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
          </button>
        )}

        {/* RIGHT ARROW BUTTON */}
        {bannerSettings.showArrows !== false && total > 1 && (
          <button
            type="button"
            data-testid="banner-next-button"
            onClick={(e) => { e.stopPropagation(); nextSlide(); }}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg border border-white/20 cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={20} className="sm:w-6 sm:h-6" />
          </button>
        )}

        {/* BOTTOM PAGINATION CONTROLS & COUNTER */}
        {total > 1 && (
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15">
            {/* Dots */}
            {bannerSettings.showDots !== false && (
              <div className="flex items-center gap-1.5 sm:gap-2">
                {banners.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`banner-dot-${idx}`}
                    onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      idx === currentIndex 
                        ? "w-6 sm:w-8 h-2 bg-[#F5B301] shadow-[0_0_8px_rgba(245,179,1,0.6)]" 
                        : "w-2 h-2 bg-white/45 hover:bg-white/80"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Slide Counter (01 / 03) */}
            {bannerSettings.showCounter !== false && (
              <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white/90 pl-1">
                {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
