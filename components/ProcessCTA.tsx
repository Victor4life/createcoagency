
export default function ProcessCTA() {
  const email = "admin@createcoagency.com";

  return (
    <section className="relative overflow-hidden bg-[#050505] px-6 py-20 text-[#f5f0df] md:px-12 md:py-28 lg:px-16 lg:py-32">
      <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-16 lg:flex-row lg:items-center">

        {/* LEFT CONTENT */}
        <div className="max-w-5xl">

          {/* Eyebrow */}
          <p className="mb-9 text-[10px] font-medium uppercase tracking-[0.25em] text-[#f5f0df]/65 md:mb-10 md:text-xs">
            Have a project in mind?
          </p>

          {/* Main heading */}
          <h2 className="font-[var(--font-clash)] text-5xl font-bold leading-[0.95] tracking-[-0.065em] md:text-7xl lg:text-[clamp(4rem,9vw,9rem)]">
            Lets make it

            <span className="mt-2 block font-serif font-normal italic tracking-[-0.045em] text-[#cc5500]">
              unforgettable.
            </span>
          </h2>

          {/* Email link */}
          <a
            href={`mailto:${email}`}
            className="group mt-12 inline-flex items-center gap-4 border-b border-white/20 pb-2 text-sm font-semibold transition-colors duration-300 hover:border-[#cc5500] hover:text-[#cc5500] md:text-base"
          >
            {email}

            <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>

        {/* RIGHT CIRCULAR CTA */}
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-xl md:right-10 md:top-2 md:h-36 md:w-36">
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
                          ↗
                        </div>
                      </div>
      </div>
    </section>
  );
}
