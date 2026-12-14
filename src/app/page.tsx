import Image from "next/image";
import QuoteRequest from "./quote-request";

function AwardIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-8 w-8 fill-none stroke-red-600"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="32" cy="24" r="14" />
      <path d="M26 36l-5 18 11-6 11 6-5-18" />
      <path d="M32 16l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
    </svg>
  );
}

function ProfessionalIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-8 w-8 fill-none stroke-red-600"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="32" cy="20" r="8" />
      <path d="M18 50c1.5-10 7-16 14-16s12.5 6 14 16" />
      <path d="M12 20l2 4 4 .6-3 2.9.7 4.1-3.7-2-3.7 2 .7-4.1-3-2.9 4-.6z" />
      <path d="M52 20l2 4 4 .6-3 2.9.7 4.1-3.7-2-3.7 2 .7-4.1-3-2.9 4-.6z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-8 w-8 fill-none stroke-red-600"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="32" cy="32" r="22" />
      <path d="M32 18v15l10 6" />
    </svg>
  );
}

function ThumbsUpIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-8 w-8 fill-none stroke-red-600"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 52H12V28h12z" />
      <path d="M24 47h24c5 0 7-3 8-7l3-13c1-5-2-8-7-8H39l2-9c1-5-2-8-6-8l-11 20z" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 30L32 10l24 20" />
      <path d="M14 27v27h36V27" />
      <path d="M26 54V38h12v16" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 56V10h27v46" />
      <path d="M39 25h13v31" />
      <path d="M20 19h5M31 19h1M20 29h5M31 29h1M20 39h5M31 39h1" />
      <path d="M8 56h48" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M25 8c0 12-6 18-18 18 12 0 18 6 18 18 0-12 6-18 18-18-12 0-18-6-18-18z" />
      <path d="M47 34c0 7-4 11-11 11 7 0 11 4 11 11 0-7 4-11 11-11-7 0-11-4-11-11z" />
    </svg>
  );
}

function WindowIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="10" y="10" width="44" height="44" />
      <path d="M32 10v44M10 32h44" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HEADER */}
      <header className="absolute left-0 top-0 z-50 w-full border-b border-white/10 bg-black/95">
        <div className="mx-auto grid h-28 max-w-[1500px] grid-cols-[minmax(0,1fr)_auto_auto] lg:grid-cols-[240px_1fr_auto] items-center px-8 lg:px-12">
          <a href="#" className="flex items-center justify-start">
            <Image
              src="/images/nitas-logo-v3.png"
              alt="Nita's Cleaning Services"
              width={320}
              height={210}
              priority
              className="h-[84px] w-auto object-contain"
            />
          </a>

          <nav className="hidden items-center justify-center gap-9 text-sm font-bold uppercase tracking-wide lg:flex">
            <a className="text-red-600" href="#">
              Home
            </a>
            <a className="transition hover:text-red-500" href="#services">
              Services
            </a>
            <a className="transition hover:text-red-500" href="#request">
              Free Quote
            </a>
            <a className="transition hover:text-red-500" href="#about">
              About Us
            </a>
            <a className="transition hover:text-red-500" href="#contact">
              Contact
            </a>
          </nav>

          <div className="hidden items-center justify-end gap-7 lg:flex">
            <a
              href="tel:8436535138"
              className="text-sm font-semibold tracking-wide transition hover:text-red-500"
            >
              843-653-5138
            </a>

            <a
              href="#request"
              className="bg-red-600 px-6 py-4 text-sm font-bold uppercase tracking-wide transition hover:bg-red-700"
            >
              Request a Free Quote
            </a>
          </div>

          <a href="#request" className="col-start-3 bg-red-600 px-3 py-3 text-xs font-bold uppercase tracking-wide lg:hidden">
            Free Quote
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden pt-28">
        <div className="grid min-h-[560px] lg:h-[610px] lg:min-h-0 lg:grid-cols-[48%_52%]">
          <div className="relative z-20 flex items-center bg-black px-6 py-10 sm:px-10 lg:px-16 xl:px-20">
            <div className="mx-auto w-full max-w-2xl lg:mx-0">
              <p className="mb-5 text-sm font-black uppercase tracking-[0.25em] text-red-600">
                Professional. Reliable. Trusted.
              </p>

              <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-6xl md:text-7xl xl:text-[4.8rem]">
                Clean Isn&apos;t
                <br />
                A Service.
                <br />
                <span className="text-red-600">
                  It&apos;s A Standard.
                </span>
              </h1>

              <div className="my-6 flex items-center gap-4">
                <span className="h-px w-24 bg-red-600" />
                <span className="h-2 w-2 rotate-45 bg-red-600" />
                <span className="h-px w-10 bg-zinc-700" />
              </div>

              <p className="max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
                Professional cleaning solutions for homes, businesses and
                commercial facilities.
              </p>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#services"
                  className="bg-red-600 px-7 py-4 text-center text-sm font-black uppercase tracking-wide transition hover:bg-red-700"
                >
                  Explore Our Services →
                </a>

                <a
                  href="#contact"
                  className="border border-white/40 px-7 py-4 text-center text-sm font-black uppercase tracking-wide transition hover:bg-white hover:text-black"
                >
                  Contact Us
                </a>
              </div>
            </div>

            <div className="absolute bottom-0 right-0 hidden h-24 w-14 bg-red-600 [clip-path:polygon(100%_0,100%_100%,0_100%)] lg:block" />
          </div>

          <div className="relative min-h-[460px] overflow-hidden bg-zinc-900 lg:min-h-0">
            <Image
              src="/images/nitas-hero-mockup-photo1.png"
              alt="Professional commercial cleaning"
              fill
              priority
