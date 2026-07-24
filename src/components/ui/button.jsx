import { forwardRef } from "react";

const variantStyles = {
  default: "bg-amber-400 text-slate-950 shadow hover:bg-amber-300",
  destructive: "bg-red-500/90 text-white shadow-sm hover:bg-red-500",
  outline: "border border-white/10 bg-white/5 text-white hover:bg-white/10",
  secondary: "bg-white/10 text-white hover:bg-white/15",
  ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
  link: "text-amber-400 underline-offset-4 hover:underline",
};

const sizeStyles = {
  default: "h-9 rounded-xl px-4 py-2",
  sm: "h-8 rounded-lg px-3 text-xs",
  lg: "h-10 rounded-xl px-8",
  icon: "h-9 w-9 rounded-xl",
};

const Button = forwardRef(({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
  const Comp = asChild ? "span" : "button";
  return (
    <Comp
      className={`inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/30 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button };
