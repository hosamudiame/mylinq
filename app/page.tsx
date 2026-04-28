/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { UsernameInput } from "./_components/username-input";

const proFeatures = [
  "Everything in Basic",
  "Direct Payment Integrations",
  "Advanced Analytics (Lifetime)",
  "Remove mylinqs Branding",
  "Priority Support",
];

export default function Home() {
  return (
    <div className="bg-bg-brand text-ink overflow-x-hidden">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-[20px] top-0 sticky z-50 border-b border-line">
        <div className="content-container flex justify-between items-center h-16">
          <div className="font-space text-2xl font-bold text-ink tracking-tight">
            mylinqs<span className="text-accent-electric">.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-ink-secondary text-sm font-semibold hover:text-ink transition-colors px-3 py-2"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-ink text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-accent-electric transition-all duration-300 active:scale-95"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-gradient">
          <div className="content-container pt-16 pb-12 min-h-[600px] flex flex-col justify-center">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-tint border border-accent-electric/20 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-accent-electric" />
                <span className="text-xs font-semibold text-accent-electric uppercase tracking-widest">
                  Built for Africa
                </span>
              </div>

              <h1 className="font-space font-semibold text-ink mb-6"
                style={{ fontSize: "clamp(56px, 8vw, 120px)", lineHeight: 0.94, letterSpacing: "-0.055em" }}>
                One link.<br />Every story.
              </h1>

              <p className="text-xl leading-relaxed text-mute max-w-2xl mb-8" style={{ letterSpacing: "-0.005em" }}>
                The link-in-bio builder for Nigeria&apos;s creative economy. Connect your music, your storefront,
                and your social universe in 60 seconds.
              </p>

              <UsernameInput />

              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[
                    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuArFKmqPz34KtGrTWTvVL4yDpwJS1F4ZtZCW1-7gYE4LQ-X3t6IwlmlPuGywe3R5Fxqv9Od0gIwABgHp7MvscO1dKOf4zTJlYwxQgMwV9cuCkvdUH3mvfSHdJ_HhXPGoIQJxh_xpI_2JdmxE1YyUpso-0XK7RYhWc1JTytksF84aCowOVWrUuPHitiMnkIYWWyEFJnc_LE6FoWj7UZJd9xtV6A2MbAZYeRpg7NAvwT5nelyBnP3HfPR1RzuBTZmexsRsX4skGUD08GI", alt: "Nigerian creator" },
                    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAd9sOFazsGPB--rFjgnYeK4FMRvxq9x2VJhwmc1VfgPm3qu_K7ZIG3W8EDIZbKzQePKcXGL2VX4wfKBAfz8sNCUatOYvmHUvSvrP-xR9wdeP8iezOju43PcA0ge4wu2ZcBpCuTMzTd-jr50VPwDIq-PiA1nmv-o_NFNd3gl2QByDZMFMiTCQMmtntZVz9v-BXWKKjpR8SWyDvnQou2Q8flnO5nF8aFWksaU_ScmDKlssbaEtSc-jCuf_TrgzMEfEz5IPa8n6iU0lLz", alt: "Nigerian artist" },
                    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGYLY7oF5lfEVEjzBPcf-mrpkCGV43O6UZs9EhiGNHzAg4dGi4FCUbtt5EV59bKcZrQIvMBYXV5dXC5iCzqHeHJNhMfg1eZ_rl1ILzJqpivndGYRFSPX8_ea84K7fjkC-pjovmc0aTvg0NPBcHyxa35eXiGzdlUQK3gGe93qh1bM8-COE_A5aw9OD_OW7TMfaebnj6-o02sKE7ol5-OtTU54uu7Gbbg-MHANZ73zps36WzMygAUmAsKDL81HRpKHW31IguWOq6kVaV", alt: "African creator" },
                  ].map((a, i) => (
                    <img key={i} src={a.src} alt={a.alt} className="w-12 h-12 rounded-full border-4 border-white object-cover" />
                  ))}
                </div>
                <p className="text-sm font-medium text-mute-alt">Joined by 10k+ Nigerian creators</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="border-t border-line">
          <div className="content-container py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
              <div>
                <h2 className="font-space font-semibold text-ink" style={{ fontSize: "clamp(36px,4vw,48px)", letterSpacing: "-0.035em", lineHeight: 1.02 }}>
                  Built for the hustle.
                </h2>
                <p className="text-mute text-xl mt-2">Tools that understand the local creative ecosystem.</p>
              </div>
              <div className="h-px bg-line flex-grow mx-8 hidden lg:block" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Link Management — wide */}
              <div className="md:col-span-8 bg-paper border border-line rounded-3xl p-8 flex flex-col justify-between overflow-hidden group transition-all duration-500 hover:border-accent-electric/30">
                <div>
                  <div className="w-12 h-12 bg-accent-tint rounded-xl flex items-center justify-center text-accent-electric mb-6">
                    <span className="material-symbols-outlined">link</span>
                  </div>
                  <h3 className="font-space font-semibold text-ink mb-3" style={{ fontSize: 32, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                    Link Management
                  </h3>
                  <p className="text-mute max-w-md leading-relaxed">
                    Organize your entire digital life. Storefronts, music platforms, and social links in a unified, customizable stack that converts.
                  </p>
                </div>
                <div className="mt-8 bg-surface-low rounded-xl p-4 border border-line-alt">
                  <div className="space-y-3">
                    {[
                      { icon: "shopping_bag", label: "Flutterwave Store", iconClass: "text-accent-electric" },
                      { icon: "music_note", label: "New Single: Echoes of Eko", iconClass: "text-blue-600" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-4 bg-white p-4 rounded-lg border border-line hover:pl-[18px] transition-all duration-300">
                        <span className={`material-symbols-outlined ${item.iconClass}`}>{item.icon}</span>
                        <span className="font-semibold flex-grow text-sm">{item.label}</span>
                        <span className="material-symbols-outlined text-mute-alt">drag_handle</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Real-time Stats — narrow dark */}
              <div className="md:col-span-4 bg-ink text-white rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined">leaderboard</span>
                  </div>
                  <h3 className="font-space font-semibold mb-3" style={{ fontSize: 32, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                    Real-time Stats
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">Know who&apos;s visiting, where they&apos;re clicking, and how they find you.</p>
                </div>
                <div className="mt-8 relative z-10">
                  <div className="font-space font-semibold text-[40px] leading-none mb-1" style={{ letterSpacing: "-0.035em" }}>2.4k</div>
                  <div className="flex items-center gap-2 text-accent-electric text-xs font-semibold uppercase tracking-widest">
                    <span className="material-symbols-outlined text-sm">trending_up</span>
                    <span>+18% THIS WEEK</span>
                  </div>
                  <div className="mt-6 flex items-end gap-1 h-20">
                    <div className="bg-accent-electric/30 w-full h-[40%] rounded-t-sm" />
                    <div className="bg-accent-electric/50 w-full h-[60%] rounded-t-sm" />
                    <div className="bg-accent-electric/40 w-full h-[50%] rounded-t-sm" />
                    <div className="bg-accent-electric w-full h-[90%] rounded-t-sm" />
                    <div className="bg-accent-electric/70 w-full h-[70%] rounded-t-sm" />
                  </div>
                </div>
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent-electric opacity-10 blur-3xl group-hover:opacity-20 transition-opacity" />
              </div>

              {/* Local Direct Pay — narrow */}
              <div className="md:col-span-4 bg-paper border border-line rounded-3xl p-8 flex flex-col transition-all duration-500 hover:border-accent-electric/30">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-ink border border-line mb-6">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <h3 className="font-space font-semibold text-ink mb-3" style={{ fontSize: 32, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                  Local Direct Pay
                </h3>
                <p className="text-mute leading-relaxed">Accept tips and payments directly via Paystack or Flutterwave. No hidden fees.</p>
              </div>

              {/* Unlimited Style — wide */}
              <div className="md:col-span-8 bg-paper border border-line rounded-3xl p-8 flex flex-col md:flex-row items-center gap-10">
                <div className="flex-1">
                  <div className="w-12 h-12 bg-accent-tint rounded-xl flex items-center justify-center text-accent-electric mb-6">
                    <span className="material-symbols-outlined">palette</span>
                  </div>
                  <h3 className="font-space font-semibold text-ink mb-3" style={{ fontSize: 32, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                    Unlimited Style
                  </h3>
                  <p className="text-mute leading-relaxed">Match your profile to your brand aesthetic. From minimalist monochrome to vibrant themes.</p>
                </div>
                <div className="flex-1 w-full grid grid-cols-2 gap-4">
                  <div className="aspect-square bg-zinc-50 border-2 border-accent-electric rounded-2xl flex items-center justify-center p-4">
                    <div className="w-full h-full rounded-lg bg-accent-electric/10 border border-accent-electric/20 flex flex-col gap-2 p-2">
                      <div className="w-1/2 h-2 bg-accent-electric rounded" />
                      <div className="w-full h-8 bg-accent-electric rounded" />
                      <div className="w-full h-8 bg-accent-electric rounded" />
                    </div>
                  </div>
                  <div className="aspect-square bg-ink rounded-2xl flex items-center justify-center p-4">
                    <div className="w-full h-full rounded-lg bg-white/10 flex flex-col gap-2 p-2">
                      <div className="w-1/2 h-2 bg-white/20 rounded" />
                      <div className="w-full h-8 bg-white/20 rounded" />
                      <div className="w-full h-8 bg-white/20 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="border-t border-line">
          <div className="content-container py-16">
            <div className="max-w-4xl mb-10">
              <div className="inline-flex items-center gap-2 text-accent-electric font-semibold text-sm uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-accent-electric" />
                Pricing
              </div>
              <h2 className="font-space font-semibold text-ink" style={{ fontSize: "clamp(36px,4vw,48px)", letterSpacing: "-0.035em", lineHeight: 1.02 }}>
                Simple pricing for<br />every stage of growth.
              </h2>
              <p className="text-mute text-xl mt-3">Start for free, scale when you&apos;re ready.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Basic */}
              <div className="price-tier p-8 rounded-[32px] border border-line bg-paper flex flex-col justify-between">
                <div>
                  <p className="font-space text-mute-alt text-sm uppercase tracking-widest mb-2">Basic</p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-space font-semibold text-ink" style={{ fontSize: 48, letterSpacing: "-0.035em", lineHeight: 1 }}>Free</span>
                  </div>
                  <p className="text-mute text-sm mb-8">Essential tools for creators just starting their journey.</p>
                  <ul className="checkmark-list space-y-3 mb-10">
                    {["Unlimited social links", "Standard themes", "Basic analytics (7 days)", "mylinqs branding"].map((item) => (
                      <li key={item} className="pl-8 text-ink font-medium">{item}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/signup"
                  className="block w-full py-3.5 bg-ink text-white rounded-xl font-space font-semibold text-lg hover:bg-accent-electric transition-all duration-300 text-center"
                >
                  Get Started
                </Link>
              </div>

              {/* Pro */}
              <div className="price-tier p-8 rounded-[32px] bg-ink text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                <div className="absolute top-6 right-6 px-4 py-1 bg-accent-electric rounded-full text-[10px] font-bold uppercase tracking-tighter">
                  Most Popular
                </div>
                <div className="relative z-10">
                  <p className="font-space text-accent-tint text-sm uppercase tracking-widest mb-2">Pro</p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-space font-semibold" style={{ fontSize: 48, letterSpacing: "-0.035em", lineHeight: 1 }}>₦5,000</span>
                    <span className="text-zinc-400 font-semibold text-sm">/month</span>
                  </div>
                  <p className="text-zinc-400 text-sm mb-8">Advanced features to supercharge your brand and maximize conversions.</p>
                  <ul className="space-y-3 mb-10">
                    {proFeatures.map((item) => (
                      <li key={item} className="pl-8 relative text-white font-medium">
                        <span className="absolute left-0 top-1.5 w-3.5 h-2 border-l-2 border-b-2 border-accent-electric -rotate-45 block" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/signup"
                  className="relative z-10 block w-full py-3.5 bg-accent-electric rounded-xl font-space font-semibold text-lg hover:bg-white hover:text-ink transition-all duration-300 text-center"
                >
                  Go Pro
                </Link>
                <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent-electric/20 blur-[100px] rounded-full group-hover:bg-accent-electric/30 transition-colors" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 content-container text-center">
          <div className="bg-zinc-50 rounded-[40px] py-14 px-6 border border-line relative overflow-hidden">
            <div className="max-w-3xl mx-auto relative z-10">
              <h2
                className="font-space font-semibold text-ink mb-6"
                style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.045em" }}
              >
                Ready to claim your spot?
              </h2>
              <p className="text-xl text-mute leading-relaxed mb-10">
                Join thousands of Nigerian creators building their digital empire on mylinqs.
              </p>
              <Link
                href="/signup"
                className="inline-block bg-ink text-white px-12 py-4 rounded-2xl font-space font-semibold text-lg hover:bg-accent-electric transition-all active:scale-95 duration-300"
              >
                Create your mylinq
              </Link>
            </div>
            <div className="absolute top-0 left-0 w-24 h-24 border-l border-t border-line rounded-tl-3xl m-6" />
            <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-line rounded-br-3xl m-6" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-50 border-t border-zinc-200 py-12">
        <div className="content-container grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="font-space font-bold text-ink text-2xl tracking-tight mb-4">
              mylinqs<span className="text-accent-electric">.</span>
            </div>
            <p className="text-sm text-zinc-500 max-w-sm mb-6">
              © {new Date().getFullYear()} mylinqs. Built for the Nigerian Creative Economy.
            </p>
            <div className="flex gap-6">
              {[
                { icon: "public", href: "#" },
                { icon: "alternate_email", href: "#" },
                { icon: "share", href: "#" },
              ].map((s) => (
                <a key={s.icon} href={s.href} className="text-zinc-500 hover:text-accent-electric transition-colors">
                  <span className="material-symbols-outlined">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <Link href="/privacy" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Terms of Service</Link>
            </div>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Help Center</a>
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
