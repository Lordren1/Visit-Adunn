import Image from "next/image";
import Link from "next/link";

const experiences = [
  {
    number: "01",
    title: "Nature & Lake",
    description: 
      "Take in the natural surroundings, enjoy the scenery and experience the calm atmosphere of Adun.",
    image: "/images/experiences/nature.jpg",
    href: "/nature",
    label: "Explore Nature",
  },
  {
    number: "02",
    title: "Adun Escape",
    description: 
      "Take a break from your routine and make time for a refreshing day away.",
      image: "/images/experiences/escape.jpg",
      href: "/adun-escape",
      label: "Discover Adun Escape",
  },
  {
    number: "03",
    title: "Dining",
    description: 
      "Discover food and dining experiences inspired by local flavours and hospitality.",
      image: "/images/experiences/dining.jpg",
      href: "/dining",
      label: "Explore Dining",
  },
  {
    number: "04",
    title: "Wellness",
    description: 
      "Make room for relaxation and take time to recharge in a peaceful setting.",
      image: "/images/experiences/wellness.jpg",
      href: "/wellness",
      label: "Discover wellness",
  }, 
  {
    number: "05",
    title: "activities",
    description: 
      "Find ways to make your visit engaging with the recreational experiences available at Adun.",
      image: "/images/experiences/activities.jpg",
      href: "/activities",
      label: "Explore Activities",
  }, 
  {
    number: "06",
    title: "Events & Gatherings",
    description: 
      "Explore the possibilities of bringing people together for meaningful occcasions.",
      image: "/images/experiences/events.jpg",
      href: "/events",
      label: "Explore Events",
  }, 

];

function OfferingCard({ experience }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={experience.href} className="block">
        <div className="relative h-64 overflow-hidden sm:h-72">
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

          <span className="absolute bottom-5 left-5 text-sm font-medium tracking-widest text-white/80">
            {experience.number}
          </span>
        </div>

        <div className="p-6 sm:p-7">
          <h2 className="font-heading text-2xl font-semibold text-primary">
            {experience.title}
          </h2>

          <p className="mt-3 min-h-[72px] text-sm leading-7 text-muted">
            {experience.description}
          </p>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 group-hover:gap-3">
            {experience.label}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function OfferingsSections() {
  return (
    <>
      {/* Introduction */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              More Than Just a Visit
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Discover What Visit Adun Offers.
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              Whether you are looking for a peaceful escape, a change of
              scenery, good food or time to reconnect, Visit Adun offers a
              setting to slow down and enjoy meaningful moments.
            </p>
          </div>
        </div>
      </section>

      {/* Experience cards */}
      <section className="bg-secondary/10 py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Explore Adun
              </p>

              <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
                Discover What Awaits You
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-muted">
              Explore the different sides of Visit Adun and find the
              experience that suits your kind of getaway.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience) => (
              <OfferingCard
                key={experience.number}
                experience={experience}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-primary py-20 sm:py-24">
        <div className="max-padd-container text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Your Time at Adun
          </p>

          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            Ready to Make Your Next Visit Memorable?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-background/75 sm:text-base">
            Start planning your visit and discover a different kind of
            getaway at Visit Adun.
          </p>

          {/* <Link
            href="/visit"
            className="btn-accent mt-8 inline-flex items-center justify-center"
          >
            Plan Your Visit
          </Link> */}
        </div>
      </section>
    </>
  );
}
