
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MoreProjects from "./MoreProjects";

const projects = [
  {
    number: "01",
    client: "NORTHWIND",
    title: "Banking that feels",
    italic: "human.",
    categories: ["Fintech", "Rebrand", "Mobile app"],
    year: "2026",
    description: "A more human approach to digital banking.",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=2000&q=90",
    accent: "#cc5500",
    details: ["Brand identity", "Digital product"],
  },
  {
    number: "02",
    client: "LUMEN ARCHITECTS",
    title: "Spaces that",
    italic: "speak.",
    categories: ["Architecture", "Website", "WebGL"],
    year: "2025",
    description: "A digital identity inspired by architectural form.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90",
    accent: "#cc5500",
    details: ["Art direction", "Web experience"],
  },
  {
    number: "03",
    client: "MONO HOUSE",
    title: "A different kind",
    italic: "of living.",
    categories: ["Hospitality", "Identity", "Motion"],
    year: "2025",
    description: "Building a distinctive world for modern hospitality.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90",
    accent: "#cc5500",
    details: ["Visual identity", "Campaign"],
  },
  {
    number: "04",
    client: "FORM & FUNCTION",
    title: "Design with",
    italic: "purpose.",
    categories: ["Lifestyle", "Campaign", "Digital"],
    year: "2024",
    description: "Turning everyday objects into meaningful experiences.",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=90",
    accent: "#cc5500",
    details: ["Brand strategy", "Creative direction"],
  },
];

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const stack = stackRef.current;
    const cards = cardsRef.current.filter(
      (card): card is HTMLDivElement => card !== null
    );

    if (!section || !stack || cards.length !== projects.length) return;

    const ctx = gsap.context(() => {
      gsap.set(cards[0], {
        yPercent: 0,
        scale: 1,
        rotation: 0,
      });

      gsap.set(cards.slice(1), {
        yPercent: 110,
        scale: 1,
        rotation: 0,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stack,
          start: "top top+=90",
          end: `+=${projects.length * 85}%`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length)
            );

            setActiveCard(index);
          },
        },
      });

      cards.forEach((card, index) => {
        if (index === 0) return;

        timeline
          .to(
            cards[index - 1],
            {
              scale: 0.94,
              y: -28,
              duration: 1,
              ease: "none",
            },
            index - 1
          )
          .to(
            card,
            {
              yPercent: 0,
              duration: 1,
              ease: "none",
            },
            index - 1
          );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
    <section
      ref={sectionRef}
      id="selected-work"
      className="relative overflow-hidden bg-[#050505] pt-10 pb-10 px-5 text-[#f5f0df] md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* SECTION INDEX */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] font-medium uppercase tracking-[0.2em] md:text-xs">
          <span className="text-[#cc5500]">(04)</span>
          <span className="text-white/70">SELECTED WORKS</span>

          <div className="hidden h-px flex-1 bg-white/15 md:block" />

          <span className="text-white/45">
            2025-2026
          </span>
        </div>

        {/* STATEMENT */}
        <div className="grid grid-cols-1 gap-8 pb-16 md:grid-cols-2 md:items-end md:pb-24">
        <div>
        <h2 className="mt-14 text-white/90 max-w-[1250px] text-4xl font-medium leading-[1.08] tracking-tight md:mt-20 md:text-5xl lg:text-7xl xl:text-[80px]">
          Work that{" "}
          <span className="font-normal italic text-[#cc5500]">
            moves
          </span>
          <br />
          people.
          <sup className="ml-3 align-top font-[var(--font-clash)] text-sm tracking-normal text-[#cc5500] md:text-xl">
            (12)
          </sup>
          </h2>
        </div>

        <div className="flex flex-col justify-end md:items-end">
          <p className="max-w-[430px] text-sm leading-7 text-white/55 md:text-base md:leading-8">
            A few recent projects we are proud of — each one built to
            perform, not just to look good. Explore the work and see
            what happens when strategy meets creativity.
          </p>

          <div className="mt-10 flex items-center gap-4 text-[10px] tracking-[0.2em] text-white/60">
            <span className="relative h-px w-12 overflow-hidden bg-[#cc5500]/90">
              <span className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-[#fff2df]/50 to-transparent animate-[scrollGlow_2s_ease-in-out_infinite]" />
            </span>
            SCROLL TO EXPLORE
          </div>
          </div>
        </div>


        {/* PROJECT STACK */}
        <div
          ref={stackRef}
          className="relative h-[min(72vh,720px)] min-h-[480px] w-full"
        >
          {projects.map((project, index) => (
            <article
              key={project.number}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="absolute inset-0 overflow-hidden rounded-[20px] border border-white/10 bg-[#17110e] shadow-[0_30px_100px_rgba(0,0,0,0.4)] md:rounded-[30px]"
              style={{
                zIndex: index + 1,
              }}
            >
              {/* PROJECT IMAGE */}
              <div
                className={`absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out ${
                  hoveredCard === index ? "scale-105" : "scale-100"
                }`}
                style={{
                  backgroundImage: `url("${project.image}")`,
                }}
              />

              {/* IMAGE COLOUR TREATMENT */}
              <div
                className="absolute inset-0 transition-opacity duration-700"
                style={{
                  background: `linear-gradient(115deg, rgba(204,85,0,${
                    hoveredCard === index ? "0.48" : "0.38"
                  }) 0%, rgba(15,10,10,0.9) 60%, rgba(5,5,5,0.6) 100%)`,
                }}
              />

              {/* DARK TEXT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/15 to-[#050505]/10" />

              {/* TOP DETAILS */}
              <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-3 md:left-10 md:right-10 md:top-9">
                <span className="text-sm font-medium tracking-wide text-white md:text-base">
                  {project.number}
                  <span className="text-white/50"> / 04</span>
                </span>

                <div className="flex max-w-[75%] flex-wrap justify-end gap-2">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[9px] font-medium text-white backdrop-blur-md md:px-4 md:text-[11px]"
                    >
                      {category}
                    </span>
                  ))}

                  <span className="rounded-full bg-[#cc5500] px-3 py-1.5 text-[9px] font-semibold text-black md:px-4 md:text-[11px]">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* BOTTOM DETAILS */}
              <div className="absolute bottom-6 left-5 right-5 flex flex-col justify-between gap-8 md:bottom-10 md:left-10 md:right-10 md:flex-row md:items-end">
                <div className="max-w-3xl">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="mt-10 flex items-center gap-4 text-[10px] tracking-[0.2em] text-white/60">
                      <span className="relative h-px w-12 overflow-hidden bg-[#cc5500]/90">
                        <span className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-[#fff2df]/50 to-transparent animate-[scrollGlow_2s_ease-in-out_infinite]" />
                      </span>
                      SCROLL TO EXPLORE
                    </div>
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-white/80 md:text-xs">
                      {project.client}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-clash)] text-4xl font-medium leading-[0.9] tracking-[-0.06em] text-white md:text-6xl lg:text-7xl">
                    {project.title}
                    <span className="mt-1 block font-serif font-normal italic text-[#ff9860]">
                      {project.italic}
                    </span>
                  </h3>

                  <p className="mt-5 max-w-md text-xs leading-6 text-white/65 md:text-sm">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-white/20 px-3 py-1.5 text-[9px] text-white/70"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>

                {/* PROJECT INDICATOR */}
                <div className="flex shrink-0 items-center gap-3 self-end">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
                    Explore project
                  </span>

                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-xl text-white transition-all duration-500 ${
                      hoveredCard === index
                        ? "rotate-45 border-[#cc5500] bg-[#cc5500] text-white"
                        : ""
                    }`}
                  >
                    ↗
                  </span>
                </div>
              </div>

              {/* HOVER BORDER */}
              <div
                className={`pointer-events-none absolute inset-0 rounded-[20px] border transition-all duration-500 md:rounded-[30px] ${
                  hoveredCard === index
                    ? "border-[#ff9860]/70"
                    : "border-transparent"
                }`}
              />
            </article>
          ))}
        </div>

        {/* BOTTOM PROGRESS */}
        <div className="mt-8 flex items-center gap-5">
          <div className="h-px flex-1 overflow-hidden bg-white/15">
            <div
              className="h-full bg-[#cc5500] transition-all duration-500"
              style={{
                width: `${((activeCard + 1) / projects.length) * 100}%`,
              }}
            />
          </div>

          <span className="min-w-[55px] text-right text-[10px] tracking-[0.15em] text-white/60">
            0{activeCard + 1} / 04
          </span>
        </div>

      </div>
      </section>
      <MoreProjects />
      </>
  );
}
