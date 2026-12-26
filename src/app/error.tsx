"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <section
      role="alert"
      className="relative flex min-h-screen w-full items-center justify-center px-4 py-24 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-deep-space bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(123,97,255,0.15),rgba(255,255,255,0))]" />

      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/5 p-8 md:p-12 text-center backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        <p className="font-mono text-sm uppercase tracking-widest text-warning-amber mb-4">
          Unexpected Error
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
          Something went wrong
        </h1>
        <p className="text-gray-300 text-base leading-relaxed mb-8">
          An unexpected error occurred while rendering this page. You can try loading it again or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-electric-blue px-6 py-3 text-base font-medium text-deep-space shadow-[0_0_15px_rgba(0,195,255,0.4)] transition-colors hover:bg-electric-blue/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space cursor-pointer"
          >
            <RotateCcw size={18} className="mr-2" aria-hidden="true" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border-2 border-electric-blue px-6 py-3 text-base font-medium text-electric-blue transition-colors hover:bg-electric-blue/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
          >
            <ArrowLeft size={18} className="mr-2" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
