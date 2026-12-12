
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ButtonText from "@/components/ButtonText";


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
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showCursor, setShowCursor] = useState(false);


  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    let halfWidth = 0;

    const measure = () => {
      halfWidth = scroller.scrollWidth / 2;
    };

    const updateProgress = () => {
      if (!halfWidth) return;

      // Keep the scroll position within the first project sequence.
      if (!isDesktop.matches && scroller.scrollLeft >= halfWidth) {
        scroller.scrollLeft -= halfWidth;
      }

      const current = scroller.scrollLeft % halfWidth;

      setProgress(
        Math.min(100, Math.max(0, (current / halfWidth) * 100))
      );
    };

    measure();

    // Automatic movement on desktop only.
    const startFlow = () => {
      tweenRef.current?.kill();

      if (!isDesktop.matches) return;

      tweenRef.current = gsap.to(scroller, {
        scrollLeft: () => halfWidth,
        duration: 65,
        ease: "none",
        repeat: -1,
        modifiers: {
          scrollLeft: (value) => {
            if (!halfWidth) return value;
            return String(parseFloat(value) % halfWidth);
          },
        },
        onUpdate: updateProgress,
      });
    };

    startFlow();

    scroller.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    const handleResize = () => {
      measure();
      startFlow();
      updateProgress();
    };

    window.addEventListener("resize", handleResize);
    isDesktop.addEventListener("change", handleResize);

    return () => {
      tweenRef.current?.kill();
      scroller.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", handleResize);
      isDesktop.removeEventListener("change", handleResize);
    };
  }, []);

  const pauseFlow = () => {
    tweenRef.current?.pause();
  };

  const resumeFlow = () => {
    if (!dragRef.current.active) {
      tweenRef.current?.play();
    }
  };

  const moveProjects = (direction: number) => {
    const scroller = scrollerRef.current;
    const tween = tweenRef.current;

    if (!scroller) return;

    tween?.pause();

    const card = scroller.querySelector("article");
    const gap = 24;
    const distance = card
      ? card.getBoundingClientRect().width + gap
      : 300;

    const halfWidth = scroller.scrollWidth / 2;
    const current = scroller.scrollLeft;

    let target = current + direction * distance;

    if (target < 0) {
      target = halfWidth + target;
    }

    if (target >= halfWidth) {
      target -= halfWidth;
    }

    gsap.to(scroller, {
      scrollLeft: target,
      duration: 0.7,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => {
        const position = scroller.scrollLeft % halfWidth;
        setProgress((position / halfWidth) * 100);
      },
      onComplete: () => {
        tween?.invalidate().restart();
      },
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;

    const scroller = scrollerRef.current;
    if (!scroller) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: scroller.scrollLeft,
    };

    setIsDragging(true);
    pauseFlow();
    scroller.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const rect = scroller.getBoundingClientRect();

    if (e.pointerType === "mouse") {
      setCursorPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }

    if (!dragRef.current.active) return;

    const distance = e.clientX - dragRef.current.startX;
    scroller.scrollLeft = dragRef.current.scrollLeft - distance;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
    resumeFlow();
  };

  const renderCards = (copy = false) =>
    projects.map((project, index) => (
      <article
        key={`${copy ? "copy-" : ""}${project.name}`}
        className="group w-[235px] shrink-0 cursor-pointer md:w-[275px]"
      >
        <div className="relative h-[300px] overflow-hidden rounded-[18px] border border-white/10 bg-[#17110e] transition-all duration-700 ease-out group-hover:rounded-t-[50%] group-hover:rounded-b-[14px] md:h-[360px]">
          <img
            src={project.image}
            alt={`${project.name} project`}
            draggable={false}
            className="h-full w-full object-cover saturate-[0.7] transition-all duration-1000 ease-out group-hover:scale-110 group-hover:saturate-100"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-[#cc5500]/45 via-transparent to-black/45 opacity-80 transition-opacity duration-700 group-hover:opacity-30" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />

          <div className="absolute bottom-5 right-5 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full border border-white/50 bg-[#cc5500] text-xl text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            ↗
          </div>

          <span className="absolute left-5 top-5 text-xs font-medium tracking-wider text-white">
            {String(index + 1).padStart(2, "0")} / 08
          </span>
        </div>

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
    <section className="relative overflow-hidden bg-[#050505] pb-28 pt-20 text-[#f5f0df] md:pb-40 md:pt-28">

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
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            pauseFlow();
            setShowCursor(true);
          }
        }}
        onMouseLeave={() => {
          setShowCursor(false);
          handlePointerUp();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex gap-5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-5 pb-5 md:gap-6 md:px-10 lg:px-16 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
          touchAction: "auto",
        }}
      >
        {renderCards()}
        {renderCards(true)}

        {/* CUSTOM DRAG CURSOR */}
        <div
          className={`pointer-events-none absolute z-20 hidden h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#cc5500]/70 bg-[#cc5500]/90 text-[9px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_35px_rgba(204,85,0,0.3)] backdrop-blur-md transition-opacity duration-200 md:flex ${
            showCursor ? "opacity-100" : "opacity-0"
          }`}
          style={{
            left: cursorPosition.x,
            top: cursorPosition.y,
          }}
        >
          {isDragging ? "Dragging" : "Drag"}
          <span className="ml-1 text-sm">↔</span>
        </div>
      </div>

      {/* NAVIGATION + PROGRESS */}
      <div className="mx-auto mt-8 flex max-w-[1600px] items-center gap-6 px-5 md:px-10 lg:px-16">

        {/* PREVIOUS / NEXT */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={() => moveProjects(-1)}
            aria-label="Previous projects"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-lg text-white/70 transition-all duration-300 hover:border-[#cc5500] hover:bg-[#cc5500] hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </button>

          <button
            onClick={() => moveProjects(1)}
            aria-label="Next projects"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-lg text-white/70 transition-all duration-300 hover:border-[#cc5500] hover:bg-[#cc5500] hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>

        {/* MODERN PROGRESS INDICATOR */}
        <div className="flex flex-1 items-center gap-4">
          <span className="text-[10px] font-semibold tracking-widest text-[#cc5500] tabular-nums">
            {String(
              Math.min(
                8,
                Math.max(1, Math.ceil((progress / 100) * 8))
              )
            ).padStart(2, "0")}
          </span>

          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-[#8c2e08] via-[#cc5500] to-[#f5a06a] shadow-[0_0_12px_rgba(204,85,0,0.7)]"
              style={{ width: `${Math.max(progress, 2)}%` }}
            />
          </div>

          <span className="text-[10px] font-semibold tracking-widest text-white/40 tabular-nums">
            08
          </span>
        </div>
        <span className="hidden text-[9px] uppercase tracking-[0.2em] text-white/35 sm:block">
          Explore the collection
        </span>
      </div>

      {/* BOTTOM CTA */}
      <div className="mt-16 flex justify-center px-5 md:mt-20">
        <button className="group flex items-center gap-2 rounded-full bg-[#cc5500] px-2 py-2 text-white">
          <ButtonText text="View All Projects" className="font-semibold"/>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f5f0df] text-xl text-[#cc5500] transition-transform duration-500 group-hover:rotate-45">
            ↗
          </span>
        </button>
      </div>

    </section>
  );
}
