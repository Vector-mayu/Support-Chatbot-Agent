import { forwardRef } from "react";
import { cn } from "../../utils/helpers";

const variants = {
  primary:
    "bg-gradient-to-r from-brand-orange via-white to-brand-blue text-slate-950 shadow-lift hover:shadow-widget",
  ghost:
    "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
  subtle:
    "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10",
  danger:
    "border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300",
};

const sizes = {
  icon: "h-9 w-9 p-0",
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-sm",
};

const Button = forwardRef(
  ({ children, className, size = "md", variant = "primary", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-brand-blue/45 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-offset-slate-950",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
