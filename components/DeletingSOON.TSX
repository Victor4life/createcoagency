
"use client";
import ButtonText from "./ButtonText";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080808] px-5 py-24 text-white md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* SECTION HEADER */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] font-medium uppercase tracking-[0.2em] md:text-xs">
          <span className="text-[#cc5500]">(01)</span>
          <span className="text-white/70">About the studio</span>

          <div className="hidden h-px flex-1 bg-white/15 md:block" />

          <span className="text-white/45">
            Creative studio — Lagos / Worldwide
          </span>
        </div>

        {/* STATEMENT */}
        <h2 className="mt-14 text-white/90 max-w-[1250px] text-4xl font-medium leading-[1.08] tracking-tight md:mt-20 md:text-4xl lg:text-4xl xl:text-[70px]">
          We are a{" "}
          <span className="font-normal italic text-[#cc5500]">
            small, ambitious
          </span>{" "}
          team of creatives — bringing to live{" "}
          <span className="font-normal italic text-[#cc5500]">
            ideas
          </span>{" "}
          <span className="relative inline-flex h-[0.75em] w-[0.75em] items-center justify-center rounded-full bg-[#cc5500] align-middle">
            <span className="text-[0.55em] text-white">✦</span>
          </span>{" "}
          that makes brands visible.
        </h2>

        {/* LOWER CONTENT */}
        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

          <div className="relative">
            <div className="relative h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#100b0b] md:h-[540px]">

              {/* BACKGROUND GLOW */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_50%,rgba(204,85,0,0.25),transparent_55%)]" />

              {/* GRID */}
              <div className="absolute inset-0 opacity-20">
                <div className="h-full w-full bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:45px_45px]" />
              </div>

              {/* EARTH */}
              <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 md:h-[390px] md:w-[390px]">

                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,#ff9b4a_0%,#e34b0b_18%,#8e1c08_45%,#290906_75%,#050505_100%)] shadow-[0_0_80px_rgba(204,85,0,0.25)]" />

                {/* LANDMASSES */}
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 h-full w-full"
                >
                  <defs>
                    <clipPath id="earthClip">
                      <circle cx="200" cy="200" r="200" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#earthClip)" fill="#ff6a1a" opacity="0.75">
                    {/* North America */}
                    <path d="M65 95 L110 60 L155 72 L165 100 L145 118 L155 145 L125 165 L110 200 L82 175 L65 145 L45 120 Z" />

                    {/* South America */}
                    <path d="M145 190 L175 210 L180 250 L165 280 L155 320 L135 300 L130 260 L120 230 Z" />

                    {/* Europe */}
                    <path d="M205 105 L235 90 L260 105 L250 130 L230 145 L210 130 Z" />

                    {/* Africa */}
                    <path d="M220 150 L265 155 L285 190 L270 230 L250 270 L230 250 L210 210 L205 175 Z" />

                    {/* Asia */}
                    <path d="M255 95 L300 75 L350 100 L365 130 L340 150 L315 145 L290 165 L265 145 L250 125 Z" />

                    {/* Australia */}
                    <path d="M315 250 L350 260 L360 285 L340 300 L315 290 Z" />
                  </g>

                  {/* Globe meridians */}
                  <g
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1"
                  >
                    <ellipse cx="200" cy="200" rx="100" ry="200" />
                    <ellipse cx="200" cy="200" rx="45" ry="200" />
                    <ellipse cx="200" cy="200" rx="200" ry="70" />
                    <ellipse cx="200" cy="200" rx="200" ry="140" />
                  </g>
                </svg>

                {/* PLANET HIGHLIGHT */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22),transparent_40%)]" />
              </div>

              {/* ORBIT PATH */}
              <svg
                viewBox="0 0 600 540"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <defs>
                  <path
                    id="about-orbit-path"
                    d="M 70 270 A 250 170 -28 1 1 530 270 A 250 170 -28 1 1 70 270"
                  />
                </defs>

                <ellipse
                  cx="300"
                  cy="270"
                  rx="250"
                  ry="170"
                  transform="rotate(-28 300 270)"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1"
                />

                <ellipse
                  cx="300"
                  cy="270"
                  rx="250"
                  ry="170"
                  transform="rotate(-28 300 270)"
                  stroke="rgba(204,85,0,0.5)"
                  strokeWidth="1"
                />

                {/* ORBITING DOT */}
                <circle r="5" fill="#ffb347">
                  <animateMotion dur="8s" repeatCount="indefinite">
                    <mpath href="#about-orbit-path" />
                  </animateMotion>
                </circle>

                {/* ORBITING GLOW */}
                <circle r="10" fill="rgba(204,85,0,0.25)">
                  <animateMotion dur="8s" repeatCount="indefinite">
                    <mpath href="#about-orbit-path" />
                  </animateMotion>
                </circle>
              </svg>

              {/* ESTABLISHED */}
              <div className="absolute left-6 bottom-6 md:left-10 md: bottom-10">
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Est.
                </p>
                <p className="text-5xl font-semibold tracking-tight text-[#cc5500] md:text-7xl">
                  2025
                </p>
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute bottom-6 right-2 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/40 px-5 py-4 backdrop-blur-xl md:bottom-10 md:right-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                    Currently crafting
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    Brands without borders
                  </p>
                </div>
              </div>

              {/* ORBIT BADGE */}
                            <div className="absolute right-6 top-2 flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-xl md:right-10 md:top-2 md:h-36 md:w-36">
                              <svg
                                viewBox="0 0 100 100"
                                className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]"
                              >
                                <defs>
                                  <path
                                    id="about-badge-circle"
                                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                                  />
                                </defs>
                                <text
                                  fill="white"
                                  fontSize="8"
                                  letterSpacing="2"
                                >
                                  <textPath href="#about-badge-circle">
                                    CREATECO • BUILT ON CREATIVITY • CC •
                                  </textPath>
                                </text>
                              </svg>

                              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#cc5500] text-xl text-white shadow-[0_0_30px_rgba(204,85,0,0.5)] md:h-16 md:w-16 md:text-2xl">
                                ✦
                              </div>
                            </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col justify-between">

            {/* DESCRIPTION */}
            <p className="max-w-xl text-base leading-8 text-white/65 md:text-lg md:leading-9">
              We bring strategy, design and technology together to build
              meaningful brands and digital experiences. No unnecessary layers.
              No borrowed ideas. Just thoughtful work built to make brands
              impossible to overlook.
            </p>

            {/* FEATURE LIST */}
            <div className="mt-5">

              {/* FEATURE 1 */}
              <div className="border-t border-white/15 py-7">
                <div className="flex items-start gap-5">
                  <span className="mt-1 text-xs text-[#cc5500]">
                    01
                  </span>

                  <div className="flex-1">
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl text-white/90">
                      Strategy before pixels
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/50 md:text-base">
                      Every project starts with the story — who you are, who
                      you serve and why your brand deserves to be remembered.
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition duration-300 hover:border-[#cc5500] hover:bg-[#cc5500]">
                    ↗
                  </div>
                </div>
              </div>

              {/* FEATURE 2 */}
              <div className="border-t border-white/15 py-7">
                <div className="flex items-start gap-5">
                  <span className="mt-1 text-xs text-[#cc5500]">
                    02
                  </span>

                  <div className="flex-1">
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl text-white/90">
                      Small team. Big thinking.
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/50 md:text-base">
                      A focused team of creative minds working closely with you
                      to transform ambitious ideas into things people
                      love.
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition duration-300 hover:border-[#cc5500] hover:bg-[#cc5500]">
                    ↗
                  </div>
                </div>
              </div>

              {/* FEATURE 3 */}
              <div className="border-t border-b border-white/15 py-7">
                <div className="flex items-start gap-5">
                  <span className="mt-1 text-xs text-[#cc5500]">
                    03
                  </span>

                  <div className="flex-1">
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl text-white/90">
                      Built to move people
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/50 md:text-base">
                      We create beyond aesthetics. Our work is designed to
                      connect with people and move businesses
                      forward.
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition duration-300 hover:border-[#cc5500] hover:bg-[#cc5500]">
                    ↗
                  </div>
                </div>
              </div>

            </div>
            {/* BOTTOM ROW */}
            <div className="flex flex-wrap items-center justify-between gap-6">

              {/* METRICS */}
              <div className="grid grid-cols-3 gap-5 mt-5 sm:gap-8 lg:mt-5 lg:w-full">
                <div>
                  <p className="text-3xl font-semibold tracking-tight md:text-4xl text-white/80">
                    12<span className="text-[#cc5500]">+</span>
                  </p>
                  <p className="mt-2 text-xs text-white/45">
                    Years crafting brands
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold tracking-tight md:text-4xl text-white/80">
                    230<span className="text-[#cc5500]">+</span>
                  </p>
                  <p className="mt-2 text-xs text-white/45">
                    Projects launched
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold tracking-tight md:text-4xl text-white/80">
                    24<span className="text-[#cc5500]">+</span>
                  </p>
                  <p className="mt-2 text-xs text-white/45">
                    Countries served
                  </p>
                </div>
              </div>


              {/* CTA */}
              <div className="flex flex-wrap items-center gap-6">
                <button className="group flex items-center gap-3 rounded-full bg-[#cc5500] px-6 py-4 text-white">
                  <ButtonText text="Meet The Team" />
                  <span>↗</span>
                </button>

                <a
                  href="#process"
                  className="group flex items-center gap-3 text-sm text-white/70 transition hover:text-white"
                >
                  Our process
                  <span className="transition group-hover:translate-x-2">
                    →
                  </span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}











        <div className="hero-stamp-position">
          <div className="hero-stamp">
            <svg viewBox="0 0 200 200" className="stamp-svg">
              <defs>
                <path
                  id="stamp-circle"
                  d="M 100,100 m -76,0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
                />
              </defs>

              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />

              <text fill="white" fontSize="8" className="stamp-text">
                <textPath href="#stamp-circle">
                  EST. 2020 • CREATIVE AGENCY • EST. 2020 • CREATIVE AGENCY •
                </textPath>
              </text>
            </svg>

            <div className="stamp-arrow">↗</div>
          </div>
        </div>
