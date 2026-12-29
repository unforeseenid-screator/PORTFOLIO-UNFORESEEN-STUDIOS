import { useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, User, Globe, Settings } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { data, scrollTo, mediaUrl } = useSite();
  const { t } = useLanguage();
  const [logoImgError, setLogoImgError] = useState(false);
  const brand = data?.navbar?.brand_name || data?.agency?.name || data?.content?.brand || "UnForeSeen Studio";
  const logoImage = 
    data?.content?.footer_logo || 
    data?.navbar?.footer_logo || 
    data?.navbar?.logo_image || 
    data?.agency?.logo_image || 
    data?.content?.logo_image || 
    "/api/files/ALIF-portfolio/uploads/4ff97af3-2b99-4862-859a-39807fb09866.png";

  return (
    /* [WARNA]: Glassmorphic Transparent */
    <footer className="relative bg-stone-50 border-t border-stone-200 text-[#18181B] transition-colors duration-300">
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-3">
              {logoImage && !logoImgError && mediaUrl(logoImage) ? (
                <img
                  src={mediaUrl(logoImage)}
                  alt={brand}
                  onError={() => setLogoImgError(true)}
                  data-testid="footer-logo-image"
                  className="h-14 sm:h-16 w-auto max-w-[200px] sm:max-w-[260px] object-contain transition-transform duration-200 hover:scale-105"
                />
              ) : (
                <span className="font-display text-2xl font-extrabold text-[#1D4A2F]">
                  UnForeSeen Studio
                </span>
              )}
            </div>
            <p className="mt-4 text-sm text-stone-600">
              {data?.agency?.tagline || t("footer.tagline", "Creative Agency & Visual Design empowering brands to stand out with high-impact aesthetics.")}
            </p>
          </div>
          <div>
            <p className="font-mono-alt text-xs uppercase tracking-[0.25em] text-[#1D4A2F] font-bold mb-4">
              {t("footer.nav_title", "Studio Navigation")}
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-stone-600">
              <Link to="/" data-testid="footer-home-link" onClick={() => scrollTo("#home")} className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("nav.home", "Home")}
              </Link>
              <Link to="/layanan" data-testid="footer-motion-ads-link" className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("nav.services_pricing", "Service Packages & Pricing")}
              </Link>
              <Link to="/#portfolio" data-testid="footer-portfolio-link" onClick={() => scrollTo("#portfolio")} className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("hero.cta_portfolio", "Portfolio Showcase")}
              </Link>
              <Link to="/team" data-testid="footer-team-link" className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("nav.team", "Agency Team")}
              </Link>
              <Link to="/testimoni" data-testid="footer-testimonials-link" className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("nav.testimonials", "Client Testimonials")}
              </Link>
              <Link to="/bantuan" data-testid="footer-help-link" className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("nav.help", "Help Center")}
              </Link>
              <Link to="/pembayaran" data-testid="footer-payment-link" className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("nav.payment", "Payment & Support")}
              </Link>
              <Link to="/kalkulator" data-testid="footer-kalkulator-link" className="text-left transition-colors hover:text-[#1D4A2F]">
                {t("nav.calculator", "Project Cost Estimator")}
              </Link>
              <Link to="/portal-progres" data-testid="footer-portal-link" className="text-left transition-colors text-[#1D4A2F] font-bold hover:underline">
                {t("nav.portal", "Track Project Progress")}
              </Link>
            </div>
          </div>
          <div>
            <p className="font-mono-alt text-xs uppercase tracking-[0.25em] text-[#1D4A2F] font-bold mb-4">
              {t("footer.social_title", "Social Media")}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: "Instagram", id: "social-instagram", url: data?.content?.social_instagram },
                { icon: User, label: "UpWork", id: "social-upwork", url: data?.content?.social_upwork },
                { icon: Globe, label: "Website", id: "social-website", url: data?.content?.social_website },
              ].map(({ icon: Icon, label, id, url }) => (
                <a
                  key={id}
                  data-testid={id}
                  href={url || "#"}
                  aria-label={label}
                  {...(url
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : { onClick: (e) => e.preventDefault() })}
                  className="grid h-10 w-10 place-items-center rounded-full bg-stone-100 hover:bg-[#1D4A2F] text-stone-700 hover:text-white backdrop-blur-md border border-stone-200 transition-all hover:scale-110 shadow-xs"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6 text-xs text-stone-500">
          <p>© 2026 {brand}. {t("footer.copyright", "© 2026 UnForeSeen Studio. Built with heart.").replace(/© \d+ [^.]+\. /, "")}</p>
          <Link
            data-testid="nav-admin-link"
            to="/admin"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1D4A2F]"
          >
            <Settings size={12} /> {t("nav.admin", "Admin")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
