import Link from "next/link";

const items = [
  { href: "/", label: "Home", icon: "M3 11.5 12 4l9 7.5v7.5a1 1 0 0 1-1 1h-5v-5H9v5H4a1 1 0 0 1-1-1z" },
  { href: "/plans", label: "Plans", icon: "M5 5h14M5 12h14M5 19h10" },
  { href: "/events", label: "Events", icon: "M7 3v3m10-3v3M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" },
  { href: "/resources", label: "Resources", icon: "M6 4h12v16l-6-3-6 3z" },
  { href: "/podcast", label: "Podcast", icon: "M6 14a6 6 0 0 1 12 0v5H6z" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-40 w-[92%] -translate-x-1/2 rounded-3xl border border-stroke/70 bg-background/90 px-4 py-3 shadow-[var(--shadow)] backdrop-blur md:hidden">
      <div className="flex items-center justify-between">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 text-[11px] font-medium text-muted"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-2xl bg-surface-2">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={item.icon} />
              </svg>
            </span>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
