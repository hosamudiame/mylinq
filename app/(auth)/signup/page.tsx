import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <div className="w-full max-w-md">
      <div className="bg-paper border border-line rounded-3xl p-10 shadow-sm">
        <div className="mb-8">
          <h1 className="font-space font-semibold text-ink mb-2" style={{ fontSize: 28, letterSpacing: "-0.03em" }}>
            Create your account
          </h1>
          <p className="text-mute text-sm">Claim your handle and get a link-in-bio page in seconds.</p>
        </div>

        <Suspense fallback={<div className="h-[400px] flex items-center justify-center text-mute text-sm">Loading...</div>}>
          <SignupForm />
        </Suspense>

        <p className="text-center text-sm text-mute mt-6">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-accent-electric hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
