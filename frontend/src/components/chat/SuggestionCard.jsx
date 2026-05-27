import { memo } from "react";
import { ArrowUpRight } from "lucide-react";

function SuggestionCard({ disabled = false, question, onSelect }) {
  return (
    <button
      className="group flex w-full items-center justify-between gap-4 border-b border-slate-100 px-1 py-3 text-left text-sm font-medium text-slate-700 outline-none transition hover:text-brand-blue focus-visible:text-brand-blue disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:text-slate-200 dark:hover:text-blue-300 dark:focus-visible:text-blue-300"
      disabled={disabled}
      onClick={() => onSelect(question)}
      type="button"
    >
      <span>{question}</span>
      <ArrowUpRight
        className="shrink-0 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-orange dark:text-slate-500"
        size={17}
        aria-hidden="true"
      />
    </button>
  );
}

export default memo(SuggestionCard);
