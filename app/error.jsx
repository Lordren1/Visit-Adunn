'use client';


import Link from "next/link";
import { useEffect } from 'react';


export default function Error({ error, reset}) {
  useEffect(() => {
    console.error("Visit Adun application error:", error);
  }, [error]);

  return(
    <main className="flex min-h-[75vh] items-center justify-center bg-background px-6 py-20">
      <div className="max-w-xl text-center">
        <p className=" mb-4 text-sm font-semiboold uppercase tracking-[0.3em] text-[#C76A43]">
          Something went wrong
        </p>

        <h1 className="font-[var(--font-playfair)] text-4xl text-[#244B36] sm:text-5xl">
          We encountered an unexpected problem.
        </h1>

        <p className="mt-5 leading-7 text-[#72776F]">
          The page could not be loaded properly. Please try again, or return
          to the homepage.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => reset()}
            className="rounded-full bg-[#244B36] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#183525]"
          >
            Try Again
          </button>

          <Link
            href="/"
            className="rounded-full border border-[#244B36] px-7 py-3 text-sm font-semibold text-[#244B36] transition hover:bg-[#244B36] hover:text-white"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}