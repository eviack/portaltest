function Badge({ children, variant = 'default', size = 'md', className = '' }) {
  const baseStyles = "inline-flex items-center justify-center font-semibold uppercase tracking-wide whitespace-nowrap rounded";
  
  const variants = {
    default: "bg-[#1a1a26] text-zinc-400 border border-white/10",
    online: "bg-green-500/10 text-green-500 border border-green-500/30",
    offline: "bg-zinc-500/10 text-zinc-500 border border-zinc-500/30",
    live: "bg-red-500/10 text-red-500 border border-red-500/30 animate-pulse",
    ended: "bg-slate-500/10 text-slate-500 border border-slate-500/30",
    open: "bg-blue-500/10 text-blue-500 border border-blue-500/30",
    featured: "bg-gradient-to-r from-orange-500 to-orange-600 text-white border-none font-bold",
    theme: "bg-purple-500/10 text-purple-500 border border-purple-500/30",
    blockchain: "bg-cyan-500/10 text-cyan-500 border border-cyan-500/30"
  };
  
  const sizes = {
    sm: "px-2 py-0.5 text-[0.625rem]",
    md: "px-3 py-1 text-xs",
    lg: "px-4 py-1.5 text-sm"
  };

  const badgeClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  return <span className={badgeClass}>{children}</span>;
}

export default Badge;
