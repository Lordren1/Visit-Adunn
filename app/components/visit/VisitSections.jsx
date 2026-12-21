import Link from "next/link";
import { Icon } from "@iconify/react";

const location = "Iworo, Badagry, Lagos State, Nigeria";

const mapUrl =
  "https://www.google.com/maps?q=Iworo%2C+Badagry%2C+Lagos+State%2C+Nigeria&output=embed";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Iworo%2C+Badagry%2C+Lagos+State%2C+Nigeria";

export default function VisitSections() {
  return (
    <>
      {/* LOCATION INTRODUCTION */}
      <section className="bg-background py-20 sm:py-24">
        <div className="max-padd-container">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Find Your Way
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                A Little Away From the Everyday.
              </h2>

              <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
                Sometimes, all you need is a change of scenery.
                Visit Adun offers an opportunity to step away from
                the everyday and reconnect with nature.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
                Our preliminary location information places Visit
                Adun in Iworo, Badagry, Lagos State. Use the map
                below to explore the general area while planning
                your journey.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="btn-accent inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  Make an Enquiry
                  <Icon
                    icon="lucide:arrow-up-right"
                    width={18}
                  />
                </Link>
              </div>
            </div>

            {/* LOCATION CARD */}
            <div className="rounded-2xl border border-border bg-white p-7 shadow-sm sm:p-9">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon icon="lucide:map-pin" width={28} />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Our General Location
              </p>

              <h3 className="mt-3 font-heading text-2xl font-semibold text-primary">
                Iworo, Badagry
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Lagos State, Nigeria
              </p>

              <div className="my-7 border-t border-border" />

              <div className="flex items-start gap-3">
                <Icon
                  icon="lucide:info"
                  width={20}
                  className="mt-1 shrink-0 text-accent"
                />

                <p className="text-xs leading-6 text-muted">
                  This is the preliminary area associated with
                  Visit Adun. The exact property address and
                  entrance location are yet to be verified.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* GOOGLE MAPS */}
      <section className="bg-[#EBE5D9] py-20 sm:py-24">
        <div className="max-padd-container">

          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Explore the Area
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Find Your Way to Adun
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Explore the Iworo, Badagry area using the map below.
              The map currently identifies the general area rather
              than the exact Visit Adun property.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="relative h-[350px] w-full sm:h-[450px]">
              <iframe
                src={mapUrl}
                title="Map showing Iworo, Badagry, Lagos State"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">

              <div>
                <h3 className="font-heading text-xl font-semibold text-primary">
                  Iworo, Badagry
                </h3>

                <p className="mt-1 text-sm text-muted">
                  Lagos State, Nigeria
                </p>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                Get Directions
                <Icon
                  icon="lucide:navigation"
                  width={18}
                />
              </a>

            </div>
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-muted">
            Please confirm the exact destination with Visit Adun
            before travelling. Directions currently lead to the
            general Iworo area.
          </p>

        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-primary py-20 text-background sm:py-24">
        <div className="max-padd-container text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Need More Information?
          </p>

          <h2 className="mx-auto max-w-2xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">
            Let Us Help You Plan Your Visit.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-background/65 sm:text-base">
            Have questions about finding us or planning your
            experience? Get in touch with our team.
          </p>

          <Link
            href="/contact"
            className="btn-accent mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
          >
            Contact Us
            <Icon
              icon="lucide:arrow-up-right"
              width={18}
            />
          </Link>

        </div>
      </section>
    </>
  );
}