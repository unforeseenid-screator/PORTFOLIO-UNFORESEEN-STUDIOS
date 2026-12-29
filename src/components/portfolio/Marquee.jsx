import { Asterisk } from "lucide-react";
import { useSite } from "@/context/SiteContext";

const Strip = ({ items, reverse = false, className = "", textClass = "" }) => (
  <div className={`overflow-hidden py-3.5 ${className} group`}>
    <div className={`flex w-max items-center gap-8 pr-8 ${reverse ? "animate-marquee-reverse" : "animate-marquee"} group-hover:[animation-play-state:paused] transition-all duration-300`}>
      {[...items, ...items, ...items, ...items].map((item, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className={`font-display text-lg sm:text-xl font-black uppercase tracking-wider whitespace-nowrap ${textClass}`}>
            {item}
          </span>
          <Asterisk size={22} className={textClass} />
        </span>
      ))}
    </div>
  </div>
);

export default function Marquee() {
  const { data } = useSite();
  const items = data?.content?.marquee?.length
    ? data.content.marquee
    : ["2D Animation", "Motion Reel", "Brand Identity", "Kinetic Typography", "Visual Campaign"];

  return (
    <section className="relative -rotate-1 scale-[1.02] my-8 overflow-hidden z-20" data-testid="marquee-section">
      <Strip items={items} className="bg-[#C6F135]" textClass="text-[#0C0E14]" />
      <Strip items={[...items].reverse()} reverse className="bg-[#7C3AED]" textClass="text-white" />
    </section>
  );
}
