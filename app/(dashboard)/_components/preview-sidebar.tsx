"use client";

import { usePathname } from "next/navigation";
import { PhoneMockup } from "./phone-mockup";
import { useEffect, useState } from "react";

interface PreviewSidebarProps {
  username: string;
}

export function PreviewSidebar({ username }: PreviewSidebarProps) {
  const pathname = usePathname();
  const [isDesktop, setIsDesktop] = useState(false);
  const showPreview = pathname === "/dashboard/links" || pathname === "/dashboard/appearance";

  useEffect(() => {
    // Check if we are on desktop on mount and when window resizes
    const checkSize = () => setIsDesktop(window.innerWidth >= 1280);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  if (!showPreview || !isDesktop) return null;

  return (
    <aside className="hidden xl:flex w-[500px] shrink-0 border-l border-line/60 bg-zinc-50/50 items-center justify-center p-12 sticky top-0 h-screen overflow-hidden no-scrollbar">
      <PhoneMockup username={username} />
    </aside>
  );
}
