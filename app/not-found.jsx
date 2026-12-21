

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] flex items-center justify-center bg-[#F5F0E6] px-6 py-20">
      <div className="max-w-2xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#719477]">
          Visit Adun
        </p>

        <h1 className="font-[var(--font-playfair)] text-7xl font-bold text-[#244B36] sm:text-9xl">
          404
        </h1>

        <h2 className="mt-5 font-[var(--font-playfair)] text-3xl text-[#242824] sm:text-4xl">
          This path leads nowhere.
        </h2>

        <p className="mx-auto mt-5 max-w-lg leading-7 text-[#72776F]">
          It looks like the page you are trying to visit does not exist or may
          have been moved. Let us help you find your way back.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-[#244B36] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#183525]"
          >
            Back to Home
          </Link>

          <Link
            href="/offerings"
            className="rounded-full border border-[#244B36] px-7 py-3 text-sm font-semibold text-[#244B36] transition hover:bg-[#244B36] hover:text-white"
          >
            Explore Experiences
          </Link>
        </div>
      </div>
    </main>
  )
}