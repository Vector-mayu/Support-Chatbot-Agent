import { memo } from "react";

function TypingIndicator({ label = "Kodee is thinking" }) {
  return (
    <div className="relative w-[86%] overflow-hidden rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="pointer-events-none absolute inset-0 shimmer-surface opacity-80" />

      <div className="relative flex items-start gap-3">
        <span className="relative mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-orange/15 via-white to-brand-blue/15 dark:via-white/10">
          <span className="absolute h-7 w-7 rounded-2xl border border-brand-blue/15 animate-[pulse_1.5s_ease-in-out_infinite]" />
          <span className="h-3 w-3 rounded-full bg-gradient-to-br from-brand-orange via-white to-brand-blue shadow-sm" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-100">
              {label}
            </span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-blue/70 shadow-[0_0_0_4px_rgba(36,107,254,0.10)]" />
          </div>

          <div className="mt-3 space-y-2" aria-hidden="true">
            <span className="block h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <span className="block h-full w-2/3 rounded-full shimmer-line" />
            </span>
            <span className="block h-2.5 w-10/12 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <span className="block h-full w-1/2 rounded-full shimmer-line shimmer-delay" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(TypingIndicator);
