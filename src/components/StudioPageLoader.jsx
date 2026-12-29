import { useEffect, useState, useRef } from "react";
import { useSite } from "@/context/SiteContext";

/* ========================================================================= */
/* 🎨 [WARNA & IKON LOGO DEFAULT - SAMA DENGAN NAVBAR]                       */
/* ========================================================================= */
function StudioLogo({ className = "w-12 h-12 sm:w-16 sm:h-16" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M32 28V54C32 63.9411 40.0589 72 50 72C59.9411 72 68 63.9411 68 54V28" 
        stroke="#F5B301" 
        strokeWidth="10" 
        strokeLinecap="round" 
      />
      <circle cx="50" cy="46" r="6" fill="#F5B301" />
    </svg>
  );
}

export default function StudioPageLoader({
  duration = 3000,
  label = "",
  onFinish = null
}) {
  const siteCtx = useSite();
  const data = siteCtx?.data;
  const mediaUrl = siteCtx?.mediaUrl || ((u) => u);
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const finishedRef = useRef(false);

  // Logo website langsung (tanpa logo navbar)
  const brandName = data?.content?.brand || data?.agency?.name || data?.navbar?.brand_name || "UnForeSeen Studio";
  const websiteLogo = 
    data?.content?.loading_logo ||
    data?.navbar?.loading_logo ||
    data?.content?.logo_image || 
    data?.agency?.logo_image || 
    "/api/files/ALIF-portfolio/uploads/4197031b-8936-4c78-9e52-910c4fd879a5.webp";

  useEffect(() => {
    setLogoError(false);
  }, [websiteLogo]);

  useEffect(() => {
    const startTime = performance.now();
    let frameId;

    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime;
      const rawPercent = Math.min(100, (elapsed / duration) * 100);

      setProgress(rawPercent);

      if (rawPercent < 100) {
        frameId = requestAnimationFrame(updateProgress);
      } else {
        if (!finishedRef.current) {
          finishedRef.current = true;
          // Smooth fade out after reaching 100%
          setTimeout(() => {
            setIsFadingOut(true);
            setTimeout(() => {
              if (onFinish) onFinish();
            }, 600);
          }, 120);
        }
      }
    };

    frameId = requestAnimationFrame(updateProgress);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [duration, onFinish]);

  return (
    <div
      data-testid="page-loader"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white text-[#18181B] select-none transition-opacity duration-600 ease-out design-canvas-bg ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center justify-center px-6">
        
        {/* ========================================================================= */}
        {/* 🌟 LOGO WEBSITE UTAMA                                                      */}
        {/* ========================================================================= */}
        <div className="relative mb-7 sm:mb-9 flex items-center justify-center">
          {websiteLogo && !logoError && mediaUrl(websiteLogo) ? (
            <img
              src={mediaUrl(websiteLogo)}
              alt={brandName}
              onError={() => setLogoError(true)}
              className="h-14 sm:h-20 md:h-24 w-auto max-w-[240px] sm:max-w-[320px] md:max-w-[380px] object-contain drop-shadow-md animate-pulse"
            />
          ) : (
            /* Fallback Clean Studio Emblem & Monogram */
            <div className="flex items-center gap-3">
              <StudioLogo className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 drop-shadow-sm" />
              <span className="font-display text-2xl sm:text-3xl font-black text-[#18181B] tracking-wider">
                {brandName}
              </span>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* ➖ SLEEK MINIMALIST HORIZONTAL PROGRESS LINE                              */}
        {/* ========================================================================= */}
        <div className="relative w-64 sm:w-80 md:w-[340px] h-[3px] bg-stone-200 rounded-full overflow-hidden shadow-inner">
          {/* Active Glowing Line */}
          <div
            className="h-full bg-gradient-to-r from-[#1D4A2F] via-[#296542] to-[#F5B301] rounded-full transition-all duration-75 ease-out shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        {label && (
          <p className="mt-4 text-xs font-mono text-stone-500 tracking-wider font-semibold">
            {label}
          </p>
        )}

      </div>
    </div>
  );
}

