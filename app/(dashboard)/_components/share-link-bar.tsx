"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { PUBLIC_URL, PUBLIC_HOST } from "@/lib/constants";

export function ShareLinkBar({ username }: { username: string }) {
  const [copied, setCopied] = useState(false);
  const url = `${PUBLIC_HOST}/${username}`;
  const fullUrl = `${PUBLIC_URL}/${username}`;

  function copyLink() {
    navigator.clipboard.writeText(fullUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="flex items-center gap-0 h-10 rounded-xl border border-line bg-paper overflow-hidden">
      <span className="flex-1 px-4 text-sm text-mute truncate">{url}</span>

      <button
        onClick={copyLink}
        className={`h-full px-3 flex items-center gap-1.5 text-xs font-semibold border-l border-line transition-colors shrink-0 ${
          copied
            ? "text-emerald-600 bg-emerald-50"
            : "text-mute hover:text-ink hover:bg-surface-low"
        }`}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
      </button>

      <a
        href={fullUrl}
        target="_blank"
        rel="noreferrer"
        className="h-full px-3 flex items-center border-l border-line text-mute hover:text-ink hover:bg-surface-low transition-colors shrink-0"
      >
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
