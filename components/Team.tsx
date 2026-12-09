
"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    number: "01",
    name: "Rafi Karim",
    role: "Founder · Creative Director",
    image: "/images/team/lulu.jpeg",
    bio: "Leads the vision, brings ambitious ideas to life and makes sure every detail has a purpose.",
    fact: "Believes the best ideas come from asking better questions.",
  },
  {
    number: "02",
    name: "Nora Lindqvist",
    role: "Design Director",
    image: "/images/team/lulu2.jpeg",
    bio: "Shapes visual identities and creates thoughtful experiences that make brands impossible to ignore.",
    fact: "Collects beautiful books and unusual typography.",
  },
  {
    number: "03",
    name: "Mateo Ruiz",
    role: "Head of Motion & 3D",
    image: "/images/team/lulu.jpeg",
    bio: "Turns still ideas into moving experiences through motion, animation and dimensional design.",
    fact: "Thinks everything looks better in motion.",
  },
  {
    number: "04",
    name: "Aisha Kapoor",
    role: "Brand Strategist",
    image: "/images/team/lulu2.jpeg",
    bio: "Finds the story behind every brand and turns it into a strategy people can connect with.",
    fact: "Never starts a project without asking why.",
  },
  {
    number: "05",
    name: "Kenji Watanabe",
    role: "Lead Developer",
    image: "/images/team/lulu.jpeg",
    bio: "Makes ambitious designs work beautifully, building fast, accessible and thoughtful digital products.",
    fact: "Enjoys making complicated things feel simple.",
  },
  {
    number: "06",
    name: "Clara Moreau",
    role: "Client Partner",
    image: "/images/team/lulu2.jpeg",
    bio: "Keeps every project moving, every conversation clear and every collaboration meaningful.",
    fact: "Believes great work starts with great people.",
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const openRoleRef = useRef<HTMLDivElement>(null);
  const [showFlipCursor, setShowFlipCursor] = useState(false);
  const [flipCursorPosition, setFlipCursorPosition] = useState({
    x: 0,
    y: 0,
  });


  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);
    const openRole = openRoleRef.current;

    if (!section || !cards.length) return;

    const allCards = openRole ? [...cards, openRole] : cards;
    const total = allCards.length;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const getPositions = () => {
        const middle = (total - 1) / 2;
        const cardWidth = Math.min(170, Math.max(112, window.innerWidth * 0.13));
        const gap = 12;

        const spacing = Math.min(
          cardWidth + gap,
          (window.innerWidth - 40) / (total - 1)
        );

        const radius = Math.min(
          window.innerWidth * 0.32,
          420
        );

        return {
          stack: allCards.map((_, i) => ({
            x: (i - middle) * 5,
            y: Math.abs(i - middle) * 3,
            rotation: (i - middle) * 2,
          })),

          // Downward-opening C formation
          arc: allCards.map((_, i) => {
            const angle = (-140 + (i / (total - 1)) * 280) * (Math.PI / 180);

            return {
              x: Math.sin(angle) * radius,
              y: -Math.cos(angle) * radius * 0.55,
              rotation: angle * (180 / Math.PI) * 0.18,
            };
          }),

          row: allCards.map((_, i) => ({
            x: (i - middle) * spacing,
            y: 0,
            rotation: 0,
          })),
        };
      };

      // Different entrance paths for every card
      gsap.set(allCards, {
        left: "50%",
        top: "50%",
        xPercent: -50,
        yPercent: -50,
        x: (i) => {
          const direction = i % 2 === 0 ? -1 : 1;
          return direction * (window.innerWidth * (0.25 + (i % 3) * 0.12));
        },
        y: (i) => -window.innerHeight * (0.65 + (i % 3) * 0.15),
        rotation: (i) => (i % 2 === 0 ? -18 : 18),
        scale: 0.8,
        opacity: 0,
        transformOrigin: "50% 50%",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3200",
          scrub: 1.3,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 01 — Cards fly in from different directions
      tl.to(allCards, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 1.5,
        stagger: {
          each: 0.12,
          from: "random",
        },
        ease: "power3.out",
      });

      // 02 — Cards converge into a central stack
      tl.to(
        allCards,
        {
          x: (i) => getPositions().stack[i].x,
          y: (i) => getPositions().stack[i].y,
          rotation: (i) => getPositions().stack[i].rotation,
          duration: 1,
          stagger: 0.04,
          ease: "power3.inOut",
        },
        "+=0.2"
      );

      // 03 — Cards spread into a downward-opening C
      tl.to(
        allCards,
        {
          x: (i) => getPositions().arc[i].x,
          y: (i) => getPositions().arc[i].y,
          rotation: (i) => getPositions().arc[i].rotation,
          duration: 1.6,
          stagger: 0.06,
          ease: "power3.inOut",
        },
        "+=0.2"
      );

      // 04 — Cards settle into a perfectly straight row
      tl.to(
        allCards,
        {
          x: (i) => getPositions().row[i].x,
          y: 0,
          rotation: 0,
          duration: 1.5,
          stagger: 0.04,
          ease: "power3.inOut",
        },
        "+=0.2"
      );

      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, []);

  const handleTeamMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    setFlipCursorPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  const toggleCard = (index: number) => {
    setFlipped((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <section
      ref={sectionRef}
      id="team"
      className="relative h-screen min-h-[720px] overflow-hidden bg-[#050505] text-[#f5f0df]"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[65%] h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cc5500]/15 blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050505_80%)]" />
      </div>

      <div className="relative z-10 flex h-full flex-col px-6 py-8 md:px-12 md:py-10">
        {/* Section heading */}
        <div className="flex items-center gap-5 text-[10px] font-medium tracking-[0.25em] text-white/60 md:text-xs">
          <span className="text-[#cc5500]">(06)</span>
          <span>TEAM</span>
          <span className="h-px flex-1 bg-white/15" />
          <span className="hidden md:block">12 PEOPLE · 7 COUNTRIES</span>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-[var(--font-heading)] text-4xl font-medium leading-[0.95] tracking-[-0.055em] sm:text-5xl  md:text-5xl lg:text-6xl xl:text-[70px]">
            Meet the team <br />
            <span className="font-serif font-normal italic text-[#cc5500]">
              members
            </span>
          </h2>

          <p className="max-w-[390px] text-sm leading-7 text-white/65 md:mb-2 md:text-base">
            Small on purpose. Every person here is hands-on, curious and
            genuinely nice to work with. Tap a card to meet the people behind
            the work.
          </p>
        </div>

        {/* Animated cards */}
        <div className="relative flex-1">
          <div className="absolute inset-0">
            {team.map((person, index) => {
              const isFlipped = flipped.includes(index);

              return (
                <div
                  key={person.number}
                  ref={(el) => {
                    if (el) cardsRef.current[index] = el;
                  }}
                  className="absolute left-1/2 top-1/2 h-[270px] w-[clamp(112px,13vw,170px)] cursor-pointer [perspective:1200px] will-change-transform"
                  style={{ zIndex: isFlipped ? 20 : index + 1 }}
                  onClick={() => toggleCard(index)}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
                    style={{
                      transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                    }}
                  >
                    {/* Front */}
                    <div className="absolute inset-0 overflow-hidden rounded-[20px] border border-[#ff6a2a]/50 bg-[#cc5500] shadow-[0_15px_60px_rgba(204,85,0,0.18)] [backface-visibility:hidden]">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="absolute inset-0 h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#170703] via-[#cc5500]/10 to-[#ff5b16]/25" />

                      <span className="absolute left-4 top-4 text-xs font-semibold">
                        {person.number}
                      </span>

                      <button
                        type="button"
                        aria-label={`Meet ${person.name}`}
                        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/15 text-lg backdrop-blur-md transition-colors hover:bg-[#cc5500]"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleCard(index);
                        }}
                      >
                        +
                      </button>

                      <div className="absolute bottom-0 left-0 w-full p-4">
                        <h3 className="text-lg font-semibold leading-tight tracking-tight">
                          {person.name}
                        </h3>
                        <p className="mt-1 text-[11px] leading-4 text-white/80">
                          {person.role}
                        </p>
                      </div>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#cc5500]/70 bg-[radial-gradient(circle_at_top_right,#cc5500/35,transparent_55%),#170b07] p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#ff9a65]">
                          {person.number} / 06
                        </span>
                        <span className="text-[#cc5500]">✳</span>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold leading-tight">
                          {person.name}
                        </h3>
                        <p className="mt-1 text-[10px] uppercase tracking-wider text-[#ff9a65]">
                          {person.role}
                        </p>
                        <p className="mt-4 text-xs leading-5 text-white/75">
                          {person.bio}
                        </p>
                      </div>

                      <div>
                        <div className="mb-2 h-px bg-white/15" />
                        <p className="text-[10px] leading-4 text-white/55">
                          FUN FACT
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#f5f0df]">
                          {person.fact}
                        </p>
                        <p className="mt-3 text-[10px] tracking-widest text-[#ff9a65]">
                          CLICK TO FLIP ↗
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Open roles card */}
            <div
              ref={openRoleRef}
              className="absolute left-1/2 top-1/2 h-[270px] w-[clamp(112px,13vw,170px)] cursor-none [perspective:1200px] will-change-transform"
              onMouseEnter={() => setShowFlipCursor(true)}
              onMouseMove={handleTeamMouseMove}
              onMouseLeave={() => setShowFlipCursor(false)}            >
              <div className="flex h-full flex-col justify-between">
                <span className="text-xs text-[#ff9a65]">07</span>
                <div>
                  <h3 className="text-3xl font-semibold tracking-tight">
                    You<span className="text-[#cc5500]">.</span>
                  </h3>
                  <p className="mt-3 text-[10px] text-white/60">
                    There might be a place for you here.
                  </p>
                </div>
                <a
                  href="mailto:admin@createcoagency.com?subject=Career%20Enquiry"
                  className="text-[10px] font-medium text-[#ff9a65] transition-colors hover:text-white"
                >
                  See careers ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] tracking-[0.2em] text-white/40">
          <span>INDEPENDENT MINDS. COLLECTIVE IMPACT.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
      {/* FLIP cursor */}
      <div
        className={`pointer-events-none fixed left-0 top-0 z-[100] hidden h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#ff9a65]/60 bg-[#cc5500]/85 text-[10px] font-semibold tracking-[0.2em] text-[#f5f0df] shadow-[0_8px_35px_rgba(204,85,0,0.3)] backdrop-blur-md transition-[opacity,transform] duration-300 md:flex ${
          showFlipCursor ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
        style={{
          left: flipCursorPosition.x,
          top: flipCursorPosition.y,
        }}
      >
        <span className="flex flex-col items-center gap-1">
          <span>FLIP</span>
          <span className="text-sm text-[#ffb18a]">↗</span>
        </span>
      </div>
    </section>
  );
}
