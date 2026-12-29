import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 40, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, light = false }) => (
  <p
    className={`font-mono-alt text-xs uppercase tracking-[0.25em] mb-4 ${
      light ? "text-[#F5B301]" : "text-[#1D4A2F] dark:text-[#F5B301]"
    }`}
  >
    — {children}
  </p>
);
