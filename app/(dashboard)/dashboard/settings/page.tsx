"use client";

import { useState, useTransition } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Bell,
  Camera,
  PlayCircle,
  Music,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/browser";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const [isDeleting, setIsDeleting] = useState(false);
  const [pending, startTransition] = useTransition();
  const supabase = createClient();

  async function handleResetPassword() {
    // Re-verify user to ensure fresh email string for TypeScript
    const { data: { user } } = await supabase.auth.getUser();
    const email = user?.email;
    if (!email) return;

    startTransition(async () => {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard/settings`,
      });

      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Password reset email sent!");
      }
    });
  }

  async function handleDeleteAccount() {
    startTransition(async () => {
      toast.error("Account deletion requires additional verification. Please contact support.");
      setIsDeleting(false);
    });
  }

  const integrations = [
    { 
      name: "Instagram", 
      icon: Camera, 
      color: "text-pink-600", 
      bg: "bg-pink-50",
      description: "Auto-reply to comments and shoppable posts."
    },
    { 
      name: "TikTok", 
      icon: Music, 
      color: "text-zinc-900", 
      bg: "bg-zinc-100",
      description: "Compare analytics and sync content."
    },
    { 
      name: "YouTube", 
      icon: PlayCircle, 
      color: "text-red-600", 
      bg: "bg-red-50",
      description: "Display latest videos on your profile."
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-space font-semibold text-ink text-2xl" style={{ letterSpacing: "-0.03em" }}>
          Settings
        </h1>
        <p className="text-sm text-mute mt-1">Manage your security, integrations, and preferences.</p>
      </div>

      <div className="grid gap-8">
        {/* Integrations Card */}
        <div className="bg-paper border border-line rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-line bg-zinc-50/50 flex items-center gap-3">
            <Share2 className="h-5 w-5 text-ink" />
            <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>Integrations</h2>
          </div>
          <div className="p-3 sm:p-6">
            <p className="hidden sm:block text-sm text-mute mb-6 px-2">
              Display your social content, compare your analytics, create shoppable posts, and auto-reply to comments.
            </p>
            <div className="grid gap-2 sm:gap-3">
              {integrations.map((app) => (
                <div key={app.name} className="flex items-center justify-between gap-3 p-3 sm:p-4 bg-zinc-50/30 border border-line/50 rounded-xl">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg ${app.bg} ${app.color} flex items-center justify-center border border-line/20 shrink-0`}>
                      <app.icon className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-semibold text-ink">{app.name}</span>
                      <span className="hidden sm:block text-[11px] text-mute">{app.description}</span>
                    </div>
                  </div>
                  <button className="h-8 px-3 sm:px-4 bg-white border border-line rounded-lg text-[12px] font-bold text-ink hover:border-ink transition-all active:scale-95 shrink-0">
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security Card */}
        <div className="bg-paper border border-line rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-line bg-zinc-50/50 flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-ink" />
            <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>Account Security</h2>
          </div>
          <div className="divide-y divide-line">
            <div className="flex items-center justify-between px-4 sm:px-8 py-5 transition-colors hover:bg-zinc-50/30">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-mute">Password</span>
                <span className="text-[13px] font-bold text-ink">Update your security</span>
              </div>
              <button
                onClick={handleResetPassword}
                disabled={pending}
                className="h-8 px-4 bg-white border border-line rounded-lg text-[12px] font-bold text-ink hover:border-ink transition-all active:scale-95 disabled:opacity-50 shrink-0"
              >
                Change
              </button>
            </div>
            <div className="flex items-center justify-between px-4 sm:px-8 py-5 transition-colors hover:bg-zinc-50/30">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-mute">Two-Factor Auth</span>
                <span className="text-[13px] font-bold text-ink">Extra protection</span>
              </div>
              <Switch disabled />
            </div>
          </div>
        </div>

        {/* Preferences Card */}
        <div className="bg-paper border border-line rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-line bg-zinc-50/50 flex items-center gap-3">
            <Bell className="h-5 w-5 text-ink" />
            <h2 className="font-space font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>Preferences</h2>
          </div>
          <div className="divide-y divide-line">
            <div className="flex items-center justify-between px-4 sm:px-8 py-5 transition-colors hover:bg-zinc-50/30">
              <span className="text-sm font-semibold text-mute">Marketing Emails</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between px-4 sm:px-8 py-5 transition-colors hover:bg-zinc-50/30">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-mute">Show mylinqs Branding</span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-accent-electric bg-accent-tint px-1.5 py-0.5 rounded">Pro</span>
              </div>
              <Switch disabled />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-paper border border-red-100 rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-red-100 bg-red-50/50 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <h2 className="font-space font-semibold text-red-600" style={{ letterSpacing: "-0.02em" }}>Danger Zone</h2>
          </div>
          <div className="px-4 sm:px-8 py-6 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-red-600">Delete Account</span>
              <span className="text-[13px] text-mute">Irreversible account removal</span>
            </div>
            <button 
              onClick={() => setIsDeleting(true)}
              className="h-10 px-6 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-all active:scale-95 shadow-lg shadow-red-500/10"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <Dialog open={isDeleting} onOpenChange={setIsDeleting}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete account</DialogTitle>
            <DialogDescription>
              Are you absolutely sure? This will delete your profile, links, and analytics forever.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <button
              onClick={() => setIsDeleting(false)}
              disabled={pending}
              className="h-10 px-5 rounded-xl text-sm font-semibold text-mute hover:text-ink hover:bg-surface-low transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteAccount}
              disabled={pending}
              className="h-10 px-5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors disabled:opacity-60"
            >
              {pending ? "Deleting…" : "Delete"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
