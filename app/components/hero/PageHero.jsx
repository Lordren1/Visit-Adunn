import Image from "next/image";

const positions = {
  center: "object-center",
  top: 'object-top',
  bottom: 'object-bottom',
  left:"object-left",
  right: "object-right",
}

export default function PageHero({
  image,
  eyebrow,
  title,
  description,
  height = "min-h-[420px] sm:min-h-[500px] lg:min-h-[580px]",
  position = "center",
  overlay = "bg-black/50",
}) {


  return (
    <section className={`relative flex ${height} items-center overflow-hidden`}>
      {/* Background image */}
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`object-cover ${positions[position] || positions.center} transition duration-500 ease-in-out`}
      />

      {/* Image overlay */}
      <div className={`absolute inset-0 ${overlay}`}></div>

      {/* Hero content */}
      <div className="max-padd-container relative z-10 w-full pt-24 pb-16">
        <div className="max-w-2xl text-white">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              {eyebrow}
            </p>
          )}

          <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
            {title}
          </h1>

          {description && (
            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}