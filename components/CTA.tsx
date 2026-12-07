
export default function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050505] px-5 pb-20 pt-16 text-[#f5f0df] md:px-10 lg:px-16"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute left-[-15%] top-[20%] h-[500px] w-[500px] rounded-full bg-[#cc5500]/10 blur-[160px]" />

      <div className="relative mx-auto max-w-[1600px]">

        {/* Newsletter */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#cc5500]/30 bg-gradient-to-br from-white/[0.09] via-[#171311] to-[#cc5500]/[0.12] px-7 py-10 shadow-[0_20px_80px_rgba(204,85,0,0.08)] md:px-12 md:py-14">
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#cc5500]/20 blur-[100px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">

            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f5f0df]/70">
                <span className="h-1 w-1 rotate-45 bg-[#cc5500]" />
                Newsletter
              </p>

              <h2 className="max-w-xl text-4xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-5xl lg:text-[58px]">
                One email a month.
                <span className="font-serif font-normal italic text-[#cc5500]">
                  {" "}Zero fluff.
                </span>
              </h2>
            </div>

            <form className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <input
                type="email"
                required
                placeholder="admin@createcoagency.com"
                aria-label="Your email address"
                className="min-w-0 flex-1 border-b border-[#f5f0df]/30 bg-transparent px-1 py-4 text-base text-[#f5f0df] outline-none placeholder:text-[#f5f0df]/60 focus:border-[#cc5500]"
              />

              <button
                type="button"
                className="group flex shrink-0 items-center justify-between gap-5 rounded-full bg-[#cc5500] py-2 pl-6 pr-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#e76519] hover:shadow-[0_0_35px_rgba(204,85,0,0.35)]"
              >
                Subscribe
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f0df] text-lg text-[#cc5500] transition-transform duration-300 group-hover:rotate-45">
                  ↗
                </span>
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}
