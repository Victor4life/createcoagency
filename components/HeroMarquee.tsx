
export default function HeroMarquee() {
  const text = "CREATECO CREATIVE AGENCY";
  const items = Array.from({ length: 4 });

  return (
    <div className="absolute -bottom-5 lg:-bottom-8 left-0 z-0 w-full overflow-hidden py-2">
      <style>{`
        @keyframes createco-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .createco-marquee-motion {
          animation: createco-marquee 80s linear infinite;
        }
      `}</style>

      <div className="createco-marquee-motion flex w-max">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden="true"
            className="flex shrink-0 items-center"
          >
            {items.map((_, index) => (
              <div
                key={index}
                className="flex shrink-0 items-center gap-8 px-5 md:gap-12 md:px-8"
              >
                <span
                  className="whitespace-nowrap font-[var(--font-clash)] text-8xl font-extrabold uppercase tracking-[0.12em] text-transparent md:text-8xl lg:text-9xl"
                  style={{
                    WebkitTextStroke: "1px #ffffff",
                  }}
                >
                  {text}
                </span>

                <span className="text-[#ffffff]/70 lg:text-6xl md:4xl text-4xl">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
