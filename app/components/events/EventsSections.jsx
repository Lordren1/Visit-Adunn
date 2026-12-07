
import Image from "next/image";
import Link from "next/link";

const eventTypes = [
  {
    number: "01",
    title: "Private Celebrations",
    description:
      "Create memorable moments with family and friends in a peaceful natural setting.",
    image: "/images/experiences/events.jpg",
  },
  {
    number: "02",
    title: "Special Gatherings",
    description:
      "Bring people together for meaningful occasions, shared experiences, and memorable moments.",
    image: "/images/home/adun-escape.jpg",
  },
  {
    number: "03",
    title: "Corporate Gatherings",
    description:
      "Consider a refreshing change of environment for team gatherings and informal corporate occasions.",
    image: "/images/hero/adun-retreat.jpg",
  },
];

export default function EventsSections() {
  return (
    <div className="overflow-hidden">
      {/* Introduction */}
      <section className="padd-container py-20 sm:py-24">
        <div className="max-padd-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Gather. Celebrate. Connect.
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Every Occasion Deserves a Special Setting.
            </h2>
          </div>

          <div className="lg:pl-8">
            <p className="text-base leading-8 text-muted sm:text-lg">
              Some moments deserve more than an ordinary setting. At Visit
              Adun, nature provides a refreshing backdrop for bringing people
              together, celebrating milestones, and creating memories.
            </p>

            <p className="mt-5 text-base leading-8 text-muted">
              Whether you are considering an intimate celebration or a group
              gathering, get in touch with our team to discuss your plans and
              available arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="bg-background-soft padd-container py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Bring People Together
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Moments Worth Celebrating
            </h2>

            <p className="mt-5 leading-8 text-muted">
              From personal milestones to shared experiences, discover
              possibilities for making your next gathering memorable.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {eventTypes.map((event) => (
              <article
                key={event.number}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <span className="absolute bottom-5 left-6 text-sm font-semibold tracking-widest text-white">
                    {event.number}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="font-heading text-2xl font-semibold text-primary">
                    {event.title}
                  </h3>

                  <p className="mt-4 leading-7 text-muted">
                    {event.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Setting */}
      <section className="padd-container py-20 sm:py-24">
        <div className="max-padd-container grid items-center gap-12 lg:grid-cols-2">
          <div className="relative min-h-[380px] overflow-hidden rounded-2xl sm:min-h-[500px]">
            <Image
              src="/images/hero/adun-lake.jpg"
              alt="The natural surroundings of Visit Adun"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              A Different Kind of Setting
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
              Let Nature Set the Scene.
            </h2>

            <p className="mt-6 leading-8 text-muted">
              A gathering becomes even more memorable when the surroundings
              are part of the experience. Enjoy the natural atmosphere of
              Adun and make room for conversations, connection, and moments
              worth remembering.
            </p>

            <Link
              href="/nature"
              className="btn-outline mt-8 inline-flex"
            >
              Explore Nature & Lake
            </Link>
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="bg-primary padd-container py-20 text-center sm:py-24">
        <div className="max-padd-container mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Start Planning
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            Have Something Special in Mind?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-background/75">
            Tell us what you are planning. Our team can help you discuss
            your event requirements and the available arrangements at
            Visit Adun.
          </p>

          <Link
            href="/contact"
            className="btn-accent mt-9 inline-flex"
          >
            Make an Event Enquiry
          </Link>
        </div>
      </section>
    </div>
  );
}
