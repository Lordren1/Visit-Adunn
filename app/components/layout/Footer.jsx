
"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import Logo from "./header/Logo";
import { useEffect, useState } from "react";

// Add the confirmed contact details when available.
const contactDetails = {
  email: "",
  phone: "",
};

// Add the official Visit Adun social media URLs here.
const socialLinks = [
  // { name: "Instagram", icon: "mdi:instagram", href: "https://www.instagram.com/..." },
  // { name: "Facebook", icon: "mdi:facebook", href: "https://www.facebook.com/..." },
  // { name: "TikTok", icon: "ic:baseline-tiktok", href: "https://www.tiktok.com/@..." },
];

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "All Experiences", href: "/offerings" },
      { label: "Nature & Lake", href: "/nature" },
      { label: "Adun Escape", href: "/adun-escape" },
      { label: "Activities", href: "/activities" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Discover Adun",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Dining", href: "/dining" },
      { label: "Wellness", href: "/wellness" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    title: "Plan Your Visit",
    links: [
      { label: "Plan Your Visit", href: "/visit" },
      { label: "Make an Enquiry", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-primary pt-16 pb-8 text-background sm:pt-20">
      <div className="max-padd-container">

        {/* TOP FOOTER SECTION */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-center">

          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              YOUR NEXT EXPERIENCE AWAITS
            </p>

            <h2 className="font-heading text-background text-2xl font-semibold leading-tight sm:text-3xl">
              Make Time for Something Different.
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-background">
              Discover nature, relaxation and memorable experiences
              at Visit Adun.
            </p>
          </div>

          <Link
            href="/visit"
            className="btn-accent text-background inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
          >
            Plan Your Visit
            <Icon icon="lucide:arrow-up-right" width={19} />
          </Link>
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">

          {/* BRAND INFORMATION */}
          <div className="space-y-5 sm:col-span-2  lg:col-span-4">
            <Logo sticky={false} />

            <p className="max-w-sm text-sm text-background leading-7">
              Visit Adun is a destination for nature, relaxation
              and memorable experiences. Take a break from the
              everyday, reconnect with what matters and discover
              a refreshing escape.
            </p>

            {/* SOCIAL MEDIA */}
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-2">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-background/70 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-primary"
                  >
                    <Icon icon={social.icon} width={19} height={19} />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* FOOTER NAVIGATION COLUMNS */}
          {footerLinks.map((column) => (
            <div key={column.title} className="space-y-5 lg:col-span-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-background">
                {column.title}
              </h3>

              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-background transition-colors duration-300 hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CONTACT INFORMATION */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background">
              Get in Touch
            </h3>

            <p className="text-sm leading-7 text-background">
              Have a question or planning a visit? Get in touch
              with our team.
            </p>

            {contactDetails.email && (
              <a
                href={`mailto:${contactDetails.email}`}
                className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-accent"
              >
                <Icon
                  icon="lucide:mail"
                  width={18}
                  className="shrink-0 text-accent"
                />
                {contactDetails.email}
              </a>
            )}

            {contactDetails.phone && (
              <a
                href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-accent"
              >
                <Icon
                  icon="lucide:phone"
                  width={18}
                  className="shrink-0 text-accent"
                />
                {contactDetails.phone}
              </a>
            )}

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all hover:gap-3"
            >
              Contact Our Team
              <Icon icon="lucide:arrow-up-right" width={17} />
            </Link>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-background">
            &copy; {currentYear} Visit Adun. All Rights Reserved.
          </p>

          <Link
            href="/"
            className="text-xs text-background transition-colors hover:text-accent"
          >
            Experience nature. Discover Adun.
          </Link>
        </div>
      </div>
    </footer>
  );
}
