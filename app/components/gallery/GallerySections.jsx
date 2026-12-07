'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from 'react';

const galleryImages = [
  {
    src: "/images/gallery/gallery-1.jpg",
    alt: "The natural surroundings of Visit Adun",
    category: "Nature",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    alt: "A relaxing retreat at Visit Adun",
    category: "Retreat",
    className: "",
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    alt: "The lake at Visit Adun",
    category: "Nature",
    className: "",
  },
  {
    src: "/images/gallery/dining.jpg",
    alt: "Dining experiences at Visit Adun",
    category: "Dining",
    className: "",
  },
  {
    src: "/images/gallery/gallery-5.jpg",
    alt: "Relaxation at Visit Adun",
    category: "Nature",
    className: "md:col-span-2",
  },
  {
    src: "/images/gallery/wellness.jpg",
    alt: "Wellness and relaxation at Visit Adun",
    category: "Wellness",
    className: "md:col-span-2",
  },
  {
    src: "/images/gallery/gallery-6.jpg",
    alt: "Memorable moments at Visit Adun",
    category: "Experiences",
    className: "",
  },
];

const categories = [
  "All",
  "Nature",
  "Retreat",
  "Dining",
  "Wellness",
  "Experiences",
]

export default function GallerySections() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const filteredImages = 
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
        (image) => image.category === activeCategory
      );

  const selectedImage = 
      activeIndex !== null ? galleryImages[activeIndex] : null;

  const showPrevious = () => {
    setActiveIndex((current) => 
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveIndex((current) => 
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  const closeLightbox = () => setActiveIndex(null);

  // Keyboard navigation and background scroll control
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowRight") {
        showPrevious();
      }

      if (event.key === "ArrowLeft") {
        showNext
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("Keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);


  return (
    <div className="overflow-hidden">
      {/* Introduction */}
      <section className="padd-container py-16 sm:py-20">
        <div className="max-padd-container mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            A Glimpse of Adun
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
            Experience the Beauty Through Our Lens.
          </h2>

          <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
            From peaceful natural surroundings to moments of relaxation,
            dining, and connection, explore the experiences that make
            Visit Adun special.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="padd-container pb-20 sm:pb-24">
        <div className="max-padd-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Our Gallery
              </p>

              <h2 className="mt-2 font-heading text-2xl font-semibold text-primary sm:text-3xl">
                Moments at Adun
              </h2>
            </div>

            <p className="text-sm text-muted">
              Select a category or an image to explore the gallery.
            </p>
          </div>

          {/* Category filters */}
          <div className="mb-8 flex flex-wrap gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium transition duration-300 ${
                    isActive
                      ? "border-primary bg-primary text-white"
                      : "border-primary/20 bg-transparent text-primary hover:border-primary hover:bg-primary/5"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          {/* Image grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredImages.map((image) => {
              const imageIndex = galleryImages.findIndex(
                (item) => item.src === image.src
              );

              return (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveIndex(imageIndex)}
                  aria-label={`Enlarge image: ${image.alt}`}
                  className="group relative block h-[280px] overflow-hidden rounded-2xl text-left sm:h-[320px]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                        {image.category}
                      </span>

                      <p className="mt-2 text-base font-medium text-white">
                        {image.alt}
                      </p>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 text-xl text-white transition duration-300 group-hover:bg-white group-hover:text-primary">
                      ↗
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {filteredImages.length === 0 && (
            <p className="py-16 text-center text-muted">
              No images are currently available in this category.
            </p>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
         role="dialog"
          aria-modal="true"
          aria-label="Expanded gallery image"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        > 
          {/* Close */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close enlarged image"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-2xl text-white transition hover:bg-white hover:text-primary"
          >
            &times;
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 text-2xl text-white transition hover:bg-white hover:text-primary sm:left-8"
          >
            &#8249;
          </button>

          {/* Image */}
          <div className="relative flex h-[75vh] w-full max-w-5xl flex-col items-center justify-center"> 
            <div className="relative h-full w-full">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {selectedImage.category}
              </p>

              <p className="mt-1 text-sm text-white sm:text-base">
                {selectedImage.alt}
              </p>

              <p className="mt-2 text-xs text-white/60">
                {activeIndex + 1} / {galleryImages.length}
              </p>
            </div>
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 text-2xl text-white transition hover:bg-white hover:text-primary sm:right-8"
          >
            &#8250;
          </button>

          <p className="absolute bottom-3 hidden text-xs text-white/50 sm:block">
            Use ← and → to navigate · Press Esc to close
          </p>
        </div>
      )}
      {/* Nature Feature */}
      <section className="bg-background-soft padd-container py-20 sm:py-24">
        <div className="max-padd-container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              More Than a Destination
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
              A Place to Slow Down and Enjoy the Moment.
            </h2>

            <p className="mt-6 leading-8 text-muted">
              Take in the natural beauty, enjoy good food, reconnect with
              loved ones, and discover a different kind of escape at
              Visit Adun.
            </p>

            <Link href="/experiences" className="btn-primary mt-8 inline-flex">
              Explore Our Experiences
            </Link>
          </div>

          <div className="relative min-h-[350px] overflow-hidden rounded-2xl sm:min-h-[460px]">
            <Image
              src="/images/gallery/gallery-1.jpg"
              alt="Nature and scenery at Visit Adun"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary padd-container py-20 text-center sm:py-24">
        <div className="max-padd-container mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Your Adun Experience Awaits
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-5xl">
            Pictures Are Just the Beginning.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-background/75">
            Come experience the atmosphere, discover the surroundings,
            and create your own memorable moments at Visit Adun.
          </p>

          <Link href="/visit" className="btn-accent mt-9 inline-flex">
            Plan Your Visit
          </Link>
        </div>
      </section>
    </div>
  );
}
