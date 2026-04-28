"use client";

import { usePathname } from "next/navigation";
import { PhoneMockup } from "./phone-mockup";
import { useEffect, useState } from "react";

interface PreviewSidebarProps {
  username: string;
}

export function PreviewSidebar({ username }: PreviewSidebarProps) {
  const pathname = usePathname();
  
  // Matches /dashboard/links or /dashboard/appearance (and sub-paths)
  const showPreview = pathname.startsWith("/dashboard/links") || pathname.startsWith("/dashboard/appearance");

  if (!showPreview) return null;

  return (
    <aside className="hidden lg:flex w-[400px] xl:w-[500px] shrink-0 border-l border-line bg-zinc-50/30 items-center justify-center p-4 xl:p-8 sticky top-0 h-screen overflow-hidden">
      <div className="w-full h-full max-w-sm">
        <PhoneMockup username={username} />
      </div>
    </aside>
  );
}
