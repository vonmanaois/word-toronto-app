import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { events, plans, podcast, resources } from "@/lib/sampleData";

export default function Home() {
  const featured = plans[0];

  return (
    <div className="flex flex-col gap-16">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted">
            Word Toronto
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            A calm, focused way to follow daily devotionals together.
          </h1>
          <p className="max-w-2xl text-base text-muted sm:text-lg">
            Track plans, open scripture, join events, and keep resources in one
            mobile-first space. Built for your church family.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/plans"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-[var(--shadow)]"
            >
              Start a plan
            </Link>
            <Link
              href="/events"
              className="rounded-full border border-stroke px-6 py-3 text-sm font-semibold text-foreground"
            >
              View events
            </Link>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            <span className="rounded-full bg-surface-2 px-3 py-2">PWA Ready</span>
            <span className="rounded-full bg-surface-2 px-3 py-2">Google Login</span>
            <span className="rounded-full bg-surface-2 px-3 py-2">Plan Tracking</span>
          </div>
        </div>
        <div className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-3xl border border-stroke bg-surface shadow-[var(--shadow)]">
          <div className="absolute inset-0">
            <Image
              src={featured.cover}
              alt={featured.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          </div>
          <div className="relative z-10 flex flex-col gap-2 p-6 text-white">
            <p className="text-xs uppercase tracking-[0.3em]">Featured Plan</p>
            <h2 className="text-2xl font-semibold">{featured.title}</h2>
            <p className="text-sm text-white/80">{featured.description}</p>
            <div className="mt-3 flex items-center gap-4 text-xs">
              <span className="rounded-full bg-white/20 px-3 py-1">
                {featured.days} days
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1">
                {featured.enrolled} enrolled
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1">
                {featured.nextUp}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <SectionHeader
          eyebrow="Plans"
          title="Keep everyone on track"
          description="Each plan is organized by day with separate devotional and scripture items. Users can check off each item and manually complete the day."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Link
              key={plan.id}
              href={`/plans/${plan.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stroke bg-surface transition hover:-translate-y-1 hover:shadow-[var(--shadow)]"
            >
              <div className="relative h-40">
                <Image
                  src={plan.cover}
                  alt={plan.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
                  {plan.enrolled} enrolled
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="text-lg font-semibold text-foreground">
                  {plan.title}
                </h3>
                <p className="text-sm text-muted">{plan.description}</p>
                <div className="mt-auto flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  <span>{plan.days} days</span>
                  <span>{plan.nextUp}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]">
          <SectionHeader
            eyebrow="Events"
            title="Gatherings this week"
            description="Publish events with banners, dates, and locations. Everything stays current and easy to scan."
          />
          <div className="flex flex-col gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between rounded-2xl border border-stroke/60 bg-surface-2 px-4 py-3"
              >
                <div>
                  <p className="font-semibold text-foreground">{event.title}</p>
                  <p className="text-sm text-muted">{event.location}</p>
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {event.date}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]">
            <SectionHeader
              eyebrow="Resources"
              title="Assignments & notes"
              description="Upload PDFs and resources for the church. Keep materials organized by category."
            />
            <div className="mt-5 flex flex-col gap-3">
              {resources.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl border border-stroke/60 bg-surface-2 px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      {item.category}
                    </p>
                  </div>
                  <span className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background">
                    View
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]">
            <SectionHeader
              eyebrow="Podcast"
              title="Listen on the go"
              description="Embed Spotify or YouTube episodes for the community."
            />
            <div className="mt-5 flex flex-col gap-3">
              {podcast.map((episode) => (
                <div
                  key={episode.id}
                  className="flex items-center justify-between rounded-2xl border border-stroke/60 bg-surface-2 px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-foreground">{episode.title}</p>
                    <p className="text-sm text-muted">
                      {episode.date} · {episode.duration}
                    </p>
                  </div>
                  <span className="rounded-full border border-stroke px-3 py-1 text-xs font-semibold text-muted">
                    Play
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
