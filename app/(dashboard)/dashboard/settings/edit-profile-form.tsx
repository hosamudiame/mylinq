"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { updateProfile } from "./actions";
import { Button } from "@/components/ui/button";

interface EditProfileFormProps {
  initialData: {
    username: string;
    display_name: string | null;
    bio: string | null;
  };
}

export function EditProfileForm({ initialData }: EditProfileFormProps) {
  const [pending, startTransition] = useTransition();
  const [bio, setBio] = useState(initialData.bio || "");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await updateProfile({}, formData);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Profile updated");
      }
    });
  }

  const inputCls =
    "h-12 px-4 rounded-xl border border-line bg-white text-ink placeholder:text-mute-alt focus:outline-none focus:ring-2 focus:ring-accent-electric focus:border-transparent text-sm transition-shadow w-full";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="username" className="text-sm font-semibold text-ink-secondary">
          Username
        </label>
        <div className="flex h-12 rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-accent-electric focus-within:border-transparent transition-shadow overflow-hidden">
          <span className="flex items-center px-4 text-sm text-mute-alt border-r border-line bg-surface-low select-none whitespace-nowrap">
            {(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "") || "mylinqs.vercel.app"}/
          </span>
          <input
            id="username"
            name="username"
            autoComplete="username"
            required
            defaultValue={initialData.username}
            className="flex-1 px-3 text-sm text-ink placeholder:text-mute-alt bg-transparent focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="display_name" className="text-sm font-semibold text-ink-secondary">
          Display Name
        </label>
        <input
          id="display_name"
          name="display_name"
          defaultValue={initialData.display_name || ""}
          placeholder="Your name"
          className={inputCls}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="bio" className="text-sm font-semibold text-ink-secondary">
          Bio
        </label>
        <textarea
          id="bio"
          name="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell your audience about yourself..."
          maxLength={240}
          className="min-h-[120px] p-4 rounded-xl border border-line bg-white text-ink placeholder:text-mute-alt focus:outline-none focus:ring-2 focus:ring-accent-electric focus:border-transparent text-sm transition-shadow resize-none"
        />
        <p className="text-right text-[10px] text-mute uppercase tracking-widest px-1 mt-1">
          {bio.length} / 240
        </p>
      </div>

      <div className="flex justify-end mt-2">
        <Button
          type="submit"
          disabled={pending}
          className="h-11 px-8 bg-ink text-white rounded-xl font-semibold text-sm hover:bg-accent-electric transition-all active:scale-95 disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
