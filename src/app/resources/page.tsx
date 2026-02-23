import SectionHeader from "@/components/ui/SectionHeader";
import { resources } from "@/lib/sampleData";

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Resources"
        title="Documents & assignments"
        description="PDF resources stay organized by category with clear access for members."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="flex flex-col gap-4 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]"
          >
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-foreground">
                {resource.title}
              </p>
              <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {resource.category}
              </span>
            </div>
            <p className="text-sm text-muted">
              Download, read, or save this resource for later. PDFs will open in
              a new viewer.
            </p>
            <button
              type="button"
              className="mt-auto rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background"
            >
              Open PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
