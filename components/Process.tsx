
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProcessCTA from "./ProcessCTA";


const steps = [
  {
    number: "01",
    title: "Discover",
    icon: "⌕",
    description:
      "Workshops, interviews and research to understand your business, audience and competition.",
    timeline: "1–2 weeks",
    detail: "Workshops · Research",
  },
  {
    number: "02",
    title: "Define",
    icon: "◎",
    description:
      "Strategy, positioning and site architecture — a sharp brief everyone signs off on.",
    timeline: "1–2 weeks",
    detail: "Strategy · Sitemap",
  },
  {
    number: "03",
    title: "Design",
    icon: "✳",
    description:
      "We turn the strategy into a distinct visual direction and meaningful experiences.",
    timeline: "2–3 weeks",
    detail: "Art direction · Design",
  },
  {
    number: "04",
    title: "Build",
    icon: "⌘",
    description:
      "We bring the experience to life with clean code, thoughtful details and precision.",
    timeline: "2–4 weeks",
    detail: "Development · Testing",
  },
  {
    number: "05",
    title: "Launch",
    icon: "↗",
    description:
      "We launch, measure and refine — helping your brand make its mark in the world.",
    timeline: "1 week+",
    detail: "Launch · Optimisation",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;

    if (!section || !track || !viewport) return;

    const ctx = gsap.context(() => {
      const getDistance = () => track.scrollWidth - viewport.clientWidth;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(
              steps.length,
              Math.max(1, Math.round(self.progress * (steps.length - 1)) + 1)
            );

            setCurrentStep(index);
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);


  return (
    <>
    <section
      ref={sectionRef}
      id="process"
      className="relative h-screen overflow-hidden bg-[#080808] text-[#f5f0e8]"
    >
      {/* HORIZONTAL TRACK — INTRO + CARDS + PROGRESS */}
      <div
        ref={viewportRef}
        className="absolute inset-0 overflow-hidden"
      >
        <div
          ref={trackRef}
          className="relative flex h-full w-max items-center"
        >
          {/* LEFT INTRO */}
          <div className="relative flex h-full w-[100vw] shrink-0 flex-col justify-center px-6 sm:px-10 lg:w-[38vw] lg:px-16 xl:px-20">
            <div className="mb-10 text-xs tracking-[0.2em]">
              <span className="mr-3 text-[#cc5500]">(03)</span>
              <span className="text-white/70">Process</span>
            </div>

            <h2 className="font-[var(--font-heading)] text-4xl font-medium leading-[0.9] tracking-[-0.06em] sm:text-4xl lg:text-[clamp(3rem,6vw,7rem)]">
              How we
              <br />
              <span className="font-serif font-normal italic text-[#cc5500]">
                work
              </span>
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-7 text-white/55">
              A clear, proven path from first call to launch — with weekly
              check-ins and zero surprises.
            </p>


            <div className="mt-10 flex items-center gap-4 text-[10px] tracking-[0.2em] text-white/60">
              <span className="relative h-px w-12 overflow-hidden bg-[#cc5500]/90">
                <span className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-[#fff2df]/50 to-transparent animate-[scrollGlow_3s_ease-in-out_infinite]" />
              </span>
              SCROLL TO EXPLORE
            </div>

            <style>{`
              @keyframes scrollGlow {
                0% {
                  transform: translateX(-100%);
                }
                100% {
                  transform: translateX(100%);
                }
              }
            `}</style>
          </div>

          {/* PROCESS CARDS */}
          <div className="flex h-full items-center gap-6 px-6 sm:gap-7 sm:px-10">
            {steps.map((step) => (
              <article
                key={step.number}
                className="relative flex h-[65vh] min-h-[420px] w-[75vw] max-w-[420px] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-7 transition-colors duration-500 hover:border-[#cc5500]/40 sm:p-9 lg:h-[50vh] lg:w-[380px]"
              >
                {/* CARD TOP */}
                <div className="relative flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#cc5500]/40 bg-[#cc5500]/20 text-2xl text-[#ffb477] backdrop-blur-xl">
                    {step.icon}
                  </div>

                  <span className="absolute right-0 top-0 font-[var(--font-heading)] text-6xl font-medium leading-none tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(204,85,0,0.45)] lg:text-9xl">
                    {step.number}
                  </span>
                </div>

                {/* CARD CONTENT */}
                <div className="relative z-10">
                  <h3 className="font-[var(--font-heading)] text-5xl font-medium tracking-[-0.04em] lg:text-6xl">
                    {step.title}
                  </h3>

                  <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
                    {step.description}
                  </p>
                </div>

                {/* CARD FOOTER */}
                <div className="relative z-10 border-t border-white/15 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#cc5500] px-4 py-2 text-[11px] font-medium text-black">
                      {step.timeline}
                    </span>

                    <span className="text-xs text-white/50">
                      {step.detail}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* FULL-WIDTH PROGRESS — FIXED DURING PIN */}
      <div className="absolute bottom-8 left-6 right-6 z-20 flex items-center gap-5 sm:left-10 sm:right-10 lg:left-16 lg:right-16">
        <span className="shrink-0 text-[10px] tracking-[0.2em]">
          {String(currentStep).padStart(2, "0")} / 05
        </span>

        <div className="h-px flex-1 bg-white/15">
          <div
            className="h-full bg-[#cc5500] transition-all duration-300"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
      </div>
    </section>
      <ProcessCTA />
    </>
  );
}
