
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const projects = [
  {
    name: "Threadline",
    category: "Fashion · Shopify",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Casa Nido",
    category: "Interiors · Website",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Nightshift",
    category: "SaaS · Product design",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Voltaic",
    category: "Energy · Brand system",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Meridian",
    category: "Architecture · Identity",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Atelier 09",
    category: "Lifestyle · Branding",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Stillform",
    category: "Furniture · Art direction",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Monogram",
    category: "Creative · Digital",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
  },
];

export default function MoreProjects() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const getHalfWidth = () => scroller.scrollWidth / 2;

    const tween = gsap.to(scroller, {
      scrollLeft: getHalfWidth,
      duration: 75,
      ease: "none",
      repeat: -1,
      onRepeat: () => {
        scroller.scrollLeft = 0;
      },
    });

    tweenRef.current = tween;

    const handleResize = () => {
      tween.invalidate();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      tween.kill();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const pauseFlow = () => {
    tweenRef.current?.pause();
  };

  const resumeFlow = () => {
    const tween = tweenRef.current;
    const scroller = scrollerRef.current;

    if (!tween || !scroller) return;

    // Continue smoothly from the current scroll position.
    tween.invalidate();
    tween.restart();
  };

  const renderCards = (copy = false) =>
    projects.map((project, index) => (
      <article
        key={`${copy ? "copy-" : ""}${project.name}`}
        className="group w-[235px] shrink-0 cursor-pointer md:w-[275px]"
      >
        {/* IMAGE */}
        <div className="relative h-[300px] overflow-hidden rounded-[18px] border border-white/10 bg-[#17110e] transition-all duration-700 ease-out group-hover:rounded-t-[50%] group-hover:rounded-b-[14px] md:h-[360px]">
          <img
            src={project.image}
            alt={`${project.name} project`}
            draggable={false}
            className="h-full w-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:saturate-100 saturate-[0.7]"
          />

          {/* ORANGE IMAGE TREATMENT */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#cc5500]/45 via-transparent to-black/45 opacity-80 transition-opacity duration-700 group-hover:opacity-30" />

          {/* HOVER LIGHT */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />

          {/* HOVER INDICATOR */}
          <div className="absolute bottom-5 right-5 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full border border-white/50 bg-[#cc5500] text-xl text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            ↗
          </div>

          {/* NUMBER */}
          <span className="absolute left-5 top-5 text-xs font-medium tracking-wider text-white">
            {String(index + 1).padStart(2, "0")} / 08
          </span>
        </div>

        {/* PROJECT DETAILS */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <h3 className="font-[var(--font-clash)] text-lg font-semibold tracking-tight text-[#f5f0df] transition-colors duration-300 group-hover:text-[#cc5500]">
            {project.name}
          </h3>

          <p className="text-right text-[10px] leading-4 text-white/45 md:text-xs">
            {project.category}
          </p>
        </div>
      </article>
    ));

  return (
    <section className="relative overflow-hidden bg-[#050505] pb-28 pt-20 text-[#f5f0df] md:pb-36 md:pt-28">

      {/* TOP BAR */}
      <div className="mx-auto mb-12 flex max-w-[1600px] items-center justify-between px-5 md:mb-16 md:px-10 lg:px-16">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tracking-wider text-[#cc5500]">
            +8
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/70 md:text-xs">
            More Projects
          </span>
        </div>

        <div className="flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-white/55 md:text-xs">
          <span className="text-[#cc5500]">←</span>
          Drag to explore
          <span className="text-[#cc5500]">→</span>
        </div>
      </div>

      {/* HORIZONTAL PROJECT FLOW */}
      <div
        ref={scrollerRef}
        onMouseEnter={pauseFlow}
        onMouseLeave={resumeFlow}
        onPointerDown={pauseFlow}
        onPointerUp={resumeFlow}
        onPointerCancel={resumeFlow}
        className="flex cursor-grab gap-5 overflow-x-auto px-5 pb-5 active:cursor-grabbing md:gap-6 md:px-10 lg:px-16"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {renderCards()}
        {renderCards(true)}
      </div>

      {/* BOTTOM CTA */}
      <div className="mt-16 flex justify-center px-5 md:mt-20">
        <a
          href="mailto:admin@createcoagency.com?subject=Show%20me%20more%20CreateCo%20projects"
          className="group inline-flex items-center gap-4 rounded-full bg-[#cc5500] py-2 pl-7 pr-2 text-sm font-semibold text-white transition-all duration-500 hover:bg-[#e36a16] hover:shadow-[0_0_40px_rgba(204,85,0,0.25)]"
        >
          View all projects

          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f5f0df] text-xl text-[#cc5500] transition-transform duration-500 group-hover:rotate-45">
            ↗
          </span>
        </a>
      </div>

    </section>
  );
}
