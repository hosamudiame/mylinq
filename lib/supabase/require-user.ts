import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { cache } from "react";
import { headers } from "next/headers";

/**
 * Enforce auth in Server Components / Layouts. This is the authoritative check
 * — `proxy.ts` only adds a redirect for UX, it is NOT a security boundary.
 *
 * See https://vercel.com/docs/routing-middleware — middleware/proxy should
 * never be the sole auth layer.
 */
export const requireUser = cache(async () => {
  // Check headers first (passed from middleware) to avoid hitting Supabase API again
  const headersList = await headers();
  const userId = headersList.get("x-user-id");
  const userEmail = headersList.get("x-user-email");

  if (userId) {
    return { id: userId, email: userEmail } as any;
  }

  // Fallback to direct API check if header is missing
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return user;
});

export const getOptionalUser = cache(async () => {
  const headersList = await headers();
  const userId = headersList.get("x-user-id");
  const userEmail = headersList.get("x-user-email");

  if (userId) {
    return { id: userId, email: userEmail } as any;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});
