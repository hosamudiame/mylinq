"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface DashboardContentProps {
  children: React.ReactNode;
}

export function DashboardContent({ children }: DashboardContentProps) {
  const pathname = usePathname();
  const showPreview = pathname.startsWith("/dashboard/links") || pathname.startsWith("/dashboard/appearance");

  return (
    <main className="flex-1 px-5 py-7 md:pl-10 md:pr-12 md:py-10 w-full overflow-y-auto bg-white no-scrollbar">
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        showPreview ? "max-w-5xl" : "max-w-full"
      )}>
        {children}
      </div>
    </main>
  );
}
