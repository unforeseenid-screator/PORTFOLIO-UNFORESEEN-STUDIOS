import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  
  // Smooth spring physics for a subtle and responsive feel
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[110] h-[3px] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle track background */}
      <div className="absolute inset-0 bg-black/5 dark:bg-white/5 backdrop-blur-[1px]" />

      {/* Progress fill */}
      <motion.div
        data-testid="scroll-progress-bar"
        style={{ scaleX, transformOrigin: "0%" }}
        className="relative h-full w-full bg-gradient-to-r from-[#1D4A2F] via-[#F5B301] to-[#F5B301] shadow-[0_0_10px_rgba(245,179,1,0.65)] dark:from-[#F5B301] dark:via-[#F5B301] dark:to-[#E5A700]"
      />
    </div>
  );
}
