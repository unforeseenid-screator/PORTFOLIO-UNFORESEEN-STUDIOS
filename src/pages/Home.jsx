import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";
import Nav from "@/components/portfolio/Nav";
import AgencyTopSection from "@/components/portfolio/AgencyTopSection";
import Marquee from "@/components/portfolio/Marquee";
import Portfolio from "@/components/portfolio/Portfolio";
import ClientLogos from "@/components/portfolio/ClientLogos";
import PagePreviews from "@/components/portfolio/PagePreviews";
import ContactCTA from "@/components/portfolio/ContactCTA";
import Footer from "@/components/portfolio/Footer";
import WhatsAppFloat from "@/components/portfolio/WhatsAppFloat";
import StudioPageLoader from "@/components/StudioPageLoader";
import DesignElements from "@/components/portfolio/DesignElements";
import { useSite } from "@/context/SiteContext";

export default function Home() {
  const { data } = useSite();

  if (!data) {
    return <StudioPageLoader label="Memuat Beranda Studio..." />;
  }

  const agency = data?.agency || {};
  const agencyName = agency.name || "UnForeSeen Studio";

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#18181B] selection:bg-[#F5B301] selection:text-[#18181B] design-canvas-bg">
      <DesignElements />
      <Seo
        title={`${agencyName} — Creative Design Agency`}
        siteName={agencyName}
        description={`Website Resmi ${agencyName}, High-Impact Digital & Visual Design Agency didirikan oleh ALIF H: Brand Identity, Wireframe Design, Animasi Kinetik, dan Kampanye Desain.`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: agencyName,
          founder: {
            "@type": "Person",
            name: "ALIF H",
          },
          url: "https://unforeseenstudio.com",
        }}
      />
      <div className="grain" />
      <ScrollProgressBar />
      <Nav />
      <main>
        {/* Seluruh isi Halaman Agency berada di bagian paling atas Beranda */}
        <AgencyTopSection />
        
        {/* Running Brand Marquee */}
        <Marquee />

        {/* Client Showcase */}
        <ClientLogos />

        {/* Portofolio Featured Projects (2 Kolom Swipeable Setara) */}
        <Portfolio />

        {/* Preview Singkat Halaman-Halaman Studio & Navigasi Cepat */}
        <PagePreviews />

        {/* Hubungi Kami / Kontak Langsung */}
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
