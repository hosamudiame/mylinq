import type { Metadata } from "next";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { PLANS } from "@/lib/paystack";
import { PlanCard } from "./plan-card";

export const metadata: Metadata = { title: "Billing" };

export default async function BillingPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .maybeSingle();

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("status, current_period_end, plan")
    .eq("profile_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const isPro = profile?.plan === "pro";

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-space font-semibold text-ink text-2xl" style={{ letterSpacing: "-0.03em" }}>
          Billing
        </h1>
        <p className="text-sm text-mute mt-1">
          All prices in Naira. Pay with your debit card, bank transfer, or USSD via Paystack.
        </p>
      </div>

      {/* Current plan */}
      <div className="bg-paper border border-line rounded-2xl p-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-mute mb-1">Current plan</p>
          <p className="font-space font-semibold text-ink text-lg" style={{ letterSpacing: "-0.02em" }}>
            {profile?.plan?.toUpperCase() ?? "FREE"}
          </p>
          <p className="text-sm text-mute mt-1">
            {subscription?.current_period_end
              ? `Renews ${new Date(subscription.current_period_end).toLocaleDateString("en-NG")}`
              : isPro ? "Professional plan active." : "You are on the free plan."}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
          isPro ? "bg-accent-tint text-accent-electric" : "bg-surface-low text-mute"
        }`}>
          {isPro ? "Pro" : "Free"}
        </span>
      </div>

      {/* Plan cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.values(PLANS).map((plan) => (
          <PlanCard key={plan.code} plan={plan} isPro={isPro} />
        ))}
      </div>
    </div>
  );
}
