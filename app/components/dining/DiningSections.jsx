import Image from "next/image";
import Link from "next/link";

export default function DiningSections() {
  return(
    <>
      {/* Introduction */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              A Taste of Adun
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Good Food, Great Company and Memorable Moments
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              Food has a way of bringing people together. At Visit Adun,
              dining is part of the experience — an opportunity to enjoy
              good food, share conversations and make lasting memories.
            </p>
          </div>
        </div>
      </section>

      {/* Featured dining experience */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[380px] overflow-hidden rounded-2xl sm:min-h-[520px]">
              <Image
                src="/images/home/dining.jpg"
                alt="Dining experience at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                The Dining Experience
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Every Meal Deserves a Moment
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Whether you're enjoying a meal with family, catching up
                with friends or taking a break during your visit, make
                time to enjoy the food and the company around you.
              </p>

              <p className="mt-4 text-base leading-8 text-muted">
                Discover a dining experience that adds another special
                touch to your time at Adun.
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

      {/* Local flavours */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 max-w-xl lg:order-1">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Inspired by Local Flavours
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                A Celebration of Food and Hospitality
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Food is an important part of how we connect, celebrate
                and experience different cultures. Enjoy the warmth of
                good hospitality and the pleasure of sharing a meal
                during your time at Visit Adun.
              </p>

              <Link
                href="/experiences"
                className="btn-outline mt-8 inline-flex items-center gap-3"
              >
                Explore More Experiences
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="relative order-1 min-h-[380px] overflow-hidden rounded-2xl lg:order-2 sm:min-h-[480px]">
              <Image
                src="/images/experiences/dining.jpg"
                alt="Food and hospitality at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dining atmosphere */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              More Than a Meal
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Come for the Experience
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              A good dining experience is about more than what's on
              the table. It's also about the atmosphere, the people
              and the moments you share.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[420px]">
              <Image
                src="/images/home/adun-escape.jpg"
                alt="The outdoor surroundings at Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[420px]">
              <Image
                src="/images/hero/adun-retreat.jpg"
                alt="The retreat atmosphere at Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery CTA */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#EBE5D9] p-8 sm:p-12 lg:flex-row">
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Discover More
              </p>

              <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
                Explore the Visit Adun Gallery
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted">
                Get a closer look at the surroundings and experiences
                that make a visit to Adun special.
              </p>
            </div>

            <Link
              href="/gallery"
              className="btn-primary inline-flex shrink-0 items-center gap-3"
            >
              View Gallery
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-20 sm:py-24">
        <div className="max-padd-container text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Your Table Awaits
          </p>

          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            Make Good Food Part of Your Adun Experience.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-background/75 sm:text-base">
            Plan your visit and enjoy the experience of spending
            time at Visit Adun.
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