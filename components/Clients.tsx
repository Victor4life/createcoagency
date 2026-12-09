
"use client";

const clients = [
  { name: "Northwind", type: "brand", mark: "◈" },
  { name: "LUMEN", type: "spaced", mark: "☼" },
  { name: "halcyon.", type: "italic", mark: "≈" },
  { name: "ORBITO", type: "bold", mark: "◎" },
  { name: "Monogram", type: "brand", mark: "◉" },
  { name: "Haven House", type: "brand", mark: "⌂" },
  { name: "KINETIQ", type: "spaced", mark: "✳" },
  { name: "Aster", type: "italic", mark: "✧" },
];

export default function Clients() {
  return (
    <section
      id="clients"
      className="relative isolate overflow-hidden bg-[#050505] px-5 text-[#f5f0df] md:px-10 lg:px-16"
    >
      {/* AMBIENT LIGHT */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#cc5500]/10 blur-[160px]" />
      <div className="pointer-events-none absolute -right-40 top-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#cc5500]/10 blur-[160px]" />

      <div className="mx-auto max-w-[1600px]">
        {/* TOP HEADER */}
        <div className="flex items-center gap-5">
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-xs font-semibold tracking-[0.15em] text-[#cc5500]">
              (05)
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/65 md:text-xs">
              Clients
            </span>
          </div>

          <div className="h-px flex-1 bg-white/15" />

          <span className="text-right text-[9px] font-medium uppercase tracking-[0.2em] text-white/60 md:text-xs">
            Startups to global brands
          </span>
        </div>

        {/* INTRO */}
        <div className="mb-16 mt-14 flex flex-col justify-between gap-10 lg:mb-20 lg:mt-20 lg:flex-row lg:items-center">
          <h2 className="font-[var(--font-heading)] text-4xl font-medium leading-[0.95] tracking-[-0.055em] sm:text-5xl  md:text-5xl lg:text-6xl xl:text-[70px]">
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

          {/* STATS */}
          <div className="flex gap-3 lg:shrink-0">
            <div className="min-w-0 flex-1 rounded-2xl border border-white/15 bg-white/[0.035] px-5 py-5 backdrop-blur-xl transition-all duration-500 hover:border-[#cc5500]/50 hover:bg-[#cc5500]/[0.06] sm:min-w-[145px]">
              <p className="font-[var(--font-clash)] text-3xl font-semibold tracking-tight md:text-4xl">
                120+
              </p>
              <p className="mt-2 text-[11px] text-white/50 md:text-xs">
                Brands shaped
              </p>
            </div>

            <div className="min-w-0 flex-1 rounded-2xl border border-white/15 bg-white/[0.035] px-5 py-5 backdrop-blur-xl transition-all duration-500 hover:border-[#cc5500]/50 hover:bg-[#cc5500]/[0.06] sm:min-w-[145px]">
              <p className="font-[var(--font-clash)] text-3xl font-semibold tracking-tight md:text-4xl">
                4.9/5
              </p>
              <p className="mt-2 text-[11px] text-white/50 md:text-xs">
                Average rating
              </p>
            </div>
          </div>
        </div>

        {/* CLIENT LOGO GRID */}
        <div className="grid grid-cols-2 overflow-hidden rounded-[24px] border border-white/15 md:grid-cols-4">
          {clients.map((client, index) => (
            <div
              key={client.name}
              className={`group relative flex min-h-[150px] items-center justify-center gap-3 overflow-hidden border-white/15 px-3 py-10 transition-all duration-500 hover:bg-[#cc5500]/[0.07] md:min-h-[190px] ${
                index % 4 !== 3 ? "md:border-r" : ""
              } ${
                index % 2 === 0 ? "border-r md:border-r" : ""
              } ${
                index < 4 ? "border-b" : ""
              }`}
            >
              {/* HOVER GLOW */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#cc5500]/0 via-[#cc5500]/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="relative text-3xl text-[#cc5500]/80 transition-all duration-500 group-hover:scale-110 group-hover:text-[#cc5500]">
                {client.mark}
              </span>

              <span
                className={`relative text-lg text-[#f5f0df]/65 transition-all duration-500 group-hover:text-[#f5f0df] md:text-xl ${
                  client.type === "italic"
                    ? "font-serif italic"
                    : client.type === "spaced"
                    ? "font-medium tracking-[0.22em]"
                    : client.type === "bold"
                    ? "font-black tracking-tight"
                    : "font-semibold tracking-tight"
                }`}
              >
                {client.name}
              </span>

              {/* HOVER CORNER */}
              <span className="absolute bottom-4 right-5 text-[13px] text-[#cc5500] opacity-0 transition-all duration-500 group-hover:opacity-100">
               CHECK PROFILE ↗
              </span>
            </div>
          ))}
        </div>

        {/* FOOTER LINE */}
        <div className="mt-8 flex items-center justify-between gap-5">
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/35 md:text-[10px]">
            Good company. Greater ambitions.
          </p>

          <span className="h-px flex-1 bg-white/10" />

          <p className="text-[9px] uppercase tracking-[0.2em] text-[#cc5500] md:text-[10px]">
            05 / 05
          </p>
        </div>
      </div>
    </section>
  );
}
