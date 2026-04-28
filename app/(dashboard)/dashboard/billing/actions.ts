"use server";

import { requireUser } from "@/lib/supabase/require-user";
import { initializeTransaction, PLANS } from "@/lib/paystack";
import { PUBLIC_URL } from "@/lib/constants";

export async function getCheckoutUrl(planCode: keyof typeof PLANS) {
  const user = await requireUser();
  const plan = PLANS[planCode];

  if (!plan) {
    throw new Error("Invalid plan selected");
  }

  const result = await initializeTransaction({
    email: user.email!,
    amount: plan.amount_kobo,
    callback_url: `${PUBLIC_URL}/dashboard/billing?success=true`,
    metadata: {
      profile_id: user.id,
      plan_code: plan.code,
    },
  });

  return result.authorization_url;
}
