import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProBannerProps {
  pageName: string;
}

export function ProBanner({ pageName }: ProBannerProps) {
  return (
    <div className="w-full flex items-center justify-between gap-3 px-3 py-2 sm:px-4 sm:py-2.5 bg-accent-tint border border-accent-electric/20 rounded-xl group">
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-1.5 h-1.5 rounded-full bg-accent-electric animate-pulse shrink-0 shadow-[0_0_8px_rgba(59,95,255,0.3)]" />
        <p className="text-[10px] sm:text-[11px] font-bold text-accent-electric uppercase tracking-wider sm:tracking-widest leading-none truncate">
          <span className="sm:hidden">Pro plan required</span>
          <span className="hidden sm:inline">Pro plan required. {pageName} are available on the Pro plan.</span>
        </p>
      </div>

      <Link
        href="/dashboard/billing"
        className="flex items-center gap-1 text-[10px] font-black text-accent-electric hover:opacity-70 transition-all shrink-0 uppercase tracking-wider sm:tracking-widest"
      >
        <span className="sm:hidden">Upgrade</span>
        <span className="hidden sm:inline">Upgrade to unlock it</span>
        <ArrowRight className="h-2.5 w-2.5 stroke-[3px] transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
