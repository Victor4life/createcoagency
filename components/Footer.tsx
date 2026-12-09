
"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const sitemap = [
    { label: "Home", href: "#home" },
    { label: "Studio", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Journal", href: "#journal" },
  ];

  const socials = [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "Behance", href: "https://behance.net/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#050505] px-5 pb-7 pt-10 text-[#f5f0df] md:px-10 lg:px-16">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute bottom-[-250px] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#cc5500]/20 blur-[180px]" />

      <div className="relative mx-auto max-w-[1600px]">

        {/* Footer information */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-t border-white/15 py-12 md:grid-cols-4 md:gap-10 md:py-16">

          {/* Sitemap */}
          <div>
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f5f0df]/45">
              Sitemap
            </p>

            <ul className="space-y-3">
              {sitemap.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center text-base text-[#f5f0df]/80 transition-colors duration-300 hover:text-[#cc5500]"
                  >
                    {item.label}
                    <span className="ml-2 translate-y-1 text-xs opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f5f0df]/45">
              Socials
            </p>

            <ul className="space-y-3">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center text-base text-[#f5f0df]/80 transition-colors duration-300 hover:text-[#cc5500]"
                  >
                    {item.label}
                    <span className="ml-2 text-xs text-[#cc5500] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio */}
          <div>
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f5f0df]/45">
              Studio
            </p>

            <div className="space-y-3 text-base leading-relaxed text-[#f5f0df]/80">
              <p>Independent creative agency</p>
              <p>Ideas, design & digital experiences.</p>
              <p>Working worldwide.</p>
            </div>

            <a
              href="mailto:admin@createcoagency.com"
              className="mt-7 inline-flex items-center gap-3 border-b border-[#cc5500]/50 pb-1 text-sm font-medium transition-colors hover:text-[#cc5500]"
            >
              Get in touch <span>→</span>
            </a>
          </div>

          {/* Local time */}
          <div>
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f5f0df]/45">
              Local time
            </p>

            <p className="whitespace-nowrap text-4xl font-semibold tracking-[-0.06em] md:text-5xl">
              {time || "--:--:--"}
            </p>

            <p className="mt-4 flex items-center gap-2 text-xs text-[#f5f0df]/55">
              <span className="h-2 w-2 rounded-full bg-[#cc5500] shadow-[0_0_10px_#cc5500]" />
              Visitors local time
            </p>
          </div>

        </div>

        {/* Large brand wordmark */}
        <div className="relative flex min-h-[150px] items-center justify-center overflow-hidden border-b border-white/20 py-3 md:min-h-[200px]">

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(204,85,0,0.19),transparent_65%)]" />

          <h2 className="relative z-10 whitespace-nowrap select-none bg-gradient-to-b from-[#f5f0df] via-[#cc5500] to-[#8c2e08] bg-clip-text text-center text-[9vw] font-extrabold leading-none tracking-[-0.09em] text-transparent drop-shadow-[0_0_12px_rgba(204,85,0,0.22)] md:text-[10vw]">
            CREATECO
            <span className="ml-1 align-top text-[2vw] tracking-normal text-[#cc5500] drop-shadow-[0_0_8px_rgba(204,85,0,0.4)]">
              ®
            </span>
          </h2>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-7 pt-7 text-xs text-[#f5f0df]/55 md:flex-row md:items-center">

          <p>
            © 2026 CreateCo Agency. Crafted with intention.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="/privacy" className="transition-colors hover:text-[#cc5500]">
              Privacy
            </a>
            <a href="/terms" className="transition-colors hover:text-[#cc5500]">
              Terms
            </a>
            <a href="/cookies" className="transition-colors hover:text-[#cc5500]">
              Cookies
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#cc5500] text-lg text-[#f5f0df] transition-all duration-300 hover:bg-[#cc5500] hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </button>

        </div>

      </div>
    </footer>
  );
}
