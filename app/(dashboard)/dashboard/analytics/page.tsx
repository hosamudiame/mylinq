import type { Metadata } from "next";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { ProBanner } from "../../_components/pro-banner";

export const metadata: Metadata = { title: "Analytics" };

export default async function AnalyticsPage() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  const isFree = profile?.plan === "free";

  const stats = [
    { label: "Page views (7d)", value: "—" },
    { label: "Link clicks (7d)", value: "—" },
    { label: "Top referrer", value: "—" },
    { label: "Mobile share", value: "—" },
  ];

  return (
    <div className="flex flex-col gap-6">
      {isFree && <ProBanner pageName="Detailed analytics" />}
      <div>
        <h1 className="font-space font-semibold text-ink text-2xl" style={{ letterSpacing: "-0.03em" }}>
          Analytics
        </h1>
        <p className="text-sm text-mute mt-1">
          How your page is performing across platforms and devices.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-paper border border-line rounded-2xl p-6">
            <p className="text-sm text-mute mb-2">{stat.label}</p>
            <p className="font-space font-semibold text-ink text-3xl" style={{ letterSpacing: "-0.03em" }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-paper border border-line rounded-2xl">
        <div className="px-6 py-5 border-b border-line">
          <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>
            Per-link breakdown
          </h2>
          <p className="text-sm text-mute mt-0.5">Clicks by link over the last 30 days.</p>
        </div>
        <div className="p-6">
          <p className="text-sm text-mute">
            Analytics chart coming soon. Wire this up to the aggregates from the{" "}
            <code className="text-xs bg-surface-low px-1.5 py-0.5 rounded-md font-mono">link_click_events</code>{" "}
            table or your ClickHouse cluster.
          </p>
        </div>
      </div>
    </div>
  );
}
