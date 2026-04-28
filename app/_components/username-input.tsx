"use client";

import { useState } from "react";

export function UsernameInput() {
  const [username, setUsername] = useState("");

  return (
    <form action="/signup" method="GET" className="flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1 max-w-sm">
        <div className="flex h-14 rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-accent-electric transition-shadow overflow-hidden">
          <span className="flex items-center px-4 text-base text-mute-alt border-r border-line bg-surface-low select-none whitespace-nowrap">
            {(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "") || "mylinqs.vercel.app"}/
          </span>
          <input
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
            required
            placeholder="yourname"
            type="text"
            className="flex-1 px-4 text-base text-ink placeholder:text-mute-alt bg-transparent focus:outline-none"
          />
        </div>
      </div>
      <button
        type="submit"
        className="h-14 px-10 bg-ink text-white font-semibold text-sm rounded-xl hover:bg-accent-electric hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
      >
        Get started
      </button>
    </form>
  );
}
