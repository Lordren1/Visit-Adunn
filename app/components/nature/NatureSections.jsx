import Image from "next/image";
import Link from "next/link";

export default function NatureSection() {
  return (
    <>
      {/* Introduction */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              The Beauty of Adun
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Find Your Peace in Nature
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              Sometimes, a change of environment is all you need.
              Discover the natural beauty of Visit Adun, where open
              spaces, greenery and the calming presence of the lake
              create a refreshing setting for your visit.
            </p>
          </div>
        </div>
      </section>

      {/* Lake feature */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[380px] overflow-hidden rounded-2xl sm:min-h-[520px]">
              <Image
                src="/images/experiences/nature.jpg"
                alt="The lake and natural surroundings at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                The Lake Experience
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                A Different Perspective by the Water
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                The lake offers a beautiful focal point for the
                Visit Adun experience. Take in the scenery, enjoy
                the atmosphere and appreciate the quiet moments
                that make a visit memorable.
              </p>

              <Link
                href="/gallery"
                className="btn-primary mt-8 inline-flex items-center gap-3"
              >
                Explore the Gallery
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Nature Imagery */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Naturally Adun
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Moments Surrounded by Nature
            </h2>

             <p className="mt-5 text-base leading-8 text-muted">
              From the greenery to the open landscape, enjoy a
              setting that invites you to slow down and take
              everything in.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-12">
            <div className="relative min-h-[320px] overflow-hidden rounded-2xl md:col-span-7 md:min-h-[480px]">
              <Image
                src="/images/home/adun-escape.jpg"
                alt="Natural landscape at Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-2xl md:col-span-5 md:min-h-[480px]">
              <Image
                src="/images/hero/adun-retreat.jpg"
                alt="The peaceful surroundings of Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div> 
          </div>
        </div>
      </section>

      {/* Experience Connection */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Make It Your Experience
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                More Than a Beautiful View
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Let the natural surroundings be part of your
                Visit Adun experience. Whether you are planning
                a day away or spending time with people who matter,
                make room to enjoy the environment around you.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/adun-escape" className="btn-primary">
                  Discover Adun Escape
                </Link>

                <Link href="/activities" className="btn-outline">
                  Explore Activities
                </Link>
              </div>
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-2xl sm:min-h-[450px]">
              <Image
                src="/images/hero/adun-lake.jpg"
                alt="Lake scenery at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-20 sm:py-24">
        <div className="max-padd-container text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Come Experience Adun
          </p>

          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            Let Nature Set the Pace for Your Next Escape.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-background/75 sm:text-base">
            Plan a visit and discover the natural surroundings
            waiting for you at Visit Adun.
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