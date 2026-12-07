import { Suspense } from "react";
import Hero from "./components/home/Hero";
import HomeSections from "./components/home/HomeSections";



export default function Home() {

  return (
    <main>
      <Suspense fallback={
      <section className="w-full max-w-7xl mx-auto px-4 py-16 text-center text-slate-500">
        <p className="animate-pulse"> Loading Hero Section...</p>
      </section>
    }>
    <Hero />
    </Suspense>
      <HomeSections />
    </main>
  )
}