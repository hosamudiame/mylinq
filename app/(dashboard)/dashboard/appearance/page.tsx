import type { Metadata } from "next";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { ProBanner } from "../../_components/pro-banner";
import { ShareLinkBar } from "../../_components/share-link-bar";

export const metadata: Metadata = { title: "Appearance" };

export default async function AppearancePage() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, bio, avatar_url, theme, plan, username")
    .eq("id", user.id)
    .single();

  const isFree = profile?.plan === "free";

  return (
    <div className="flex flex-col gap-6">
      {isFree && <ProBanner pageName="Appearance settings" />}
      <div>
        <h1 className="font-space font-semibold text-ink text-2xl" style={{ letterSpacing: "-0.03em" }}>
          Appearance
        </h1>
        <p className="text-sm text-mute mt-1">Customise how your public page looks.</p>
      </div>

      <div className="bg-paper border border-line rounded-2xl">
        <div className="px-6 py-5 border-b border-line">
          <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>Profile</h2>
          <p className="text-sm text-mute mt-0.5">
            Photo, display name, and bio shown at the top of your page.
          </p>
        </div>
        <div className="p-6">
          <pre className="rounded-xl bg-surface-low p-4 text-xs text-mute font-mono overflow-auto">
            {JSON.stringify(profile, null, 2)}
          </pre>
        </div>
      </div>

      <div className="bg-paper border border-line rounded-2xl">
        <div className="px-6 py-5 border-b border-line">
          <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>Theme</h2>
          <p className="text-sm text-mute mt-0.5">Background colour or gradient.</p>
        </div>
        <div className="p-6">
          <p className="text-sm text-mute">Colour + gradient picker coming soon.</p>
        </div>
      </div>

      {/* Mobile share bar */}
      {profile?.username && (
        <div className="lg:hidden pb-20">
          <ShareLinkBar username={profile.username} />
        </div>
      )}
    </div>
  );
}
