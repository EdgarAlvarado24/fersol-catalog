const variantStyles = {
  default: "border-transparent bg-amber-400/15 text-amber-300",
  secondary: "border-transparent bg-white/10 text-slate-300",
  destructive: "border-transparent bg-red-500/20 text-red-400",
  outline: "border-white/10 text-slate-400",
};

const Badge = ({ className, variant = "default", ...props }) => {
  return (
    <div
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium transition-colors ${variantStyles[variant]} ${className}`}
      {...props}
    />
  );
};

export { Badge };
