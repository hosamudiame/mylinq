import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="w-full max-w-md">
      <div className="bg-paper border border-line rounded-3xl p-10 shadow-sm">
        <div className="mb-8">
          <h1 className="font-space font-semibold text-ink mb-2" style={{ fontSize: 28, letterSpacing: "-0.03em" }}>
            Welcome back
          </h1>
          <p className="text-mute text-sm">Log in to manage your links and analytics.</p>
        </div>

        <Suspense fallback={<div className="h-40 w-full rounded-xl bg-surface-low animate-pulse" />}>
          <LoginForm />
        </Suspense>

        <p className="text-center text-sm text-mute mt-6">
          New here?{" "}
          <Link href="/signup" className="font-semibold text-accent-electric hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
