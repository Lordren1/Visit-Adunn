
import Image from "next/image";
import Link from "next/link";

export default function WellnessSections() {
  return (
    <>
      {/* Introduction */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Rest & Rejuvenate
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Make Time to Relax, Recharge and Reconnect
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              Life can get busy. Sometimes, the best thing you can do
              is pause, slow down and give yourself a moment to unwind.
              Discover a more relaxed side of Visit Adun and make
              wellness part of your getaway.
            </p>
          </div>
        </div>
      </section>

      {/* Wellness feature */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[380px] overflow-hidden rounded-2xl sm:min-h-[520px]">
              <Image
                src="/images/homepage/wellness.jpg"
                alt="A peaceful wellness setting at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                The Wellness Experience
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Give Yourself Permission to Pause
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Your time at Adun can be an opportunity to step away
                from the usual routine and focus on your well-being.
                Enjoy a calmer atmosphere, take things at your own
                pace and make room for relaxation.
              </p>

              <p className="mt-4 text-base leading-8 text-muted">
                Whether you are visiting alone or sharing the experience
                with someone special, make your time away count.
              </p>

              <Link
                href="/visit"
                className="btn-primary mt-8 inline-flex items-center gap-3"
              >
                Plan Your Visit
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Massage feature */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 max-w-xl lg:order-1">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                A Moment for Yourself
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Discover the Art of Relaxation
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Take a break from the demands of everyday life and
                make time for a more restful experience. Explore
                the wellness and massage experience available at
                Visit Adun.
              </p>

              <p className="mt-4 text-base leading-8 text-muted">
                A little time dedicated to relaxation can make
                your getaway feel even more special.
              </p>

              <Link
                href="/contact"
                className="btn-outline mt-8 inline-flex items-center gap-3"
              >
                Make an Enquiry
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="relative order-1 min-h-[380px] overflow-hidden rounded-2xl lg:order-2 sm:min-h-[480px]">
              <Image
                src="/images/experiences/wellness.jpg"
                alt="Relaxation and massage wellness experience"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Wellness atmosphere */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Your Time at Adun
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Find Your Own Rhythm
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              Enjoy the quieter moments, appreciate your surroundings
              and make space for experiences that help you feel refreshed.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[420px]">
              <Image
                src="/images/experiences/nature.jpg"
                alt="Peaceful natural surroundings at Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[420px]">
              <Image
                src="/images/home/adun-escape.jpg"
                alt="A relaxing retreat at Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related experience */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="rounded-2xl bg-[#EBE5D9] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Extend Your Escape
              </p>

              <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
                Make More of Your Time at Adun
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted">
                Combine moments of relaxation with the natural
                surroundings and other experiences available at
                Visit Adun.
              </p>
            </div>

            <Link
              href="/adun-escape"
              className="btn-primary mt-7 inline-flex shrink-0 items-center gap-3 lg:mt-0"
            >
              Discover Adun Escape
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-20 sm:py-24">
        <div className="max-padd-container text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Your Well-being Matters
          </p>

          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            Slow Down. Take a Breath. Experience Adun.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-background/75 sm:text-base">
            Make time for yourself and discover a refreshing
            wellness experience at Visit Adun.
          </p>

          <Link
            href="/visit"
            className="btn-accent mt-8 inline-flex items-center justify-center"
          >
            Plan Your Visit
          </Link>
        </div>
      </section>
    </>
  );
}
