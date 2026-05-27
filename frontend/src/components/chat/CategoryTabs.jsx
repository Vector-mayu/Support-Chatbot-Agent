import { memo } from "react";
import { supportCategories } from "../../data/supportQuestions";
import { cn } from "../../utils/helpers";

function CategoryTabs({ className, selectedCategory, onSelect }) {
  return (
    <div
      className={cn("scrollbar-hide flex gap-2 overflow-x-auto", className)}
      aria-label="Support categories"
      role="tablist"
    >
      {supportCategories.map((category) => {
        const isActive = category === selectedCategory;

        return (
          <button
            aria-selected={isActive}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40",
              isActive
                ? "border-transparent bg-slate-950 text-white shadow-sm dark:bg-white dark:text-slate-950"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10",
            )}
            key={category}
            onClick={() => onSelect(category)}
            role="tab"
            type="button"
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default memo(CategoryTabs);