className="origin-right scale-[1.32] object-cover object-[92%_center] sm:object-[88%_center] md:object-[84%_center] lg:scale-[1.18] lg:object-[68%_center]"            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/5 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

            <div className="absolute bottom-8 right-8 hidden border-r-4 border-red-600 pr-5 text-right lg:block">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-red-500">
                Nita&apos;s Cleaning Services
              </p>
              <p className="mt-2 text-sm text-white/80">
                Clean spaces. Strong impressions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-white/10 bg-zinc-950">
        <div className="mx-auto grid max-w-[1500px] sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-white/10 px-8 py-6 sm:border-r lg:border-b-0">
            <div className="mb-4">
              <AwardIcon />
            </div>
            <p className="text-sm font-black uppercase tracking-wide">
              Commitment to Quality
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Every clean. Every time.
            </p>
          </div>

          <div className="border-b border-white/10 px-8 py-6 lg:border-b-0 lg:border-r">
            <div className="mb-4">
              <ProfessionalIcon />
            </div>
            <p className="text-sm font-black uppercase tracking-wide">
              Professional Service
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Standards you can depend on.
            </p>
          </div>

          <div className="border-b border-white/10 px-8 py-6 sm:border-r lg:border-b-0">
            <div className="mb-4">
              <ClockIcon />
            </div>
            <p className="text-sm font-black uppercase tracking-wide">
              On Time. Every Time.
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Your schedule is our priority.
            </p>
          </div>

          <div className="px-8 py-6">
            <div className="mb-4">
              <ThumbsUpIcon />
            </div>
            <p className="text-sm font-black uppercase tracking-wide">
              Satisfaction Focused
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              We don&apos;t just clean spaces. We build trust.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white text-black">
        <div className="mx-auto max-w-[1500px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <p className="text-sm font-black uppercase tracking-[0.3em] text-red-600">
                  What We Do
                </p>
                <span className="h-px w-16 bg-red-600" />
              </div>

              <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-6xl lg:text-7xl">
                Built Around
                <br />
                Your Space<span className="text-red-600">.</span>
              </h2>
            </div>

            <div className="max-w-2xl lg:justify-self-end">
              <p className="text-lg leading-8 text-zinc-600">
                Every space has different needs. Nita&apos;s Cleaning Services
                provides residential and commercial cleaning solutions designed
                around the property, schedule and level of service required.
              </p>

              <a
                href="#request"
                className="mt-7 inline-flex items-center gap-3 text-sm font-black uppercase tracking-[0.12em] text-red-600 transition hover:gap-5"
              >
                Request a Free Quote
                <span>→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid border-y border-black/10 lg:grid-cols-2">
          {/* RESIDENTIAL */}
          <article className="group relative min-h-[570px] overflow-hidden bg-zinc-950">
            <div
              className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(0,0,0,.98) 6%, rgba(0,0,0,.72) 46%, rgba(0,0,0,.24) 100%), url('https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1400&q=90')",
              }}
            />

            <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 lg:p-14 xl:p-16">
              <div>
                <div className="flex h-16 w-16 items-center justify-center bg-red-600 text-white">
                  <HomeIcon />
                </div>

                <p className="mt-7 text-xs font-black uppercase tracking-[0.3em] text-red-500">
                  Residential Division
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black uppercase leading-none text-white sm:text-5xl">
                  Home
                  <br />
                  Cleaning
                </h3>

                <p className="mt-6 max-w-xl text-base leading-7 text-zinc-200">
                  Professional care for the places you call home, from routine
                  weekly service to detailed one-time deep cleaning.
                </p>

                <div className="mt-8 grid max-w-xl gap-3 border-t border-white/25 pt-6 text-sm text-zinc-200 sm:grid-cols-2">
                  <p>• Weekly Cleaning</p>
                  <p>• Deep Cleaning</p>
                  <p>• Move-In / Move-Out</p>
                  <p>• Custom Add-On Services</p>
                </div>

                <a
                  href="#request"
                  className="mt-8 inline-flex items-center gap-3 border-b-2 border-red-600 pb-2 text-sm font-black uppercase tracking-wide text-white transition hover:gap-5"
                >
                  Get a Residential Quote
                  <span className="text-red-500">→</span>
                </a>
              </div>
            </div>
          </article>

          {/* COMMERCIAL */}
          <article className="group relative min-h-[570px] overflow-hidden bg-zinc-950">
            <div
              className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(0,0,0,.98) 6%, rgba(0,0,0,.72) 46%, rgba(0,0,0,.24) 100%), url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=90')",
              }}
            />

            <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 lg:p-14 xl:p-16">
              <div>
                <div className="flex h-16 w-16 items-center justify-center bg-red-600 text-white">
                  <BuildingIcon />
                </div>

                <p className="mt-7 text-xs font-black uppercase tracking-[0.3em] text-red-500">
                  Commercial Division
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black uppercase leading-none text-white sm:text-5xl">
                  Business
                  <br />
                  Cleaning
                </h3>

                <p className="mt-6 max-w-xl text-base leading-7 text-zinc-200">
                  Flexible professional cleaning solutions for offices,
                  commercial properties and facilities built around your
                  operation.
                </p>

                <div className="mt-8 grid max-w-xl gap-3 border-t border-white/25 pt-6 text-sm text-zinc-200 sm:grid-cols-2">
                  <p>• Recurring Cleaning</p>
                  <p>• One-Time Deep Cleaning</p>
                  <p>• Restrooms & Common Areas</p>
                  <p>• Office & Facility Care</p>
                </div>

                <a
                  href="#request"
                  className="mt-8 inline-flex items-center gap-3 border-b-2 border-red-600 pb-2 text-sm font-black uppercase tracking-wide text-white transition hover:gap-5"
                >
                  Get a Commercial Quote
                  <span className="text-red-500">→</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* ADDITIONAL SERVICES */}
        <div className="bg-zinc-100">
          <div className="mx-auto max-w-[1500px] px-6 py-20 sm:px-10 lg:px-16">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
              <div>
                <p className="mb-5 text-sm font-black uppercase tracking-[0.3em] text-red-600">
                  More Ways We Can Help
                </p>

                <h3 className="text-4xl font-black uppercase leading-[0.95] sm:text-5xl">
                  Additional
                  <br />
                  Services<span className="text-red-600">.</span>
                </h3>

                <p className="mt-6 max-w-md leading-7 text-zinc-600">
                  Add focused services to your cleaning request when your space
                  needs a little extra attention.
                </p>
              </div>

              <div className="grid border-l border-t border-zinc-300 sm:grid-cols-2">
                <div className="border-b border-r border-zinc-300 p-7 sm:p-8">
                  <div className="mb-6 text-red-600">
                    <SparkleIcon />
                  </div>
                  <p className="text-lg font-black uppercase">
                    Deep Cleaning
                  </p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">
                    Detailed cleaning for spaces that need additional
                    attention.
                  </p>
                </div>

                <div className="border-b border-r border-zinc-300 p-7 sm:p-8">
                  <div className="mb-6 text-red-600">
                    <WindowIcon />
                  </div>
                  <p className="text-lg font-black uppercase">
                    Window Cleaning
                  </p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">
                    Interior and exterior options for homes and businesses.
                  </p>
                </div>

                <div className="border-b border-r border-zinc-300 p-7 sm:p-8">
                  <div className="mb-6 text-3xl font-black text-red-600">
                    +
                  </div>
                  <p className="text-lg font-black uppercase">
                    Kitchen Add-Ons
                  </p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">
                    Oven interiors, refrigerator interiors and other focused
                    kitchen services.
                  </p>
                </div>

                <div className="border-b border-r border-zinc-300 p-7 sm:p-8">
                  <div className="mb-6 text-3xl font-black text-red-600">
                    +
                  </div>
                  <p className="text-lg font-black uppercase">
                    Specialty Care
                  </p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">
                    Furniture polishing, blinds, laundry and selected
                    property-specific services.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-col justify-between gap-6 border-t border-zinc-300 pt-8 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.25em] text-red-600">
                  Need Something Specific?
                </p>
                <p className="mt-2 text-lg text-zinc-700">
                  Tell us about your space and we&apos;ll help determine the
                  right service.
                </p>
              </div>

              <a
                href="#request"
                className="inline-flex items-center justify-center bg-black px-7 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-600"
              >
                Request a Free Quote →
              </a>
            </div>
          </div>
        </div>
      </section>

