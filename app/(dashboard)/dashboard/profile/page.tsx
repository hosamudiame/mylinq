import type { Metadata } from "next";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { EditProfileForm } from "../settings/edit-profile-form";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("username, display_name, bio")
    .eq("id", user.id)
    .single();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-space font-semibold text-ink text-2xl" style={{ letterSpacing: "-0.03em" }}>
          Profile
        </h1>
        <p className="text-sm text-mute mt-1">Manage your public information and identity.</p>
      </div>

      <div className="grid gap-8">
        <div className="bg-paper border border-line rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-line bg-zinc-50/50">
            <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>Identity</h2>
            <p className="text-sm text-mute mt-0.5">Your public information shown to the world.</p>
          </div>
          <div className="p-8">
            <EditProfileForm 
              initialData={{
                username: profile?.username || "",
                display_name: profile?.display_name || null,
                bio: profile?.bio || null,
              }} 
            />
          </div>
        </div>

        <div className="bg-paper border border-line rounded-2xl overflow-hidden text-mute-alt">
          <div className="px-6 py-5 border-b border-line bg-zinc-50/50">
            <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>Account Details</h2>
            <p className="text-sm mt-0.5">Basic information about your account.</p>
          </div>
          <div className="divide-y divide-line">
            <div className="flex items-center justify-between px-8 py-5">
              <span className="text-sm font-semibold">Email Address</span>
              <span className="text-sm font-bold text-ink">{user.email}</span>
            </div>
            <div className="flex items-center justify-between px-8 py-5">
              <span className="text-sm font-medium">Account ID</span>
              <span className="text-[10px] font-mono tracking-tight">{user.id}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
