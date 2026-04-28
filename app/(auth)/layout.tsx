import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-brand flex flex-col">
      <header className="bg-white/80 backdrop-blur-[20px] sticky top-0 z-50 border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-space font-bold text-ink text-xl tracking-tight">
            mylinqs<span className="text-accent-electric">.</span>
          </Link>
          <Link href="/" className="text-sm text-mute hover:text-ink transition-colors">
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6 hero-gradient">
        {children}
      </main>
    </div>
  );
}
