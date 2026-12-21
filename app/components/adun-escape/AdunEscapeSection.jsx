import Image from "next/image";
import Link from "next/link";


export default function AdunEscapeSections() {

  return (
    <>
      {/* Introduction */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Take a Break
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Sometimes, All You Need Is a Change of Scenery
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              Step away from the demands of everyday life and give yourself
              time to unwind. Adun Escape is an invitation to slow down,
              enjoy your surroundings and create moments worth remembering.
            </p>
          </div>
        </div>
      </section>

      {/* MAin feature */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[380px] overflow-hidden rounded-2xl sm:min-h-[500px]">
              <Image
                src="/images/home/adun-escape.jpg"
                alt="A peaceful natural retreat at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Your Time, Your Pace
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Make Room for the Moments That Matter
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Whether you're spending time with loved ones, enjoying a
                quiet moment or simply looking for somewhere different to
                spend your day, Adun offers an opportunity to step back
                and enjoy the present.
              </p>

              <p className="mt-4 text-base leading-8 text-muted">
                Come as you are, take in the surroundings and make your
                visit your own.
              </p>

              <Link
                href="/visit"
                className="btn-primary mt-8 inline-flex items-center gap-3"
              >
                Plan Your Escape
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Escape Highlights */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              The Adun Experience
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              A Different Kind of Day
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              Sometimes the best moments come from doing less, enjoying
              more and being present with the people around you.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="border-t-2 border-accent pt-6">
              <span className="font-heading text-3xl text-accent">01</span>
              
              <h3 className="mt-4 font-heading text-2xl font-semibold text-primary">
                Find Your Calm
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Take a moment away from the noise and appreciate the
                peaceful atmosphere of your surroundings.
              </p>
            </div>

            <div className="border-t-2 border-accent pt-6">
              <span className="font-heading text-3xl text-accent">02</span>

              <h3 className="mt-4 font-heading text-2xl font-semibold text-primary">
                Share the Moment
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Make time for conversations, laughter and memorable
                moments with friends and family.
              </p>
            </div>

            <div className="border-t-2 border-accent pt-6">
              <span className="font-heading text-3xl text-accent">03</span>

              <h3 className="mt-4 font-heading text-2xl font-semibold text-primary">
                Enjoy the Outdoors
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Take in the scenery and enjoy a refreshing change of
                environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Feature */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[420px]">
              <Image
                src="/images/experiences/nature.jpg"
                alt="Natural surroundings at Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[420px]">
              <Image
                src="/images/experiences/dining.jpg"
                alt="Dining experience at Visit Adun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
                Your Escape Starts Here
              </h2>

              <p className="mt-2 text-sm leading-7 text-muted">
                Discover more of what makes Visit Adun special.
              </p>
            </div>

            <Link
              href="/gallery"
              className="btn-outline inline-flex items-center gap-3"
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
            Make Time for Yourself
          </p>

          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            A Little Time Away Can Make All the Difference.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-background/75 sm:text-base">
            Make your way to Visit Adun and experience a refreshing
            change of scenery.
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