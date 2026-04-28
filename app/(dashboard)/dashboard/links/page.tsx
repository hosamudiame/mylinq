import type { Metadata } from "next";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { FREE_PLAN_LINK_LIMIT } from "@/lib/constants";
import { AddLinkDialog } from "./add-link-dialog";
import { LinkList } from "./_components/link-list";
import { ShareLinkBar } from "../../_components/share-link-bar";

export const metadata: Metadata = { title: "Links" };

export default async function LinksPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, username")
    .eq("id", user.id)
    .single();

  const { data: links } = await supabase
    .from("links")
    .select("*")
    .eq("profile_id", user.id)
    .order("position", { ascending: true });

  const linkCount = links?.length ?? 0;
  const isFree = profile?.plan === "free";
  const atLimit = isFree && linkCount >= FREE_PLAN_LINK_LIMIT;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-space font-semibold text-ink text-2xl" style={{ letterSpacing: "-0.03em" }}>
            Your links
          </h1>
          <p className="text-sm text-mute mt-1">
            {isFree
              ? `${linkCount} / ${FREE_PLAN_LINK_LIMIT} links on the free plan`
              : `${linkCount} links`}
          </p>
        </div>
        <AddLinkDialog disabled={atLimit} />
      </div>

      {linkCount === 0 ? (
        <div className="bg-paper border border-line rounded-2xl flex flex-col items-center justify-center gap-2 py-20 text-center">
          <p className="font-semibold text-ink">No links yet</p>
          <p className="text-sm text-mute max-w-xs">
            Add your first link so your audience has somewhere to land.
          </p>
        </div>
      ) : (
        <>
          <LinkList initialLinks={links!} plan={profile?.plan ?? "free"} />
          
          {profile?.username && (
            <div className="lg:hidden pb-20">
              <ShareLinkBar username={profile.username} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
