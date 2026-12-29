import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ClientLogos() {
  const { data } = useSite();
  const { t } = useLanguage();
  const clients = data?.clients || [];

  if (clients.length === 0) return null;

  return (
    <section className="py-16 bg-stone-50/50">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-center mb-12 text-[#18181B] tracking-tight">
          {t("clients.title", "Trusted Brands & Clients")}
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
          {clients.map((client) => (
            <div 
              key={client.id} 
              className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center p-3 md:p-4 bg-white rounded-2xl shadow-sm border border-stone-100 grayscale hover:grayscale-0 transition-all duration-300 hover:shadow-md hover:scale-105"
            >
              <img 
                src={client.logo} 
                alt={client.name} 
                className="max-w-full max-h-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
