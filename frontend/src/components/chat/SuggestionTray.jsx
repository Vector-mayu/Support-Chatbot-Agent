import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import Button from "../ui/Button";
import CategoryTabs from "./CategoryTabs";
import SuggestionCard from "./SuggestionCard";

function SuggestionTray({
  disabled,
  isExpanded,
  onCategorySelect,
  onSelectSuggestion,
  onToggle,
  selectedCategory,
  suggestions,
}) {
  return (
    <section className="shrink-0 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95">
      <div className="mb-2 flex items-center justify-between gap-3">
        <button
          aria-expanded={isExpanded}
          className="flex min-w-0 items-center gap-2 rounded-full text-left text-sm font-semibold text-slate-800 outline-none transition hover:text-brand-blue focus-visible:ring-2 focus-visible:ring-brand-blue/30 dark:text-slate-100 dark:hover:text-blue-300"
          onClick={onToggle}
          type="button"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-orange/15 via-white to-brand-blue/15 text-brand-blue dark:via-white/10">
            <Sparkles size={15} aria-hidden="true" />
          </span>
          <span className="truncate">{selectedCategory} FAQs</span>
        </button>

        <Button
          aria-label={isExpanded ? "Hide suggested questions" : "Show suggested questions"}
          onClick={onToggle}
          size="icon"
          variant="ghost"
        >
          {isExpanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <CategoryTabs
              className="pb-3"
              selectedCategory={selectedCategory}
              onSelect={onCategorySelect}
            />

            <div className="scrollbar-hide max-h-40 overflow-y-auto rounded-3xl border border-slate-200 bg-slate-50 px-4 py-1 shadow-sm dark:border-white/10 dark:bg-white/5">
              {suggestions.map((question) => (
                <SuggestionCard
                  disabled={disabled}
                  key={question}
                  question={question}
                  onSelect={onSelectSuggestion}
                />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

export default memo(SuggestionTray);
