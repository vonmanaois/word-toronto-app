import { redirect } from "next/navigation";
import SectionHeader from "@/components/ui/SectionHeader";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const actions = [
  {
    title: "Create devotional plan",
    description: "Add a new plan, then build daily items and scripture links.",
  },
  {
    title: "Publish an event",
    description: "Upload a banner and schedule the next gathering.",
  },
  {
    title: "Upload documents",
    description: "Store PDFs for assignments, notes, or ministry resources.",
  },
  {
    title: "Add podcast episode",
    description: "Paste a Spotify or YouTube embed for the latest message.",
  },
];

export default async function AdminPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Admin"
        title="Manage Word Toronto"
        description="Use this space to publish devotional plans, events, resources, and podcast episodes."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {actions.map((action) => (
          <div
            key={action.title}
            className="flex flex-col gap-3 rounded-3xl border border-stroke bg-surface p-6 shadow-[var(--shadow)]"
          >
            <h3 className="text-lg font-semibold text-foreground">
              {action.title}
            </h3>
            <p className="text-sm text-muted">{action.description}</p>
            <button
              type="button"
              className="mt-auto w-fit rounded-full bg-foreground px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-background"
            >
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
