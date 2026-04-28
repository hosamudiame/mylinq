import { ExternalLink, ChevronRight } from "lucide-react";
import Link from "next/link";
import { requireUser } from "@/lib/supabase/require-user";
import { createClient } from "@/lib/supabase/server";
import { PUBLIC_HOST } from "@/lib/constants";
import { SignOutButton } from "./_components/signout-button";
import { DashboardNav } from "./_components/dashboard-nav";
import { MobileNav } from "./_components/mobile-nav";
import { MobileHeader } from "./_components/mobile-header";
import { PreviewSidebar } from "./_components/preview-sidebar";
import { DashboardContent } from "./_components/dashboard-content";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const user = await requireUser();
  const { data: profile } = await supabase
    .from("profiles")
    .select("username, display_name, plan")
    .eq("id", user.id)
    .single();

  if (!user) return null;

  const initial = (
    profile?.display_name?.charAt(0) ??
    profile?.username?.charAt(0) ??
    user.email?.charAt(0) ??
    "?"
  ).toUpperCase();

  const username = profile?.username ?? undefined;
  const displayName = profile?.display_name ?? undefined;

  return (
    <div className="min-h-screen bg-white flex text-ink">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-72 shrink-0 sticky top-0 h-screen border-r border-line bg-white">
        {/* Logo */}
        <div className="px-6 h-16 flex items-center border-b border-line shrink-0">
          <Link
            href="/dashboard"
            className="font-space font-bold text-ink text-lg tracking-tight"
          >
            mylinqs<span className="text-accent-electric">.</span>
          </Link>
        </div>

        {/* Identity */}
        <div className="px-4 py-4 border-b border-line shrink-0">
          <Link 
            href="/dashboard/profile" 
            className="flex items-center gap-3 group/id hover:bg-zinc-50 p-2 -m-2 rounded-xl transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-accent-electric text-white flex items-center justify-center font-space font-bold text-sm shrink-0">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-space font-semibold text-ink text-sm truncate leading-tight">
                  {displayName ?? username ?? "Creator"}
                </p>
                {profile?.plan === "free" && (
                  <span className="px-1 py-0.5 rounded-full bg-blue-50 text-[9px] font-bold text-blue-600 border border-blue-100 uppercase tracking-tight shrink-0 leading-none">
                    Free
                  </span>
                )}
              </div>
              {username && (
                <p className="text-xs text-mute truncate">{PUBLIC_HOST}/{username}</p>
              )}
            </div>
            <ChevronRight className="h-4 w-4 text-mute-alt group-hover/id:text-ink transition-colors shrink-0" />
          </Link>
        </div>

        {/* Nav */}
        <div className="flex-1 p-4 overflow-y-auto">
          <DashboardNav />
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-line space-y-1 shrink-0">
          {username && (
            <a
              href={`/${username}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-accent-electric hover:bg-accent-tint transition-colors w-full"
            >
              <ExternalLink className="h-4 w-4 shrink-0" />
              View my page
            </a>
          )}
          <SignOutButton />
        </div>
      </aside>

      {/* Right column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <MobileHeader username={username} />

        <div className="flex-1 flex overflow-hidden">
          <DashboardContent>{children}</DashboardContent>

          {/* Live Preview - Desktop only, hidden on specific pages */}
          {username && <PreviewSidebar username={username} />}
        </div>
        
        {/* Mobile Navigation - Fixed Bottom */}
        <MobileNav 
          initial={initial} 
          username={username} 
          displayName={displayName} 
        />
      </div>
    </div>
  );
}
