import ChatWidget from "../components/chat/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <section className="relative flex min-h-screen items-center px-6 py-16 sm:px-10 lg:px-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(36,107,254,0.10),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(255,122,26,0.12),transparent_32%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(36,107,254,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(255,122,26,0.14),transparent_32%)]" />
        <div className="relative max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange dark:text-blue-300">
            Impera Support
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-slate-950 sm:text-6xl dark:text-white">
            A polished AI support assistant for modern SaaS teams.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
            The floating widget is ready for frontend demos, support flows, and a future AI API integration.
          </p>
        </div>
      </section>
      <ChatWidget />
    </main>
  );
}
