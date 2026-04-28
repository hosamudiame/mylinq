"use client";

import Link from "next/link";
import { Share } from "lucide-react";
import { toast } from "sonner";
import { PUBLIC_URL } from "@/lib/constants";

interface MobileHeaderProps {
  username?: string;
}

export function MobileHeader({ username }: MobileHeaderProps) {
  async function handleShare() {
    if (!username) return;
    
    const shareData = {
      title: "mylinqs",
      text: `Check out my mylinqs profile!`,
      url: `${PUBLIC_URL}/${username}`,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("Link copied to clipboard");
      }
    } catch (err) {
      // Ignore abort errors
    }
  }

  return (
    <header className="md:hidden flex h-16 items-center justify-between px-6 bg-white">
      <Link
        href="/dashboard"
        className="font-space font-bold text-ink text-xl tracking-tighter transition-opacity hover:opacity-80"
      >
        mylinqs<span className="text-accent-electric">.</span>
      </Link>

      {username && (
        <button
          onClick={handleShare}
          className="text-mute-alt hover:text-ink active:scale-90 transition-all p-2 -mr-2"
          title="Share profile"
        >
          <Share className="h-5 w-5" />
        </button>
      )}
    </header>
  );
}
