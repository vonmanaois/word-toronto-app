"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { plans } from "@/lib/sampleData";

const dayItems = [
  {
    id: "devotional",
    type: "Devotional",
    title: "A Heart That Remembers",
  },
  {
    id: "luk-23",
    type: "Scripture",
    title: "Luke 23:33-34",
  },
  {
    id: "isa-53",
    type: "Scripture",
    title: "Isaiah 53:10-12",
  },
  {
    id: "mat-27",
    type: "Scripture",
    title: "Matthew 27:33-44",
  },
  {
    id: "acts-7",
    type: "Scripture",
    title: "Acts 7:59-60",
  },
  {
    id: "prayer",
    type: "Prayer",
    title: "Closing Prayer",
  },
];

const dayChips = [
  { day: 1, date: "Feb 23" },
  { day: 2, date: "Feb 24" },
  { day: 3, date: "Feb 25" },
  { day: 4, date: "Feb 26" },
  { day: 5, date: "Feb 27" },
  { day: 6, date: "Feb 28" },
  { day: 7, date: "Mar 1" },
];

export default function PlanDetailPage() {
  const params = useParams<{ planId: string }>();
  const plan = useMemo(
    () => plans.find((item) => item.id === params.planId) ?? plans[0],
    [params.planId]
  );
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  const allComplete = dayItems.every((item) => completed[item.id]);

  return (
    <div className="flex flex-col gap-10">
      <Link
        href="/plans"
        className="text-xs font-semibold uppercase tracking-[0.3em] text-muted"
      >
        Back to plans
      </Link>

      <section className="flex flex-col gap-6 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]">
        <div className="relative h-48 overflow-hidden rounded-2xl">
          <Image
            src={plan.cover}
            alt={plan.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <p className="text-xs uppercase tracking-[0.3em]">Plan</p>
            <h1 className="text-2xl font-semibold">{plan.title}</h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
          <span className="rounded-full bg-surface-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
            {plan.days} days
          </span>
          <span className="rounded-full bg-surface-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
            {plan.enrolled} enrolled
          </span>
          <span className="rounded-full bg-surface-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
            On Track
          </span>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-3">
          {dayChips.map((chip) => (
            <button
              key={chip.day}
              type="button"
              className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-3 text-xs font-semibold transition ${
                chip.day === 1
                  ? "border-foreground bg-surface text-foreground"
                  : "border-stroke bg-surface-2 text-muted"
              }`}
            >
              <span className="text-base text-foreground">{chip.day}</span>
              <span>{chip.date}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
              Day 1 of {plan.days}
            </p>
            <h2 className="text-2xl font-semibold text-foreground">
              Today&apos;s Focus
            </h2>
          </div>
          <span className="rounded-full border border-brand bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            On Track
          </span>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]">
          {dayItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setCompleted((prev) => ({
                  ...prev,
                  [item.id]: !prev[item.id],
                }))
              }
              className="flex w-full items-center justify-between rounded-2xl border border-stroke/60 bg-surface-2 px-4 py-4 text-left transition hover:border-brand"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                    completed[item.id]
                      ? "border-brand bg-brand text-white"
                      : "border-muted"
                  }`}
                >
                  {completed[item.id] ? "✓" : ""}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted">
                    {item.type}
                  </p>
                  <p className="text-base font-semibold text-foreground">
                    {item.title}
                  </p>
                </div>
              </div>
              <span className="text-sm text-muted">›</span>
            </button>
          ))}

          <button
            type="button"
            disabled={!allComplete}
            className={`mt-2 rounded-2xl px-5 py-4 text-sm font-semibold transition ${
              allComplete
                ? "bg-foreground text-background"
                : "cursor-not-allowed border border-stroke bg-surface-2 text-muted"
            }`}
          >
            Complete Day
          </button>
        </div>
      </section>
    </div>
  );
}
