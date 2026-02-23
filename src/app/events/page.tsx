import SectionHeader from "@/components/ui/SectionHeader";
import { events } from "@/lib/sampleData";

export default function EventsPage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Events"
        title="Church gatherings & calendar"
        description="All events are published by the admin team with banners, locations, and reminders."
      />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="flex flex-col gap-3 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]"
            >
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold text-foreground">
                  {event.title}
                </p>
                <span className="rounded-full border border-stroke px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  Upcoming
                </span>
              </div>
              <p className="text-sm text-muted">{event.location}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
                {event.date}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]">
          <SectionHeader
            eyebrow="Calendar"
            title="Monthly overview"
            description="A focused calendar view with reminders and RSVP details."
          />
          <div className="grid grid-cols-7 gap-2 text-center text-xs text-muted">
            {"SMTWTFS".split("").map((day) => (
              <span key={day} className="font-semibold">
                {day}
              </span>
            ))}
            {Array.from({ length: 30 }).map((_, index) => (
              <div
                key={index}
                className={`rounded-xl border border-stroke/60 py-2 ${
                  index === 3 ? "bg-accent text-foreground" : "bg-surface-2"
                }`}
              >
                {index + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
