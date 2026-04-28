import type { Metadata } from "next";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ProBanner } from "../../_components/pro-banner";

export const metadata: Metadata = { title: "Custom domain" };

export default async function DomainPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  const isPro = profile?.plan === "pro";
  const isFree = !isPro;

  return (
    <div className="flex flex-col gap-6">
      {isFree && <ProBanner pageName="Custom domains" />}
      <div>
        <h1 className="font-space font-semibold text-ink text-2xl" style={{ letterSpacing: "-0.03em" }}>
          Custom domain
        </h1>
        <p className="text-sm text-mute mt-1">Point your own domain at your page via a CNAME.</p>
      </div>

      {!isPro ? (
        <div className="bg-accent-tint border border-accent-electric/20 rounded-2xl p-6">
          <p className="font-semibold text-ink mb-1">Pro plan required</p>
          <p className="text-sm text-mute mb-4">
            Custom domains are available on the Pro plan. Upgrade to unlock it.
          </p>
          <Link
            href="/dashboard/billing"
            className="inline-flex h-10 items-center px-5 bg-ink text-white text-sm font-semibold rounded-xl hover:bg-accent-electric transition-all duration-300"
          >
            View billing →
          </Link>
        </div>
      ) : (
        <div className="bg-paper border border-line rounded-2xl">
          <div className="px-6 py-5 border-b border-line">
            <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>
              Connect a domain
            </h2>
            <p className="text-sm text-mute mt-0.5">
              We&apos;ll provision the Cloudflare config once you verify the CNAME.
            </p>
          </div>
          <div className="p-6">
            <p className="text-sm text-mute">Domain setup UI coming soon.</p>
          </div>
        </div>
      )}
    </div>
  );
}
