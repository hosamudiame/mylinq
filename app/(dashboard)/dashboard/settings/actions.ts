"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { profileSchema } from "@/lib/validations";
import { ActionState } from "../links/actions";

export async function updateProfile(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const supabase = await createClient();

  const bio = formData.get("bio") as string;
  const displayName = formData.get("display_name") as string;
  const username = formData.get("username") as string;

  const parsed = profileSchema.safeParse({
    username,
    display_name: displayName || null,
    bio: bio || null,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: parsed.data.display_name,
      bio: parsed.data.bio,
      username: parsed.data.username,
    })
    .eq("id", user.id);

  if (error) {
    if (error.code === "23505") {
      return { error: "That username is already taken." };
    }
    return { error: error.message };
  }

  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard/appearance");
  revalidatePath(`/${parsed.data.username}`);
  return {};
}
