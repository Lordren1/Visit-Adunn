'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only.
    // Connect this to the backend API later.
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="bg-background text-[#242824]"> 
      {/* CONTACT HERO */}
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[#183525] px-6 py-24 text-center ">
        <div className="absolute inset-0">
          <Image
            src="/images/contact/adun-escape.jpg"
            alt="Visit Adun nature retreat"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-5 block text-sm uppercase tracking-[0.3em] text-[#D9A441]">
            Get in touch
          </span>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            Let&apos;s Plan Your Visit
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[#72776F] leading-8  md:text-lg">
            Whether you are planning a peaceful escape, a dining experience,
            or a moment of relaxation, we would love to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION AND FORM */}
      <section className="px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          {/* CONTACT DETAILS */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C28B2B]">
              Contact information
            </span>

            <h2 className="mt-4 font-serif text-3xl leading-snug text-[#183525] md:text-4xl">
              We&apos;re here to help you plan something special.
            </h2>

            <p className="mt-5 max-w-md leading-8 text-[#72776F]">
              Have a question about visiting Adun, our experiences,
              or making an enquiry? Reach out to us through any of
              the channels below.
            </p>

            <div className="mt-10 space-y-8">

              {/* EMAIL */}
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#183525]">
                  Email address
                </p>
                <a
                  href="mailto:hello@visitadun.example"
                  className="mt-2 inline-block text-[#72776F] transition hover:text-[#C28B2B]"
                >
                  hello@visitadun.example
                </a>
              </div>

              {/* Phone */}
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#183525]">
                  Phone number
                </p>
                <p className="mt-2 text-[#72776F]">
                  +234 000 000 0000
                </p>
              </div>

              {/* Location */}
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#183525]">
                  Location
                </p>
                <p className="mt-2 text-[#72776F]">
                  Adun, Nigeria
                </p>
              </div>

              {/* Social Media */}
              <div>
               <p className="text-sm font-semibold uppercase tracking-wider text-[#183525]">
                  Follow our journey
                </p> 

                <a
                  href="https://www.instagram.com/visitadun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-[#72776F] transition hover:text-[#C28B2B]"
                >
                  Instagram — @visitadun
                </a>
              </div>
              
            </div>
          </div>

          {/* ENQUIRY FORM */}
          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
            <h3 className="font-serif text-2xl text-[#183525] md:text-3xl">
              Send us an enquiry
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#72776F]">
              Complete the form below and let us know how we can assist you.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-6 rounded-lg border border-[#719477]/40 bg-[#719477]/10 p-4 text-sm leading-6 text-[#183525]"
              >
                Your enquiry form has been submitted.
                No message has been sent to Visit Adun yet.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 md:grd-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">
                    Full name *
                  </label>
                  <input 
                    id="name"
                    name="name"
                    text="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-lg border borde-[#E5DED1] bg-[#F5F0E6]/40 px-4 py-3 outline-none transition focus:border-[#719477]"

                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email address *
                  </label>
                  <input 
                    id="email"
                    name="email"
                    text="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="johnDoe@exaple.com"
                    className="w-full rounded-lg border borde-[#E5DED1] bg-[#F5F0E6]/40 px-4 py-3 outline-none transition focus:border-[#719477]"

                  />
                </div>

              </div>

              <div className="grid gap-6 md:grd-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                    Phone number *
                  </label>
                  <input 
                    id="phone"
                    name="phone"
                    formEncType="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    className="w-full rounded-lg border borde-[#E5DED1] bg-[#F5F0E6]/40 px-4 py-3 outline-none transition focus:border-[#719477]"

                  />
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium">
                    Enquiry subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E5DED1] bg-[#F5F0E6]/40 px-4 py-3 outline-none transition focus:border-[#719477]"
                  >
                    <option value="">Select a subject</option>
                    <option value="General enquiry">General enquiry</option>
                    <option value="Adun Escape">Adun Escape</option>
                    <option value="Dining">Dining</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Activities">Activities</option>
                    <option value="Events">Events</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Your message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-lg border border-[#E5DED1] bg-[#F5F0E6]/40 px-4 py-3 outline-none transition focus:border-[#719477]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#244B36] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#183525] md:w-auto"
              >
                Send Enquiry
              </button>

              <p className="text-xs leading-5 text-[#72776F]">
                This is a frontend demonstration. Enquiries are not yet
                stored or delivered to an email address.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* EXPERIENCE CTA */}
      <section className="bg-[#183525] px-6 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">

          <span className="text-sm uppercase tracking-[0.25em] text-[#D9A441]">
            Your escape awaits
          </span>

          <h2 className="mt-5 font-serif text-3xl leading-snug md:text-5xl">
            Take a moment to reconnect with nature.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/75">
            Discover the peaceful surroundings, memorable experiences
            and natural beauty that make Visit Adun special.
          </p>

          <Link
            href="/offerings"
            className="mt-8 inline-flex rounded-full bg-[#D9A441] px-8 py-4 text-sm font-semibold text-[#183525] transition hover:bg-[#C28B2B]"
          >
            Explore Our Offerings
          </Link>

        </div>
      </section>
    </main>
  );
}