<section id="about" className="bg-white text-black">
  <div className="mx-auto max-w-[1500px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">

    <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">

      {/* LEFT SIDE */}
      <div>
        <p className="mb-5 text-sm font-black uppercase tracking-[0.3em] text-red-600">
          The Nita&apos;s Standard
        </p>

        <h2 className="text-[44px] font-black uppercase leading-[0.92] tracking-[-0.03em] sm:text-5xl lg:text-[58px] xl:text-[64px]">
          Because The Way
          <br />
          We Clean Reflects
          <br />
          Who We Are<span className="text-red-600">.</span>
        </h2>

        {/* RED ACCENT */}
        <div className="mt-7 h-[3px] w-20 bg-red-600" />

        <p className="mt-7 max-w-[520px] text-base leading-7 text-zinc-600">
          Our standards go beyond surface level. We focus on the details that
          matter most so you can focus on what matters to you.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="grid gap-x-12 gap-y-12 pt-1 sm:grid-cols-2">

        {/* RELIABILITY */}
        <div className="flex gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-red-600">
            <svg
              viewBox="0 0 64 64"
              className="h-8 w-8 fill-none stroke-current"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M32 8l18 7v14c0 12-7 21-18 27-11-6-18-15-18-27V15z" />
              <path d="M24 32l6 6 11-13" />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-black uppercase">
              Reliability
            </h3>

            <p className="mt-3 text-sm leading-6 text-zinc-600">
              You can count on us to show up, follow through and deliver
              consistent results.
            </p>
          </div>
        </div>

        {/* QUALITY */}
        <div className="flex gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-red-600">
            <svg
              viewBox="0 0 64 64"
              className="h-8 w-8 fill-none stroke-current"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M32 8l7 15 17 2-12 12 3 17-15-8-15 8 3-17L8 25l17-2z" />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-black uppercase">
              Quality
            </h3>

            <p className="mt-3 text-sm leading-6 text-zinc-600">
              We use proven processes, professional equipment and attention to
              detail.
            </p>
          </div>
        </div>

        {/* PROFESSIONALISM */}
        <div className="flex gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-red-600">
            <svg
              viewBox="0 0 64 64"
              className="h-8 w-8 fill-none stroke-current"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="25" cy="22" r="8" />
              <circle cx="43" cy="25" r="6" />
              <path d="M10 50c2-10 7-16 15-16s13 6 15 16" />
              <path d="M36 38c4 1 8 5 10 12" />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-black uppercase">
              Professionalism
            </h3>

            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Trained, uniformed and committed to representing our company with
              pride.
            </p>
          </div>
        </div>

        {/* ACCOUNTABILITY */}
        <div className="flex gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-red-600">
            <svg
              viewBox="0 0 64 64"
              className="h-8 w-8 fill-none stroke-current"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="17" y="12" width="30" height="40" rx="2" />
              <path d="M25 12v-4h14v4" />
              <path d="M24 25l4 4 7-8" />
              <path d="M24 39l4 4 7-8" />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-black uppercase">
              Accountability
            </h3>

            <p className="mt-3 text-sm leading-6 text-zinc-600">
              We stand behind our work and are committed to your complete
              satisfaction.
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>

      <QuoteRequest />

          {/* CONTACT */}
      <section id="contact" className="border-t border-white/10 bg-black">
        <div className="mx-auto max-w-[1500px] px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-red-500">
                Get In Touch
              </p>

              <h2 className="mt-4 text-4xl font-black uppercase leading-tight text-white sm:text-5xl">
                Ready to Request
                <br />
                Your Cleaning<span className="text-red-600">.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400">
                Have a question or prefer to speak with us directly? Contact
                Nita&apos;s Cleaning Services and we&apos;ll be happy to help.
              </p>
            </div>

            <div className="md:justify-self-end">
              <a
                href="tel:8436535138"
                className="block text-3xl font-black text-white transition hover:text-red-500 sm:text-4xl"
              >
                843-653-5138
              </a>

              <a
                href="#request"
                className="mt-6 inline-flex items-center justify-center bg-red-600 px-8 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-700"
              >
                Request a Free Quote →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-zinc-950">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-5 px-6 py-8 text-center sm:px-10 md:flex-row md:items-center md:justify-between md:text-left lg:px-16">
          <p className="text-sm font-semibold text-zinc-300">
            Nita&apos;s Cleaning Services
          </p>

          <p className="text-xs text-zinc-500">
            © 2026 Nita&apos;s Cleaning Services. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}