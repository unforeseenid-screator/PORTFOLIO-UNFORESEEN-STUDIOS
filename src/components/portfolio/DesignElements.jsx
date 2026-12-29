import { PenTool, Paintbrush } from "lucide-react";
import { motion } from "framer-motion";

export default function DesignElements() {
  return (
    <div className="absolute inset-0 pointer-events-none -z-10 opacity-40 overflow-hidden">
      {/* Decorative Vector-like shapes */}
      <motion.div 
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-10 text-[#1D4A2F]/20"
      >
        <PenTool size={100} />
      </motion.div>
      <motion.div 
        initial={{ rotate: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-10 text-[#F5B301]/30"
      >
        <Paintbrush size={90} />
      </motion.div>
      {/* Subtle Brush stroke-like element */}
      <svg className="absolute top-1/3 left-1/3 w-64 h-20 text-[#1D4A2F]/10 rotate-12" viewBox="0 0 200 50">
        <path d="M10 25 C 50 5, 150 5, 190 25 S 150 45, 50 25" stroke="currentColor" strokeWidth="25" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
