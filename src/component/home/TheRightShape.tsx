
"use client";

import { useEffect } from "react";
import {
  BriefcaseBusiness,
  UsersRound,
  Headset,
  BrainCircuit,
  ArrowUpRight,
} from "lucide-react";
import type { ReactNode } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// =========================================
// ENGAGEMENT MODELS DATA — UNCHANGED
// =========================================

const engagementModels = [
  {
    title: "Fixed-scope project",
    description:
      "A defined deliverable, fixed price after a paid discovery.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Dedicated team",
    description:
      "A US-based lead and India engineering team, on a monthly retainer.",
    icon: UsersRound,
  },
  {
    title: "Managed services",
    description:
      "Monthly support, monitoring and maintenance for what we build or inherit.",
    icon: Headset,
  },
  {
    title: "Fractional CTO",
    description:
      "Senior technology and architecture guidance for companies without a technical leader.",
    icon: BrainCircuit,
  },
];

// =========================================
// EYEBROW
// =========================================

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.23em] text-[#3E7BD6] sm:text-xs">
      {children}
    </p>
  );
}

// =========================================
// ENGAGEMENT ITEM
// =========================================

function EngagementItem({
  model,
  index,
}: {
  model: (typeof engagementModels)[number];
  index: number;
}) {
  const Icon = model.icon;

  return (
    <article
      data-aos="fade-up"
      data-aos-duration="850"
      data-aos-delay={index * 100}
      className="group relative flex h-full min-w-0 items-start gap-4 overflow-hidden rounded-2xl bg-white px-4 py-5 transition-all duration-500 hover:-translate-y-1 hover:bg-[#FCFCFF] hover:shadow-[0_12px_35px_rgba(62,123,214,0.08)] sm:gap-5 sm:px-5 sm:py-6 lg:gap-6 lg:px-6 lg:py-7"
    >
      {/* ICON CONTAINER */}

      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[15px] bg-[#F2F7FD] transition-all duration-500 group-hover:bg-[#EDF2FF] sm:h-[54px] sm:w-[54px] sm:rounded-[17px]">

        <div className="absolute inset-0 bg-gradient-to-br from-[#29B6F0]/10 via-[#7A4FD1]/10 to-[#B93FC9]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <Icon
          size={23}
          strokeWidth={1.8}
          className="relative z-10 text-[#3E7BD6] transition-all duration-500 group-hover:scale-110 group-hover:text-[#7A4FD1] sm:h-6 sm:w-6"
        />
      </div>

      {/* CONTENT */}

      <div className="relative z-10 min-w-0 flex-1">

        <div className="flex items-center justify-between gap-2">

          <h3 className="text-[17px] font-bold leading-snug tracking-[-0.025em] text-[#101828] transition-colors duration-300 group-hover:text-[#3E7BD6] sm:text-[19px] lg:text-[21px]">
            {model.title}
          </h3>

          {/* ARROW */}

          <ArrowUpRight
            size={18}
            strokeWidth={1.8}
            className="shrink-0 text-[#AAB4C3] opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#7A4FD1] group-hover:opacity-100"
          />
        </div>

        <p className="mt-2 max-w-lg text-[13px] leading-[1.8] text-[#667085] sm:text-[14px] sm:leading-7 lg:text-[15px]">
          {model.description}
        </p>

        {/* BOTTOM GRADIENT ACCENT */}

        <div className="mt-4 h-[2px] w-9 rounded-full bg-gradient-to-r from-[#29B6F0] via-[#7A4FD1] to-[#B93FC9] opacity-50 transition-all duration-500 group-hover:w-16 group-hover:opacity-100" />

      </div>

      {/* BOTTOM HOVER ACCENT */}

      <div className="pointer-events-none absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-gradient-to-r from-[#29B6F0]/60 via-[#7A4FD1]/50 to-[#B93FC9]/50 transition-transform duration-500 group-hover:scale-x-100 sm:left-5 sm:right-5 lg:left-6 lg:right-6" />
    </article>
  );
}

// =========================================
// MAIN THE RIGHT SHAPE SECTION
// =========================================

export default function TheRightShape() {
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
      id="engage"
      className="relative isolate overflow-hidden bg-white py-11 sm:py-14 lg:py-[76px]"
    >
      {/* =====================================
          WHITE BACKGROUND DESIGN
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-white"
      />

      {/* SUBTLE CYAN GLOW */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 z-0 h-[280px] w-[280px] rounded-full bg-[#29B6F0]/[0.045] blur-[110px] sm:h-[360px] sm:w-[360px]"
      />

      {/* SUBTLE VIOLET GLOW */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 z-0 h-[300px] w-[300px] rounded-full bg-[#7A4FD1]/[0.045] blur-[110px] sm:h-[380px] sm:w-[380px]"
      />

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <div className="container relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-10">

        {/* =====================================
            LEFT CONTENT
        ===================================== */}

        <div
          data-aos="fade-right"
          data-aos-duration="900"
          className="w-full lg:sticky lg:top-28 lg:h-fit"
        >

          <Eyebrow>How we engage</Eyebrow>

          <h2 className="max-w-xl text-[32px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#101828] sm:text-4xl md:text-5xl lg:text-[54px]">
            The right shape

            <span className="mt-1 block bg-[linear-gradient(110deg,#29B6F0_0%,#3E7BD6_35%,#7A4FD1_70%,#B93FC9_100%)] bg-clip-text text-transparent">
              for the work.
            </span>
          </h2>

          <p className="mt-4 max-w-sm text-[14px] leading-7 text-[#667085] sm:mt-5 sm:text-[15px] sm:leading-8 lg:text-base">
            Start with a clear problem. Choose the engagement that fits
            what you need.
          </p>

          {/* GRADIENT ACCENT */}

          <div className="mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#29B6F0] via-[#7A4FD1] to-[#B93FC9] sm:mt-7 sm:w-20" />

        </div>

        {/* =====================================
            RIGHT CONTENT
        ===================================== */}

        <div
          className="relative w-full"
          data-aos="fade-left"
          data-aos-duration="900"
        >

          {/* ENGAGEMENT CARDS */}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1 lg:gap-3">

            {engagementModels.map((model, index) => (
              <EngagementItem
                key={model.title}
                model={model}
                index={index}
              />
            ))}

          </div>

        </div>
      </div>

      {/* BOTTOM GRADIENT LINE */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-px w-full bg-gradient-to-r from-transparent via-[#7A4FD1]/30 to-transparent"
      />

    </section>
  );
}
