"use client";

import { useState, useTransition, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/browser";
import { signupSchema } from "@/lib/validations";

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState(searchParams.get("username") || "");
  const [bio, setBio] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const userParam = searchParams.get("username");
    if (userParam) setUsername(userParam.toLowerCase());
  }, [searchParams]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = signupSchema.safeParse({ email, password, username, bio });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check your inputs");
      return;
    }

    startTransition(async () => {
      const supabase = createClient();

      const { data: existing, error: lookupError } = await supabase
        .from("profiles")
        .select("username")
        .eq("username", parsed.data.username)
        .maybeSingle();
      if (lookupError) { toast.error(lookupError.message); return; }
      if (existing) { toast.error("That username is already taken."); return; }

      const { data, error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: { 
            username: parsed.data.username,
            bio: parsed.data.bio,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) { toast.error(error.message); return; }

      if (data.session) {
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      toast.success("Check your email to confirm your account.");
      router.replace("/login");
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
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
            autoComplete="username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
            placeholder="yourname"
            className="flex-1 px-3 text-sm text-ink placeholder:text-mute-alt bg-transparent focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="bio" className="text-sm font-semibold text-ink-secondary">
          Bio
        </label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell your audience about yourself..."
          maxLength={240}
          className="min-h-[100px] p-4 rounded-xl border border-line bg-white text-ink placeholder:text-mute-alt focus:outline-none focus:ring-2 focus:ring-accent-electric focus:border-transparent text-sm transition-shadow resize-none"
        />
        <p className="text-right text-[10px] text-mute uppercase tracking-widest px-1">
          {bio.length} / 240
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-semibold text-ink-secondary">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-12 px-4 rounded-xl border border-line bg-white text-ink placeholder:text-mute-alt focus:outline-none focus:ring-2 focus:ring-accent-electric focus:border-transparent text-sm transition-shadow"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-semibold text-ink-secondary">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="min. 8 characters"
          className="h-12 px-4 rounded-xl border border-line bg-white text-ink placeholder:text-mute-alt focus:outline-none focus:ring-2 focus:ring-accent-electric focus:border-transparent text-sm transition-shadow"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="h-12 w-full bg-ink text-white rounded-xl font-semibold text-sm hover:bg-accent-electric transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed mt-1"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
