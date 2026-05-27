import { forwardRef, useEffect, useRef } from "react";
import { cn } from "../../utils/helpers";

const Textarea = forwardRef(({ className, value, minRows = 1, maxHeight = 132, ...props }, ref) => {
  const innerRef = useRef(null);

  useEffect(() => {
    const element = innerRef.current;
    if (!element) return;

    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, maxHeight)}px`;
  }, [maxHeight, value]);

  return (
    <textarea
      ref={(node) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      rows={minRows}
      value={value}
      className={cn(
        "scrollbar-hide max-h-32 min-h-12 w-full resize-none overflow-y-auto rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500 dark:hover:border-white/20 dark:focus:border-blue-400",
        className,
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export default Textarea;
