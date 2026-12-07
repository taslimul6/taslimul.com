import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Page not found",
  robots: { index: false },
};

/** Custom 404 page, styled as a failed terminal command. */
export default function NotFound() {
  return (
    <main className="grid-bg flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-xl">
        <p className="mb-4 font-mono text-xs text-volt">[404] — /not-found</p>
        <h1 className="font-display text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
          Lost in the <span className="bg-lime px-2 text-night">void.</span>
        </h1>

        {/* Terminal */}
        <div className="mt-8 border border-ink bg-term font-mono text-[13px] leading-6 text-[#E6E8E3] shadow-[8px_8px_0_theme(colors.volt)]">
          <div className="flex h-9 items-center gap-2 border-b border-white/10 px-4 text-[11px] text-white/50">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            <span className="ml-3">~/taslimul — zsh</span>
          </div>
          <div className="p-5">
            <div>
              <span className="text-lime">$ </span>cd this-page
            </div>
            <div className="text-[#FF6B6B]">cd: no such file or directory</div>
            <div>
              <span className="text-lime">$ </span>
              <span className="caret" />
            </div>
          </div>
        </div>

        <p className="mt-8 text-dim">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-sm text-paper transition-colors hover:bg-volt hover:text-white"
        >
          ← cd ~ <span className="opacity-60">(back home)</span>
        </Link>
      </div>
    </main>
  );
}
