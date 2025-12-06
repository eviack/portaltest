function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon, 
  iconPosition = 'left',
  loading = false,
  disabled = false,
  onClick,
  className = '',
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0a0f]";
  
  const variants = {
    primary: "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1 active:translate-y-0 hover:scale-[1.02]",
    secondary: "bg-[#1a1a26] text-white border border-white/10 hover:bg-[#1f1f2e] hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20",
    outline: "bg-transparent text-white border-2 border-white/20 hover:border-purple-500 hover:bg-purple-500/10 hover:shadow-lg hover:shadow-purple-500/20",
    ghost: "bg-transparent text-zinc-400 hover:bg-[#1a1a26] hover:text-white",
    danger: "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/30 hover:shadow-2xl hover:shadow-red-500/50 hover:-translate-y-1"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const buttonClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button 
      className={buttonClass}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {/* Enhanced ripple effect */}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="w-0 h-0 rounded-full bg-white/20 group-hover:w-96 group-hover:h-96 transition-all duration-700 ease-out"></span>
      </span>
      
      {loading ? (
        <span className="relative z-10 w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="relative z-10 flex items-center">{icon}</span>}
          <span className="relative z-10">{children}</span>
          {icon && iconPosition === 'right' && <span className="relative z-10 flex items-center">{icon}</span>}
        </>
      )}
    </button>
  );
}

export default Button;
