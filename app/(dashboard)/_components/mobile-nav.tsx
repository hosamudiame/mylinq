"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Link as LinkIcon, 
  Palette, 
  BarChart3, 
  MoreHorizontal, 
  Globe, 
  CreditCard, 
  Settings,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SignOutButton } from "./signout-button";

interface MobileNavProps {
  initial: string;
  username?: string;
  displayName?: string;
}

export function MobileNav({ initial, username, displayName }: MobileNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Bottom icons (Top 3 most used + More)
  const primaryNav = [
    { href: "/dashboard/links", label: "Links", icon: LinkIcon },
    { href: "/dashboard/appearance", label: "Appearance", icon: Palette },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  ];

  // Collapsed items in the bottom sheet
  const moreNav = [
    { href: "/dashboard/domain", label: "Custom Domain", icon: Globe, subtext: "Connect your professional domain" },
    { href: "/dashboard/billing", label: "Billing", icon: CreditCard, subtext: "Manage plans and payments" },
    { href: "/dashboard/settings", label: "Account Settings", icon: Settings, subtext: "Security and account preferences" },
  ];

  return (
    <>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-line flex items-center justify-around px-2 pb-safe-area-inset-bottom h-16 shadow-[0_-1px_10px_rgba(0,0,0,0.02)]">
        {primaryNav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 min-w-[64px] h-full transition-colors active:scale-95 relative",
                active ? "text-accent-electric" : "text-mute"
              )}
            >
              <item.icon className={cn("h-5 w-5", active && "stroke-[2.5px]")} />
              <span className="text-[10px] font-bold uppercase tracking-tight">{item.label}</span>
            </Link>
          );
        })}
        
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className={cn(
            "flex flex-col items-center justify-center gap-1 min-w-[64px] h-full transition-colors active:scale-95 relative",
            open ? "text-accent-electric" : "text-mute"
          )}>
            <MoreHorizontal className={cn("h-5 w-5", open && "stroke-[2.5px]")} />
            <span className="text-[10px] font-bold uppercase tracking-tight">More</span>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-auto max-h-[85vh] rounded-t-[2.5rem] p-0 border-none bg-white overflow-hidden outline-none ring-0 no-scrollbar">
            <div className="w-12 h-1.5 bg-zinc-200 rounded-full mx-auto mt-4 mb-2" />
            
            <div className="px-6 py-8 flex flex-col gap-6 overflow-y-auto no-scrollbar pb-12">
              {/* Identity Header */}
              <Link 
                href="/dashboard/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 mb-2 px-2 group/id active:opacity-70 transition-opacity"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent-electric text-white flex items-center justify-center font-space font-bold text-xl shrink-0 shadow-lg shadow-accent-electric/20 border-2 border-white">
                  {initial}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-space font-bold text-ink text-lg truncate leading-tight tracking-tight">
                      {displayName ?? username ?? "Creator"}
                    </p>
                  </div>
                  {username && (
                    <p className="text-xs font-medium text-mute truncate uppercase tracking-widest mt-1">
                      {(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "") || "mylinqs.vercel.app"}/{username}
                    </p>
                  )}
                </div>
                <ChevronRight className="h-5 w-5 text-mute-alt" />
              </Link>

              {/* More Menu Items */}
              <div className="flex flex-col gap-1">
                {moreNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between p-4 rounded-[1.5rem] active:bg-zinc-50 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center text-mute border border-line/30 group-active:bg-white group-active:text-accent-electric transition-colors">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-ink tracking-tight leading-tight">{item.label}</span>
                        <span className="text-[11px] font-medium text-mute leading-none mt-1">
                          {item.label === "Account Settings" ? "Security and account preferences" : item.subtext}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-mute-alt transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>

              {/* View Page and Sign Out */}
              <div className="flex flex-col gap-2 pt-2 border-t border-line/40">
                {username && (
                  <a
                    href={`/${username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-[1.5rem] active:bg-zinc-50 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent-tint flex items-center justify-center text-accent-electric border border-accent-electric/10 transition-colors">
                      <ExternalLink className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-ink tracking-tight">View My Page</span>
                      <span className="text-[11px] font-medium text-mute leading-none mt-1 text-emerald-600">Your profile is live</span>
                    </div>
                  </a>
                )}
                <div className="px-2">
                  <SignOutButton />
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
      {/* Spacer to prevent content from being hidden behind fixed nav */}
      <div className="md:hidden h-16" />
    </>
  );
}
