import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { TrackedLink } from "./tracked-link";
import { TrackPageView } from "./track-page-view";
import { cn } from "@/lib/utils";

type Props = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, bio, avatar_url")
    .eq("username", username)
    .maybeSingle();

  if (!profile) return { title: "Not found" };

  return {
    title: profile.display_name ?? username,
    description: profile.bio ?? `${username} on mylinqs`,
    openGraph: {
      title: profile.display_name ?? username,
      description: profile.bio ?? undefined,
      images: profile.avatar_url ? [profile.avatar_url] : undefined,
    },
  };
}

function getFaviconUrl(url: string) {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  } catch (e) {
    return null;
  }
}

export default async function PublicProfilePage({ params }: Props) {
  const { username } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, username, display_name, bio, avatar_url, theme")
    .eq("username", username)
    .maybeSingle();

  if (!profile) notFound();

  const now = new Date().toISOString();
  const { data: links } = await supabase
    .from("links")
    .select("id, title, url, thumbnail_url, position")
    .eq("profile_id", profile.id)
    .eq("is_enabled", true)
    .or(`scheduled_start.is.null,scheduled_start.lte.${now}`)
    .or(`scheduled_end.is.null,scheduled_end.gte.${now}`)
    .order("position", { ascending: true });

  // Base theme colors for Black Theme
  const background = "#0A0A0B";
  const foreground = "#FFFFFF";

  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ backgroundColor: background, color: foreground }}>
      <TrackPageView profileId={profile.id} />

      {/* Top Navigation Shell */}
      <header className="bg-transparent backdrop-blur-[20px] top-0 sticky z-50">
        <div className="flex justify-center items-center h-20 px-6 max-w-[1280px] mx-auto">
          <div className="font-space text-2xl font-bold text-white tracking-tight">
            mylinqs<span className="text-[#3B5FFF]">.</span>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-[600px] mx-auto px-6 py-12">
        {/* Profile Header */}
        <section className="flex flex-col items-center text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="relative mb-6">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-[#1A1B1E] shadow-2xl relative ring-1 ring-white/10">
              {profile.avatar_url ? (
                <Image
                  src={profile.avatar_url}
                  alt={profile.display_name ?? profile.username}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#1A1B1E] text-3xl font-space font-bold text-white">
                  {(profile.display_name ?? profile.username).charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="absolute bottom-0 right-0 bg-[#3B5FFF] text-white p-1.5 rounded-full border-2 border-[#0A0A0B] flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            </div>
          </div>
          <h1 className="font-space text-2xl md:text-[32px] font-bold text-white mb-1 tracking-[-0.03em] leading-[1.05]">
            @{profile.username}
          </h1>
          {profile.bio && (
            <p className="font-sans font-normal text-zinc-400 text-[20px] max-w-[340px] leading-[1.5] tracking-[-0.005em]">
              {profile.bio}
            </p>
          )}
        </section>

        {/* Link List */}
        <div className="flex flex-col gap-4 mb-12">
          {(links ?? []).map((link, index) => {
            const favicon = getFaviconUrl(link.url);

            return (
              <TrackedLink
                key={link.id}
                profileId={profile.id}
                linkId={link.id}
                href={link.url}
                className="group relative flex items-center justify-between p-6 transition-all duration-300 active:translate-y-[-2px] rounded-xl bg-[#1A1B1E] border border-[#2F3130] shadow-sm hover:border-[#3B5FFF] hover:shadow-md animate-in fade-in slide-in-from-bottom-6 fill-mode-both"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg shrink-0 transition-transform duration-500 group-hover:scale-110 overflow-hidden bg-black/20 border border-white/5">
                    {link.thumbnail_url ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={link.thumbnail_url} alt="" className="w-full h-full object-cover" />
                    ) : favicon ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={favicon} alt="" className="w-6 h-6 object-contain" />
                    ) : (
                      <span className="material-symbols-outlined text-[28px] text-white/40">link</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="block font-space text-[18px] font-bold leading-tight truncate transition-colors text-white group-hover:text-[#3B5FFF]">
                      {link.title}
                    </span>
                    <span className="block text-[14px] font-medium truncate mt-0.5 text-zinc-500">
                      {link.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                    </span>
                  </div>
                </div>

                <span className="material-symbols-outlined transition-colors group-hover:translate-x-1 text-zinc-600 group-hover:text-white">
                  arrow_forward
                </span>
              </TrackedLink>
            );
          })}
        </div>

        {(!links || links.length === 0) && (
          <div className="flex flex-col items-center gap-4 text-center opacity-20 py-20">
             <span className="material-symbols-outlined text-4xl">link_off</span>
             <p className="font-space font-bold uppercase tracking-widest text-sm">No links yet</p>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-center pb-12">
          <Link 
            href="/" 
            className="font-space font-bold text-white text-sm tracking-tight hover:opacity-80 transition-opacity"
          >
            mylinqs<span className="text-[#3B5FFF]">.</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
