import { Sparkles } from "lucide-react";

export default function EmptyState() {
  return (
    <section className="px-6 pb-4 pt-7 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-orange/15 via-white to-brand-blue/15 text-brand-blue dark:via-white/10">
        <Sparkles size={22} aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
        Hello
      </h2>
      <p className="mt-1 text-lg font-medium text-slate-600 dark:text-slate-300">
        How can I help you today?
      </p>
    </section>
  );
}
