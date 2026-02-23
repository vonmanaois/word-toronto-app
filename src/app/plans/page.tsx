import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { plans } from "@/lib/sampleData";

export default function PlansPage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Plans"
        title="Choose a devotional plan"
        description="Each plan is structured by day with individual devotional and scripture items."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((plan) => (
          <Link
            key={plan.id}
            href={`/plans/${plan.id}`}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stroke bg-surface transition hover:-translate-y-1 hover:shadow-[var(--shadow)]"
          >
            <div className="relative h-48">
              <Image
                src={plan.cover}
                alt={plan.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 flex gap-2 text-xs font-semibold">
                <span className="rounded-full bg-white/90 px-3 py-1 text-foreground">
                  {plan.days} days
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 text-foreground">
                  {plan.enrolled} enrolled
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h3 className="text-lg font-semibold text-foreground">
                {plan.title}
              </h3>
              <p className="text-sm text-muted">{plan.description}</p>
              <div className="mt-auto flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                <span>{plan.nextUp}</span>
                <span className="text-brand">Start</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
