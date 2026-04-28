"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { linkSchema, LinkInput } from "@/lib/validations";
import { FREE_PLAN_LINK_LIMIT } from "@/lib/constants";

export type ActionState = { error?: string };

export async function createLink(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const supabase = await createClient();

  const parsed = linkSchema.safeParse({
    title: formData.get("title"),
    url: formData.get("url"),
    thumbnail_url: formData.get("thumbnail_url") || null,
    is_enabled: true,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();
  if (profileError) return { error: profileError.message };

  const { count, error: countError } = await supabase
    .from("links")
    .select("id", { count: "exact", head: true })
    .eq("profile_id", user.id);
  if (countError) return { error: countError.message };

  if (profile.plan === "free" && (count ?? 0) >= FREE_PLAN_LINK_LIMIT) {
    return { error: "Free plan limit reached. Upgrade to add more links." };
  }

  const { data: last } = await supabase
    .from("links")
    .select("position")
    .eq("profile_id", user.id)
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();
  const nextPosition = (last?.position ?? -1) + 1;

  const { error: insertError } = await supabase.from("links").insert({
    profile_id: user.id,
    title: parsed.data.title,
    url: parsed.data.url,
    thumbnail_url: parsed.data.thumbnail_url,
    position: nextPosition,
    is_enabled: parsed.data.is_enabled,
  });
  if (insertError) return { error: insertError.message };

  revalidatePath("/dashboard/links");
  return {};
}

export async function updateLink(
  linkId: string,
  data: Partial<LinkInput>,
): Promise<ActionState> {
  const user = await requireUser();
  const supabase = await createClient();

  const { error } = await supabase
    .from("links")
    .update(data)
    .eq("id", linkId)
    .eq("profile_id", user.id);

  if (error) return { error: error.message };

  revalidatePath("/dashboard/links");
  return {};
}

export async function toggleLink(
  linkId: string,
  isEnabled: boolean,
): Promise<ActionState> {
  return updateLink(linkId, { is_enabled: isEnabled });
}

export async function deleteLink(linkId: string): Promise<ActionState> {
  const user = await requireUser();
  const supabase = await createClient();

  const { error } = await supabase
    .from("links")
    .delete()
    .eq("id", linkId)
    .eq("profile_id", user.id);

  if (error) return { error: error.message };

  revalidatePath("/dashboard/links");
  return {};
}

export async function reorderLinks(linkIds: string[]): Promise<ActionState> {
  const user = await requireUser();
  const supabase = await createClient();

  // Sequential updates for simplicity.
  // For production with many links, a stored procedure or bulk upsert would be better.
  const updates = linkIds.map((id, index) =>
    supabase
      .from("links")
      .update({ position: index })
      .eq("id", id)
      .eq("profile_id", user.id),
  );

  const results = await Promise.all(updates);
  const error = results.find((r) => r.error)?.error;

  if (error) return { error: error.message };

  revalidatePath("/dashboard/links");
  return {};
}
