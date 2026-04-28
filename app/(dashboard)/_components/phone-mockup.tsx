"use client";

import { useEffect, useState } from "react";
import { Loader2, RotateCw, Copy, ExternalLink, Check, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { PUBLIC_URL } from "@/lib/constants";

interface PhoneMockupProps {
  username: string;
}

export function PhoneMockup({ username }: PhoneMockupProps) {
  const [loading, setLoading] = useState(true);
  const [key, setKey] = useState(0);
  const [copied, setCopying] = useState(false);
  
  const url = `/${username}`;
  const fullUrl = `${PUBLIC_URL}/${username}`;

  function refresh() {
    setLoading(true);
    setKey((prev) => prev + 1);
  }

  async function copyLink() {
    await navigator.clipboard.writeText(fullUrl);
    setCopying(true);
    toast.success("Link copied to clipboard");
    setTimeout(() => setCopying(false), 2000);
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full h-full max-h-screen p-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Crisp Browser-style Link Bar */}
      <div className="w-full max-w-[340px] bg-white border border-line/60 rounded-full p-1 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] flex items-center justify-between group/link ring-1 ring-black/[0.01]">
        <div className="flex items-center gap-2.5 px-4 min-w-0">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="text-[13px] font-bold text-ink truncate tracking-tight">
            {PUBLIC_URL.replace(/^https?:\/\//, "")}/{username}
          </span>
        </div>
        <div className="flex items-center gap-0.5 shrink-0">
          <button 
            onClick={copyLink}
            className="p-2.5 rounded-full hover:bg-surface-low text-mute-alt hover:text-accent-electric transition-all active:scale-90"
            title="Copy link"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </button>
          <a 
            href={url}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full hover:bg-surface-low text-mute-alt hover:text-accent-electric transition-all active:scale-90"
            title="Open in new tab"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 py-4">
        {/* Simplified Crisp Mobile Container - Scaleable */}
        <div className="relative w-full max-w-[300px] aspect-[9/18.5] rounded-[3rem] overflow-hidden bg-[#0A0A0B] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] ring-8 ring-zinc-50/50 border border-white/5">
          {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0A0B] z-20">
              <div className="relative">
                <Loader2 className="h-8 w-8 animate-spin text-accent-electric opacity-20" />
                <Smartphone className="h-4 w-4 text-accent-electric absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}
          
          <div className="w-full h-full overflow-hidden no-scrollbar">
            <style dangerouslySetInnerHTML={{ __html: `
              iframe::-webkit-scrollbar { display: none !important; width: 0 !important; }
              iframe { -ms-overflow-style: none !important; scrollbar-width: none !important; }
              .no-scrollbar::-webkit-scrollbar { display: none !important; width: 0 !important; }
              .no-scrollbar { -ms-overflow-style: none !important; scrollbar-width: none !important; }
            `}} />
            <iframe
              key={key}
              src={url}
              scrolling="no"
              className="border-none shadow-inner origin-top-left no-scrollbar overflow-hidden"
              style={{ 
                width: '150.1%', 
                height: '150.1%', 
                transform: 'scale(0.6662)', 
                backgroundColor: '#0A0A0B',
                pointerEvents: loading ? 'none' : 'auto'
              }}
              onLoad={() => setLoading(false)}
            />
          </div>

          {/* Refresh Button */}
          <button 
            onClick={refresh}
            className="absolute bottom-5 right-5 p-3 rounded-2xl bg-zinc-900/90 text-white backdrop-blur-md shadow-lg hover:bg-accent-electric hover:scale-105 active:scale-90 transition-all duration-300 z-30 group border border-white/10"
            title="Refresh preview"
          >
            <RotateCw className={cn("h-4 w-4", loading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Sync Status */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-line/40 shadow-sm shrink-0">
        <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[10px] font-bold text-ink uppercase tracking-widest leading-none">
          Live Preview
        </span>
      </div>
    </div>
  );
}
