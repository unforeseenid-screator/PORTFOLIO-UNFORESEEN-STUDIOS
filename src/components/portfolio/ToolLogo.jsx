export function ToolLogo({ name, logo, className = "h-6 w-6" }) {
  if (logo) {
    return <img src={logo} alt={name || "Tool"} className={`object-contain ${className}`} />;
  }
  return (
    <div className={`grid place-items-center font-bold text-xs bg-[#1D4A2F]/10 dark:text-[#F5B301] text-[#1D4A2F] rounded ${className}`}>
      {(name || "T").slice(0, 2).toUpperCase()}
    </div>
  );
}
