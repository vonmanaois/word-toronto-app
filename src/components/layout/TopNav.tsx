import Link from "next/link";

const links = [
  { href: "/plans", label: "Plans" },
  { href: "/events", label: "Events" },
  { href: "/resources", label: "Resources" },
  { href: "/podcast", label: "Podcast" },
];

export default function TopNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-stroke/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-white shadow-[var(--shadow)]">
            WT
          </div>
          <div>
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Word Toronto
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">
              Church App
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-full border border-stroke px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted"
          >
            Sign in
          </Link>
          <Link
            href="/plans"
            className="rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background shadow-[var(--shadow)]"
          >
            Start a plan
          </Link>
        </div>
      </div>
    </header>
  );
}
