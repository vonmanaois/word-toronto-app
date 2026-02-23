import SectionHeader from "@/components/ui/SectionHeader";
import { podcast } from "@/lib/sampleData";

export default function PodcastPage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Podcast"
        title="Sermons and devotionals"
        description="Embed Spotify or YouTube episodes. Members can listen without leaving the app."
      />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-4">
          {podcast.map((episode) => (
            <div
              key={episode.id}
              className="flex flex-col gap-3 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]"
            >
              <p className="text-lg font-semibold text-foreground">
                {episode.title}
              </p>
              <p className="text-sm text-muted">
                {episode.date} · {episode.duration}
              </p>
              <button
                type="button"
                className="mt-auto w-fit rounded-full border border-stroke px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted"
              >
                Play
              </button>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]">
          <SectionHeader
            eyebrow="Embed"
            title="Spotify / YouTube"
            description="Drop in the embed link and we will display the player here."
          />
          <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-stroke bg-surface-2 p-6 text-sm text-muted">
            <p className="font-semibold text-foreground">Embed placeholder</p>
            <p>
              We will add the actual Spotify or YouTube embed once the admin
              uploads it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
