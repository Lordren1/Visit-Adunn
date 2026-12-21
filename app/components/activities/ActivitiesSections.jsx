
import Image from "next/image";
import Link from "next/link";

const activityHighlights = [
  {
    number: "01",
    title: "Outdoor Exploration",
    description:
      "Enjoy the natural surroundings, take in the scenery and discover the beauty of the outdoors.",
    image: "/images/experiences/activities.jpg",
  },
  {
    number: "02",
    title: "Time by the Lake",
    description:
      "Make the lake part of your visit and enjoy the peaceful atmosphere around the water.",
    image: "/images/experiences/nature.jpg",
  },
  {
    number: "03",
    title: "Shared Experiences",
    description:
      "Spend quality time with friends and family while creating moments worth remembering.",
    image: "/images/home/adun-escape.jpg",
  },
];

function ActivityCard({ activity }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden sm:h-72">
        <Image
          src={activity.image}
          alt={activity.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <span className="absolute bottom-5 left-5 font-heading text-3xl text-white">
          {activity.number}
        </span>
      </div>

      <div className="p-6 sm:p-7">
        <h3 className="font-heading text-2xl font-semibold text-primary">
          {activity.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-muted">
          {activity.description}
        </p>
      </div>
    </article>
  );
}

export default function ActivitiesSections() {
  return (
    <>
      {/* Introduction */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Explore More
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Make Every Moment an Experience
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              A visit to Adun is an opportunity to step outside your
              usual routine, explore your surroundings and enjoy
              experiences that bring people together.
            </p>
          </div>
        </div>
      </section>

      {/* Activity highlights */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Discover Adun
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Explore the Possibilities
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              Discover different ways to enjoy your time at Visit Adun,
              from appreciating the natural environment to sharing
              memorable moments with the people around you.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {activityHighlights.map((activity) => (
              <ActivityCard
                key={activity.number}
                activity={activity}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Nature feature */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[380px] overflow-hidden rounded-2xl sm:min-h-[500px]">
              <Image
                src="/images/hero/adun-lake.jpg"
                alt="The lake and surrounding landscape at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Nature Meets Experience
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Let the Outdoors Be Part of Your Story
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Sometimes the most memorable experiences come from
                simply stepping outside, appreciating the environment
                and enjoying a different perspective.
              </p>

              <p className="mt-4 text-base leading-8 text-muted">
                Take your time, enjoy the scenery and discover what
                makes the natural setting of Adun special.
              </p>

              <Link
                href="/nature"
                className="btn-primary mt-8 inline-flex items-center gap-3"
              >
                Discover Nature & Lake
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Group experiences */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 max-w-xl lg:order-1">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Together at Adun
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Better Moments Are Shared
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Whether you are visiting with friends, family or
                colleagues, make room for conversations, laughter
                and shared experiences.
              </p>

              <p className="mt-4 text-base leading-8 text-muted">
                Turn an ordinary day into an opportunity to reconnect
                and create memories together.
              </p>

              <Link
                href="/adun-escape"
                className="btn-outline mt-8 inline-flex items-center gap-3"
              >
                Discover Adun Escape
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="relative order-1 min-h-[380px] overflow-hidden rounded-2xl lg:order-2 sm:min-h-[480px]">
              <Image
                src="/images/experiences/escape.jpg"
                alt="A getaway experience at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Other experiences */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              More to Discover
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Make More of Your Visit
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              Your time at Adun can be about more than outdoor
              exploration. Discover other experiences available
              across the destination.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Link
              href="/wellness"
              className="group flex items-center justify-between rounded-2xl bg-[#EBE5D9] p-7 transition-colors hover:bg-[#DED5C5] sm:p-9"
            >
              <div>
                <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                  Relax & Recharge
                </span>

                <h3 className="mt-3 font-heading text-2xl font-semibold text-primary">
                  Wellness
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Make time for relaxation.
                </p>
              </div>

              <span className="text-2xl text-primary transition-transform group-hover:translate-x-2">
                →
              </span>
            </Link>

            <Link
              href="/dining"
              className="group flex items-center justify-between rounded-2xl bg-[#EBE5D9] p-7 transition-colors hover:bg-[#DED5C5] sm:p-9"
            >
              <div>
                <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                  A Taste of Adun
                </span>

                <h3 className="mt-3 font-heading text-2xl font-semibold text-primary">
                  Dining
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Enjoy food and hospitality.
                </p>
              </div>

              <span className="text-2xl text-primary transition-transform group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-20 sm:py-24">
        <div className="max-padd-container text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Your Next Experience
          </p>

          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            There's More to Discover at Adun.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-background/75 sm:text-base">
            Start planning your visit and discover the experiences
            waiting for you.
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
