import { useEffect, useState, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { SiteProvider } from "@/context/SiteContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { Toaster } from "@/components/ui/sonner";
import StudioPageLoader from "@/components/StudioPageLoader";

// Lazy-loaded Pages for Maximum Performance & Code Splitting
const Home = lazy(() => import("@/pages/Home"));
const Admin = lazy(() => import("@/pages/Admin"));
const TestimonialsPage = lazy(() => import("@/pages/TestimonialsPage"));
const ServicesPricingPage = lazy(() => import("@/pages/ServicesPricingPage"));
const HelpPage = lazy(() => import("@/pages/HelpPage"));
const PaymentPage = lazy(() => import("@/pages/PaymentPage"));
const TeamPage = lazy(() => import("@/pages/TeamPage"));
const ClientPortalPage = lazy(() => import("@/pages/ClientPortalPage"));
const ProjectCalculatorPage = lazy(() => import("@/pages/ProjectCalculatorPage"));

function PageLoadingFallback() {
  const { t } = useLanguage();
  return <StudioPageLoader duration={1000} label={t("common.loading", "Loading Studio Experience...")} />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="animate-page-enter w-full min-h-screen">
      <Suspense fallback={<PageLoadingFallback />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/layanan" element={<ServicesPricingPage />} />
          <Route path="/motion-ads" element={<ServicesPricingPage />} />
          <Route path="/bantuan" element={<HelpPage />} />
          <Route path="/pembayaran" element={<PaymentPage />} />
          <Route path="/bantuan/pembayaran" element={<PaymentPage />} />
          <Route path="/payment" element={<Navigate to="/pembayaran" replace />} />
          <Route path="/support" element={<Navigate to="/pembayaran" replace />} />
          <Route path="/tip" element={<Navigate to="/pembayaran" replace />} />
          <Route path="/testimoni" element={<TestimonialsPage />} />
          <Route path="/kalkulator" element={<ProjectCalculatorPage />} />
          <Route path="/estimator" element={<Navigate to="/kalkulator" replace />} />
          <Route path="/portal-progres" element={<ClientPortalPage />} />
          <Route path="/lacak-progres" element={<Navigate to="/portal-progres" replace />} />
          <Route path="/client-portal" element={<Navigate to="/portal-progres" replace />} />
          <Route path="/komunitas" element={<Navigate to="/" replace />} />
          <Route path="/community" element={<Navigate to="/" replace />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/tim" element={<TeamPage />} />
          <Route path="/metodologi" element={<Navigate to="/" replace />} />
          <Route path="/agency" element={<Navigate to="/" replace />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
    </div>
  );
}

function MainAppLayout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const [showWebsiteLoader, setShowWebsiteLoader] = useState(() => {
    if (typeof window !== "undefined") {
      return !window.location.pathname.startsWith("/admin");
    }
    return true;
  });

  return (
    <>
      {showWebsiteLoader && !isAdmin && (
        <StudioPageLoader
          duration={3000}
          onFinish={() => setShowWebsiteLoader(false)}
        />
      )}
      <ScrollToTop />
      <AnimatedRoutes />
      <Toaster position="top-center" richColors />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SiteProvider>
        <BrowserRouter>
          <MainAppLayout />
        </BrowserRouter>
      </SiteProvider>
    </LanguageProvider>
  );
}
