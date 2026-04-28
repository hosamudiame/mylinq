"use client";

import { useState, useTransition } from "react";
import { formatNaira, PLANS } from "@/lib/paystack";
import { getCheckoutUrl } from "./actions";
import { toast } from "sonner";

interface PlanCardProps {
  plan: typeof PLANS[keyof typeof PLANS];
  isPro: boolean;
}

export function PlanCard({ plan, isPro }: PlanCardProps) {
  const [pending, startTransition] = useTransition();

  function handleUpgrade() {
    startTransition(async () => {
      try {
        const url = await getCheckoutUrl(plan.code as any);
        // Open in new tab
        window.open(url, "_blank", "noopener,noreferrer");
        toast.info("Opening Paystack checkout...");
      } catch (error: any) {
        toast.error(error.message || "Failed to initialize payment");
      }
    });
  }

  return (
    <div className="bg-paper border border-line rounded-2xl p-6 flex flex-col gap-4">
      <div>
        <p className="font-space font-semibold text-ink text-lg" style={{ letterSpacing: "-0.02em" }}>
          {plan.name}
        </p>
        <p className="font-space font-semibold text-ink text-3xl mt-1" style={{ letterSpacing: "-0.03em" }}>
          {formatNaira(plan.amount_kobo)}
        </p>
      </div>
      
      <button
        onClick={handleUpgrade}
        disabled={isPro || pending}
        className="h-11 w-full bg-ink text-white rounded-xl text-sm font-semibold hover:bg-accent-electric transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPro ? "Plan Active" : pending ? "Initializing..." : "Upgrade Now"}
      </button>
    </div>
  );
}
