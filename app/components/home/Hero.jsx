'use client';


import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";


const heroSlides = [
  {
    id: 1,
    image: "/images/hero/adun-lake.jpg",
    eyebrow: "WELCOME TO VISIT ADUN",
    title: "Find Your Escape in Nature",
    description:
      "Step away from the everyday and discover a refreshing retreat surrounded by nature, tranquillity and unforgettable experiences.",
    primaryText: "Explore Experiences",
    primaryLink: "/experiences",
    secondaryText: "Plan Your Visit",
    secondaryLink: "/visit",
  },
  {
    id: 2,
    image: "/images/hero/adun-retreat.jpg",
    eyebrow: "RELAX. RECHARGE. RECONNECT.",
    title: "A Place to Slow Down",
    description:
      "Enjoy peaceful surroundings, thoughtful hospitality and moments that help you reconnect with yourself and the people around you.",
    primaryText: "Discover Wellness",
    primaryLink: "/wellness",
    secondaryText: "Plan Your Visit",
    secondaryLink: "/visit",
  },
  {
    id: 3,
    image: "/images/hero/adun-experience.jpg",
    eyebrow: "MAKE TIME FOR ADUN",
    title: "More Than a Getaway",
    description:
      "From outdoor adventures to memorable dining and relaxing escapes, discover experiences worth making time for.",
    primaryText: "Discover Adun Escape",
    primaryLink: "/adun-escape",
    secondaryText: "Explore Activities",
    secondaryLink: "/activities",
  },
];

export default function Hero() {
  return (
    <section className="relative h-[85svh] min-h-[600px] w-full overflow-hidden bg-primary md:-screen">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={true}
        speed={1200}
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
          el: ".hero-pagination",
        }}
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        }}
        className="h-full w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative flex h-full w-full items-center">
              {/* Background Image */}
              <Image
                src={slide.image}
                alt="Visit Adun resort scenery"
                fill
                priority={slide.id === 1}
                sizes="100vw"
                className="object-cover"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />
              <div className="absolute inset-0 bg-black/10" />

              {/* Slide Content */}
              <div className="max-padd-container relative z-10 w-full pt-20">
                <div className="max-w-3xl text-white">
                  <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm">
                    <span className="h-px w-9 bg-accent" />
                    {slide.eyebrow}
                  </p>

                  <h1 className="font-heading text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    {slide.title}
                  </h1>

                  <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8 md:text-lg">
                    {slide.description}
                  </p>

                  {/* CTA Buttons */}
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <Link
                      href={slide.primaryLink}
                      className="btn-accent inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                    >
                      {slide.primaryText}
                      <Icon
                        icon="lucide:arrow-up-right"
                        width={19}
                      />
                    </Link>

                    <Link
                      href={slide.secondaryLink}
                      className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-accent hover:bg-white/10"
                    >
                      {slide.secondaryText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Slider Controls */}
      <div className="absolute bottom-8 left-0 z-20 w-full">
        <div className="max-padd-container flex items-center justify-between">
          {/* Pagination */}
          <div className="hero-pagination flex items-center gap-2" />

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous slide"
              className="hero-prev flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-accent hover:bg-accent hover:text-primary"
            >
              <Icon icon="lucide:arrow-left" width={20} />
            </button>

            <button
              type="button"
              aria-label="Next slide"
              className="hero-next flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-accent hover:bg-accent hover:text-primary"
            >
              <Icon icon="lucide:arrow-right" width={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}