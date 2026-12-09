
"use client";

import { useState } from "react";
import ButtonText from "./ButtonText";

const services = [
  {
    number: "01",
    title: "Brand Strategy",
    tags: ["Research", "Positioning", "Naming"],
    description:
      "We uncover what makes your brand matter, define where it belongs, and build a strategic foundation that sets it apart.",
    details: ["Brand research", "Positioning", "Naming & messaging"],
    timeline: "3–5 weeks",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Visual Identity",
    tags: ["Logo", "Typography", "Guidelines"],
    description:
      "Distinctive identity systems that stay recognisable, relevant and impossible to confuse. From the smallest detail to the big picture.",
    details: ["Logo system", "Colour & type", "Brand guidelines"],
    timeline: "1–2 weeks",
    image:
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "Digital Experience",
    tags: ["Websites", "UI/UX", "Development"],
    description:
      "Digital experiences designed to make an impression, guide people naturally and turn attention into action.",
    details: ["Web design", "UI/UX design", "Web development"],
    timeline: "4–5 weeks",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "04",
    title: "Content & Motion",
    tags: ["Photography", "Video", "Motion"],
    description:
      "Visual storytelling that gives your brand a voice, a feeling and a reason to be remembered.",
    details: ["Art direction", "Photography & video", "Motion graphics"],
    timeline: "4–8 weeks",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "05",
    title: "Growth & Marketing",
    tags: ["Campaigns", "Social", "Growth"],
    description:
      "We connect creative thinking with strategic distribution to help brands reach the right people and grow.",
    details: ["Digital campaigns", "Social media", "Growth strategy"],
    timeline: "Ongoing",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080808] px-5  text-[#f5f0e8] sm:px-8 md:px-10"
    >
      {/* TOP BAR */}
      <div className="flex flex-wrap items-center gap-4 text-[10px] font-medium uppercase tracking-[0.2em] md:text-xs">
        <span className="text-[#cc5500]">(02)</span>
        <span className="text-white/70">SERVICES</span>

        <div className="hidden h-px flex-1 bg-white/15 md:block" />

        <span className="text-white/45">
          FIVE DISCIPLINES — ONE TEAM
        </span>
      </div>

      {/* INTRO */}
      <div className="grid gap-12 py-20 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
        <h2 className="font-[var(--font-heading)] text-4xl font-medium leading-[0.95] tracking-[-0.055em] sm:text-5xl  md:text-5xl lg:text-7xl xl:text-[80px]">
          Everything your brand
          <br />
          needs to{" "}
          <span className="font-serif font-normal italic text-[#cc5500]">
            stand out
          </span>{" "}
          —
          <br />
          under one roof.
        </h2>

        <div className="max-w-md lg:ml-auto">
          <p className="max-w-sm text-sm leading-7 text-white/55">
            Pick one discipline or the full stack. Every engagement is
            led by senior people and shaped around the outcome, not the hours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button className="group flex items-center gap-3 rounded-full bg-[#cc5500] px-4 py-4 text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-current transition-transform duration-300 group-hover:-translate-y-1">
                ↓
              </span>
              <ButtonText text="Capabilities deck" />
            </button>

            <a
              href="#service-list"
              className="group text-xs text-white/60 transition-colors hover:text-[#cc5500]"
            >
              Explore services
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* SERVICE LIST */}
      <div id="service-list" className="relative">
        {services.map((service, index) => {
          const isActive = activeService === index;
          const isHovered = hoveredService === index;

          return (
            <div
              key={service.number}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              className={`group relative border-t transition-all duration-700 ${
                isActive
                  ? "border-[#cc5500]/50 bg-[radial-gradient(ellipse_at_15%_50%,rgba(204,85,0,0.28),transparent_70%),linear-gradient(100deg,rgba(204,85,0,0.12),rgba(100,20,10,0.12),rgba(0,0,0,0.1))]"
                  : "border-white/15 hover:border-white/30"
              }`}            >
              {/* HOVER IMAGE */}
              <div
                className={`pointer-events-none absolute right-[40%] top-1/2 z-20 hidden w-[240px] -translate-y-1/2 transition-all duration-500 ease-out md:block lg:w-[300px] ${
                  isHovered
                    ? "translate-y-[-55%] rotate-[-4deg] scale-100 opacity-100"
                    : "translate-y-[-45%] rotate-[5deg] scale-90 opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-xl border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
                  <img
                    src={service.image}
                    alt=""
                    className={`h-[190px] w-full object-cover transition-transform duration-700 lg:h-[230px] ${
                      isHovered ? "scale-100" : "scale-110"
                    }`}
                  />
                  <div className="absolute inset-0 bg-black/15" />
                </div>
              </div>

              {/* TRIGGER */}
              <button
                type="button"
                onClick={() => setActiveService(isActive ? -1 : index)}
                aria-expanded={isActive}
                className="relative z-10 flex w-full flex-row gap-5 py-7 text-left sm:py-9 lg:flex-row lg:items-center lg:gap-8"
              >
                <span className="text-xs tracking-[0.15em] text-[#cc5500]">
                  {service.number}
                </span>

                <span
                  className={`flex-1 font-[var(--font-heading)] tracking-[-0.04em] transition-all duration-500 ${
                    isActive
                      ? "font-serif text-4xl italic font-normal text-[#ffb45e] sm:text-4xl md:text-4xl lg:text-5xl"
                      : "text-3xl text-[#f5f0e8] sm:text-4xl md:text-4xl lg:text-5xl"
                  }`}
                >
                  {service.title}
                </span>

                <div className="flex flex-wrap items-center gap-2 lg:mr-16 hidden lg:block md:block">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] tracking-wide text-white/45 transition-colors duration-300 group-hover:border-[#cc5500]/40 group-hover:text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-300 ${
                    isActive
                      ? "rotate-180 border-[#cc5500] bg-[#cc5500] text-black"
                      : "border-white/20 text-white/60 group-hover:border-[#cc5500] group-hover:text-[#cc5500]"
                  }`}
                >
                  {isActive ? "−" : "+"}
                </span>
              </button>

              {/* ACCORDION CONTENT */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-700 ease-in-out ${
                  isActive
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-8 pb-10 pl-0 sm:pl-12 lg:pl-[5.5rem] xl:grid-cols-[1.1fr_1.1fr_0.65fr_0.65fr] xl:gap-10">

                    {/* DESCRIPTION */}
                    <div className="max-w-md">
                      <p className="text-sm leading-7 text-[#f5f0e8]/75 sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    {/* DELIVERABLES */}
                    <div className="flex flex-wrap content-start gap-2">
                      {service.details.map((detail) => (
                        <span
                          key={detail}
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs text-[#f5f0e8]/90 backdrop-blur-sm transition-colors hover:border-[#cc5500]/60"
                        >
                          <span className="text-[#cc5500]">✦</span>
                          {detail}
                        </span>
                      ))}
                    </div>

                    {/* TIMELINE */}
                    <div className="pt-1">
                      <span className="text-[10px] font-medium tracking-[0.2em] text-[#f5f0e8]/60">
                        TIMELINE
                      </span>

                      <h4 className="mt-2 text-2xl font-semibold tracking-tight text-[#f5f0e8] sm:text-3xl">
                        {service.timeline}
                      </h4>
                    </div>

                    {/* IMAGE */}
                    <div className="relative ml-auto w-full max-w-[220px] overflow-hidden rounded-t-[100px] rounded-b-xl border border-white/10 xl:max-w-[200px]">
                      <img
                        src={service.image}
                        alt={`${service.title} creative showcase`}
                        className="h-[220px] w-full object-cover transition-transform duration-1000 hover:scale-110 sm:h-[260px]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#cc5500]/30 via-transparent to-transparent" />
                    </div>

                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-white/15" />
    </section>
  );
}
