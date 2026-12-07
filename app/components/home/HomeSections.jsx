

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

const experiences = [
  {
    title: "Nature & Lake",
    description:
      "Take in the beauty of nature and enjoy the peaceful atmosphere of Adun.",
    image: "/images/experiences/nature.jpg",
    href: "/nature",
    icon: "lucide:trees",
  },
  {
    title: "Adun Escape",
    description:
      "Make time for a refreshing getaway and enjoy a change of scenery.",
    image: "/images/experiences/escape.jpg",
    href: "/adun-escape",
    icon: "lucide:sun",
  },
  {
    title: "Dining",
    description:
      "Discover local flavours and enjoy a memorable dining experience.",
    image: "/images/experiences/dining.jpg",
    href: "/dining",
    icon: "lucide:utensils",
  },
  {
    title: "Wellness",
    description:
      "Slow down, unwind and make room for moments of relaxation.",
    image: "/images/experiences/wellness.jpg",
    href: "/wellness",
    icon: "lucide:flower-2",
  },
]

const galleryImages = [
  "/images/gallery/gallery-1.jpg",
  "/images/gallery/gallery-2.jpg",
  "/images/gallery/gallery-3.jpg",
  "/images/gallery/gallery-4.jpg",
  "/images/gallery/gallery-5.jpg",
  "/images/gallery/gallery-6.jpg",
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
        {eyebrow}
      </p>

      <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-7 text-muted sm:text-base sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}

function ExperienceCard({ item }) {
  return (
    <Link
      href={item.href}
      className="group relative block h-[360px] overflow-hidden rounded-2xl bg-primary sm:h-[420px]"
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
          <Icon icon={item.icon} width={22} />
        </div>

        <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
          {item.title}
        </h3>

        <p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
          {item.description}
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-accent transition-all duration-300 group-hover:gap-4">
          Discover More
          <Icon icon="lucide:arrow-up-right" width={18} />
        </div>
      </div>
    </Link>
  );
}

export default function HomeSections() {
  return (
    <>
      {/* INTRODUCTION SECTION */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20"> 
          <div>
            <SectionHeading 
              eyebrow="A PLACE TO RECONNECT"
              title="Welcome to visit Adun"
              description="Some places invite you to slow down, breathe and appreciate the moment. Visit Adun offers a refreshing setting where nature, relaxation and memorable experiences come together."
            />

            <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Whether you're looking for a peaceful escape, a day out with
              loved ones or a special place to create lasting memories,
              there's something to discover at Adun.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 border-b border-accent pb-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
            >
              Discover Our Story
              <Icon icon="lucide:arrow-up-right" width={18} />
            </Link>
          </div>

          <div className="relative">
            <div className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[480px]">
              <Image 
                src="/images/home/adun-escape.jpg"
                alt="The natural surroundings at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-5 hidden h-32 w-32 rounded-2xl border-[10px] border-background bg-accent/90 lg:block" />
          </div>
        </div>
          
      </section>

      {/* EXPERIENCES SECTION */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="EXPLORE ADUN"
              title="Experiences Worth Discovering"
              description="Find your own way to enjoy Adun, from its natural surroundings to relaxing moments and memorable experiences."
            />

            <Link
              href="/experiences"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
            >
              View All Experiences
              <Icon icon="lucide:arrow-up-right" width={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((item) => (
              <ExperienceCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ADUN ESCAPE SECTION */}
      <section className="bg-background py-20 sm:py-28">
        <div className="max-padd-container">
          <div className="grid overflow-hidden rounded-3xl bg-primary lg:grid-cols-2">
            <div className="relative min-h-[340px] lg:min-h-[570px]">
              <Image
                src="/images/home/adun-escape1.jpg"
                alt="A relaxing escape at Visit Adun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

             <div className="flex flex-col justify-center px-7 py-12 text-background sm:px-12 lg:px-16">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                MAKE TIME FOR YOURSELF
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
                Your Next Escape Begins at Adun
              </h2>

              <p className="mt-6 text-sm leading-7 text-background/75 sm:text-base sm:leading-8">
                Sometimes, all you need is a change of scenery. Enjoy a
                refreshing day away from your usual routine and make time
                for the people and moments that matter.
              </p>

              <Link
                href="/adun-escape"
                className="btn-accent mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                Discover Adun Escape
                <Icon icon="lucide:arrow-up-right" width={18} />
              </Link>
             </div>
          </div>
        </div>
      </section>

      {/* DINING SECTION */}
      <section className="bg-background py-20 sm:py-28"> 
        <div className="max-padd-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <div className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[480px]">
              <Image
                  src="/images/home/dining.jpg"
                  alt="Dining experience at Visit Adun"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="A TASTE OF ADUN"
              title="Good Food. Great Moments."
              description="Bring people together over good food. Discover a dining experience that adds another memorable part to your time at Adun."
            />

            <Link
              href="/dining"
              className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Explore Dining
              <Icon icon="lucide:arrow-up-right" width={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WELLNESS SECTION */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="SLOW DOWN AND RECHARGE"
              title="Make Space for Wellness"
              description="Give yourself permission to pause. Discover opportunities to unwind, enjoy relaxing moments and reconnect with a calmer pace of life."
            />

            <Link
              href="/wellness"
              className="mt-8 inline-flex items-center gap-2 border-b border-accent pb-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
            >
              Discover Wellness
              <Icon icon="lucide:arrow-up-right" width={18} />
            </Link>
          </div>

           <div className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[480px]">
            <Image
              src="/images/home/wellness.jpg"
              alt="Relaxation and wellness at Visit Adun"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
           </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
           <SectionHeading
              eyebrow="MOMENTS AT ADUN"
              title="A Glimpse of the Experience"
              description="Take a closer look at the surroundings, atmosphere and moments that make a visit to Adun memorable."
            /> 

            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:text-secondary"
            >
              View Gallery
              <Icon icon="lucide:arrow-up-right" width={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {galleryImages.map((image, index) => (
              <Link 
                href="/gallery"
                key={index}
                className={`group relative overflow-hidden rounded-xl bg-primary ${
                  index === 0 || index === 5
                    ? "h-52 sm:h-72"
                    : "h-52 sm:h-72"
                }`}
              >
                <Image 
                  src={image}
                  alt={`Visit Adu gallery photograph ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20">
                  <Icon
                    icon="lucide:expand"
                    width={25}
                    className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL VISIT CTA */}
      <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero/adun-lake.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-primary/75" />

        <div className="max-padd-container relative z-10 mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm">
            YOUR ADUN EXPERIENCE AWAITS
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl md:text-6xl">
            Make Your Next Visit One to Remember
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-background/75 sm:text-base sm:leading-8">
            Whether you're planning a relaxing escape, a special outing
            or a memorable experience with loved ones, we'd love to
            welcome you to Adun.
          </p>

          <Link
            href="/visit"
            className="btn-accent mt-9 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            Plan Your Visit
            <Icon icon="lucide:arrow-up-right" width={19} />
          </Link>
        </div>
      </section>
    </>
  )
}