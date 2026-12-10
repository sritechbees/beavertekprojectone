
"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// =========================================
// TESTIMONIAL DATA — CONTENT UNCHANGED
// =========================================

const testimonials = [
  {
    name: "Brent",
    role: "Senior Vice President",
    project: "Tablu Reporting",
    quote:
      "I wanted to take a moment to personally thank you for the exceptional work you have done on Tablu Reporting. Your dedication, attention to details, and willingness to go beyond expectations truly stood out.",
  },
  {
    name: "Cooraez",
    role: "CEO",
    project: "Project Excellence",
    quote:
      "BeaverTek efforts not only contributed to the success of the project but also set a high standard for excellence with the team. It's rare to see such initiatives and commitment, and I want you to know that it has not gone unnoticed.",
  },
  {
    name: "Ravi Rajagopal",
    role: "CEO",
    project: "Campus solutions",
    quote:
      "I just wanted to give a big shoutout for the incredible work BeaverTek did on campus solutions. BeaverTek didn't just check the boxes they went all in, and it made a huge difference.",
  },
];

// =========================================
// SECTION HEADING
// =========================================

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <div
      className="mx-auto mb-9 max-w-3xl text-center sm:mb-11 lg:mb-12"
      data-aos="fade-up"
      data-aos-duration="850"
    >
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#3E7BD6] sm:text-xs">
        {eyebrow}
      </p>

      <h2 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.045em] text-[#101828] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <p className="mx-auto mt-3 max-w-3xl text-[13px] leading-7 text-[#596579] sm:mt-4 sm:text-[15px] sm:leading-8 lg:text-base">
        {description}
      </p>
    </div>
  );
}

// =========================================
// TESTIMONIAL CARD
// =========================================

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
}) {
  return (
    <figure
      data-aos="fade-up"
      data-aos-duration="850"
      data-aos-delay={index * 120}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#E8EDF5] bg-white p-5 shadow-[0_8px_30px_rgba(16,24,40,0.045)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#7A4FD1]/30 hover:shadow-[0_20px_45px_rgba(62,123,214,0.12)] sm:rounded-[26px] sm:p-6 lg:p-7"
    >
      {/* TOP GRADIENT ACCENT */}

      <div className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-[linear-gradient(90deg,#29B6F0,#3E7BD6,#7A4FD1,#B93FC9)] transition-transform duration-500 group-hover:scale-x-100" />

      {/* SUBTLE HOVER GLOW */}

      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#29B6F0]/[0.07] opacity-0 blur-[65px] transition-opacity duration-500 group-hover:opacity-100" />

      {/* CARD HEADER */}

      <div className="relative z-10 flex items-center justify-between gap-3">

        {/* QUOTE ICON */}

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(41,182,240,0.12),rgba(122,79,209,0.10))] transition-all duration-500 group-hover:scale-110 group-hover:rotate-[-5deg] sm:h-14 sm:w-14">
          <span className="mt-3 bg-[linear-gradient(110deg,#29B6F0,#3E7BD6,#7A4FD1,#B93FC9)] bg-clip-text text-[48px] font-extrabold leading-none text-transparent sm:text-[54px]">
            “
          </span>
        </div>

        {/* PROJECT TAG */}

        {testimonial.project && (
          <span className="max-w-[65%] rounded-full border border-[#3E7BD6]/15 bg-[#F4F7FD] px-3 py-2 text-right text-[9px] font-bold leading-tight text-[#3E7BD6] transition-colors duration-300 group-hover:border-[#7A4FD1]/25 group-hover:bg-[#F7F3FF] sm:text-[10px]">
            {testimonial.project}
          </span>
        )}
      </div>

      {/* TESTIMONIAL TEXT */}

      <blockquote className="relative z-10 my-6 flex-1 text-[13px] font-normal leading-[1.9] text-[#596579] transition-colors duration-300 group-hover:text-[#354256] sm:my-7 sm:text-[14px] sm:leading-[1.9]">
        {testimonial.quote}
      </blockquote>

      {/* DIVIDER */}

      <div className="relative z-10 mb-5 h-px w-full bg-[#EAEFF5] transition-colors duration-300 group-hover:bg-[#DCE5F4]" />

      {/* CUSTOMER DETAILS */}

      <figcaption className="relative z-10 flex items-center gap-3">

        {/* AVATAR */}

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#29B6F0,#3E7BD6,#7A4FD1,#B93FC9)] p-[1.5px] transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
            <span className="bg-[linear-gradient(110deg,#29B6F0,#3E7BD6,#7A4FD1)] bg-clip-text text-sm font-extrabold text-transparent sm:text-base">
              {testimonial.name.charAt(0)}
            </span>
          </div>
        </div>

        {/* NAME AND ROLE */}

        <div className="min-w-0">
          <strong className="block truncate text-[13px] font-bold text-[#101828] transition-colors duration-300 group-hover:text-[#3E7BD6] sm:text-sm">
            {testimonial.name}
          </strong>

          <span className="mt-1 block text-[10px] font-medium text-[#8490A2] sm:text-xs">
            {testimonial.role}
          </span>
        </div>

        {/* VERIFIED DECORATIVE ICON */}

        <div className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F7FC] text-[#3E7BD6] transition-all duration-300 group-hover:bg-[#EEF2FF]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M5 12.5L9.5 17L19 7"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </figcaption>

      {/* BOTTOM GRADIENT LINE */}

      <div className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[linear-gradient(90deg,#29B6F0,#3E7BD6,#7A4FD1,#B93FC9)] transition-transform duration-500 group-hover:scale-x-100" />
    </figure>
  );
}

// =========================================
// MAIN DRIVING SUCCESS SECTION
// =========================================

export default function DrivingSuccess() {
  useEffect(() => {
    AOS.init({
      duration: 850,
      once: true,
      offset: 50,
      easing: "ease-out-cubic",
      mirror: false,
      anchorPlacement: "top-bottom",
    });

    AOS.refresh();

    return () => {
      AOS.refreshHard();
    };
  }, []);

  return (
    <section
      id="customer-testimonials"
      className="relative isolate overflow-hidden bg-white py-11 sm:py-14 lg:py-[72px]"
    >
      {/* BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#F8FAFD_55%,#FCFAFF_100%)]"
      />

      

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.12] [background-image:linear-gradient(rgba(41,182,240,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(122,79,209,0.08)_1px,transparent_1px)] [background-size:50px_50px]"
      />

      {/* TOP GRADIENT LINE */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 h-px w-full bg-gradient-to-r from-transparent via-[#29B6F0]/40 to-transparent"
      />

      {/* MAIN CONTENT */}

      <div className="container relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* SECTION HEADING */}

        <SectionHeading
          eyebrow="Our customers"
          title={
            <>
              Driving success through{" "}
              <span className="bg-[linear-gradient(110deg,#29B6F0_0%,#3E7BD6_35%,#7A4FD1_70%,#B93FC9_100%)] bg-clip-text font-extrabold text-transparent">
                partnership.
              </span>
            </>
          }
          description="Our customers are at the heart of everything we do. From Fortune 500 companies to fast-growing startups, BeaverTek empowers organizations with scalable IT solutions, deep technical expertise and a commitment to long-term success."
        />

        {/* TESTIMONIAL CARDS */}

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* BOTTOM GRADIENT LINE */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-px w-full bg-gradient-to-r from-transparent via-[#7A4FD1]/40 to-transparent"
      />
    </section>
  );
}
