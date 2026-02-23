export default function SiteFooter() {
  return (
    <footer className="border-t border-stroke/70 bg-background/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-10 text-sm text-muted sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-base font-semibold text-foreground">Word Toronto</p>
          <p className="text-xs uppercase tracking-[0.2em]">
            Built for devotional life
          </p>
        </div>
        <p className="max-w-2xl">
          A mobile-first church hub for devotional plans, events, and resources.
          Designed to be gentle, fast, and easy to use.
        </p>
      </div>
    </footer>
  );
}
