
"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ButtonText from "@/components/ButtonText";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Services");
  const [isVisible, setIsVisible] = useState(true);

  const lastScrollY = useRef(0);

  // Portal target: available in the browser, not during server rendering
  const portalTarget =
    typeof document !== "undefined" ? document.body : null;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const previousScrollY = lastScrollY.current;

      // Always show navbar at the top
      if (currentScrollY <= 50) {
        setIsVisible(true);
      }
      // Scrolling down: hide
      else if (currentScrollY > previousScrollY + 5) {
        setIsVisible(false);
      }
      // Scrolling up: show
      else if (currentScrollY < previousScrollY - 5) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent background scrolling while menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const menuItems = [
    "Home",
    "Work",
    "Studio",
    "Services",
    "Journal",
    "Careers",
    "Contact",
    "Pages",
  ];

  const menuDetails: Record<string, string[]> = {
    Home: [
      "Discover CreateCo",
      "Our approach",
      "Latest highlights",
    ],
    Work: [
      "Branding projects",
      "Digital experiences",
      "Campaigns",
    ],
    Studio: [
      "About our studio",
      "Our philosophy",
      "The team",
    ],
    Services: [
      "Brand Strategy",
      "Visual Identity",
      "Web Design & Development",
      "Motion & Digital",
      "Growth & Marketing",
    ],
    Journal: [
      "Insights",
      "Creative stories",
      "Industry trends",
    ],
    Careers: [
      "Open positions",
      "Life at CreateCo",
      "Join our team",
    ],
    Contact: [
      "Start a project",
      "General enquiries",
      "Partnerships",
    ],
    Pages: [
      "Coming soon",
      "Explore more",
      "Resources",
    ],
  };

  return (
    <>
      {/* FULLSCREEN MENU */}
      {menuOpen &&
        portalTarget &&
        createPortal(
          <div className="fixed inset-0 z-[2147483000] overflow-y-auto bg-[#100b0b]/95 backdrop-blur-2xl">

            {/* BACKGROUND GLOW */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(204,85,0,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(100,20,20,0.2),transparent_50%)]" />

            <div className="relative mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 gap-12 px-6 pb-16 pt-32 md:grid-cols-2 md:px-10 md:pt-36 lg:gap-20">

              {/* LEFT MENU */}
              <div className="flex flex-col justify-between">

                <div className="space-y-1 md:space-y-2">
                  {menuItems.map((item, index) => (
                    <button
                      key={item}
                      onMouseEnter={() => setActiveMenu(item)}
                      onClick={() => {
                        setActiveMenu(item);

                        if (item === "Contact") {
                          setMenuOpen(false);
                          document
                            .getElementById("contact")
                            ?.scrollIntoView({
                              behavior: "smooth",
                            });
                        }
                      }}
                      className="group flex w-full items-center gap-4 text-left"
                    >
                      <span className="w-8 text-xs font-semibold text-[#cc5500] md:w-10 md:text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`text-4xl font-medium tracking-tight transition-all duration-300 md:text-4xl lg:text-5xl ${
                          activeMenu === item
                            ? "translate-x-2 text-[#cc5500]"
                            : "text-white hover:translate-x-2 hover:text-[#cc5500]"
                        }`}
                      >
                        {item}
                      </span>

                      {(item === "Services" ||
                        item === "Journal" ||
                        item === "Pages") && (
                        <span
                          className={`text-lg transition ${
                            activeMenu === item
                              ? "text-[#cc5500]"
                              : "text-white/40"
                          }`}
                        >
                          +
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* BOTTOM LEFT */}
                <div className="mt-16">
                  <a
                    href="mailto:hello@createco.studio"
                    className="text-sm text-white/50 transition hover:text-white"
                  >
                    hello@createco.studio
                  </a>

                  <p className="mt-2 text-xs text-white/35">
                    Lagos — Worldwide
                  </p>
                </div>
              </div>

              {/* RIGHT CONTENT */}
              <div className="flex flex-col justify-start md:pt-4">

                <div className="mb-5 flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                    {activeMenu}
                  </span>

                  <span className="text-xs font-bold text-[#cc5500]">
                    {menuDetails[activeMenu]?.length}
                  </span>
                </div>

                <div className="border-l border-white/10 pl-5 md:pl-8">
                  {menuDetails[activeMenu]?.map((item) => (
                    <a
                      key={item}
                      href={
                        activeMenu === "Services"
                          ? "#services"
                          : activeMenu === "Work"
                            ? "#work"
                            : activeMenu === "Contact"
                              ? "#contact"
                              : "#"
                      }
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between border-b border-white/10 py-4 md:py-5"
                    >
                      <span className="text-base font-medium text-white/80 transition group-hover:translate-x-2 group-hover:text-white md:text-lg">
                        {item}
                      </span>

                      <span className="text-sm text-[#cc5500] opacity-0 transition group-hover:opacity-100">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          portalTarget
        )}

      {/* NAVBAR */}
      <header
        className={`fixed inset-x-0 top-0 z-[2147483001] px-5 py-3 transition-transform duration-500 ease-in-out md:px-8 md:py-5 ${
          isVisible || menuOpen
            ? "translate-y-0"
            : "-translate-y-full"
        }`}
      >
        <nav className="relative z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between">

          {/* LOGO */}
          <a href="#home" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Create<span className="text-[#cc5500]">Co</span>
            </span>
          </a>

          {/* CENTER LINKS */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full border border-white/10 bg-white/[0.08] p-1 backdrop-blur-xl md:flex">
            {[
              "Home",
              "About",
              "Services",
              "Work",
              "Journal",
              "Contact",
            ].map((link, index) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`rounded-full px-4 py-3 text-sm transition-all duration-300 ${
                  index === 0
                    ? "border border-white/10 bg-white/10 text-white"
                    : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2 md:gap-3">

            {/* SOCIAL LINKS */}
            <div className="hidden items-center gap-2 md:flex">

              {/* INSTAGRAM */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/80 backdrop-blur-xl transition hover:bg-white/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-5 w-5"
                >
                  <rect
                    x="3.5"
                    y="3.5"
                    width="17"
                    height="17"
                    rx="5"
                  />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                  />
                </svg>
              </a>

              {/* LINKEDIN */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/80 backdrop-blur-xl transition hover:bg-white/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M5.5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 9h3v11H4V9Zm5 0h3v1.5c.6-1 1.6-1.7 3.4-1.7 3 0 4.6 1.9 4.6 5.2V20h-3v-5.5c0-1.7-.6-2.7-2-2.7-1.5 0-2.4 1.1-2.4 2.9V20H9V9Z" />
                </svg>
              </a>

              {/* SECOND SOCIAL LINK */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/80 backdrop-blur-xl transition hover:bg-white/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M5.5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 9h3v11H4V9Zm5 0h3v1.5c.6-1 1.6-1.7 3.4-1.7 3 0 4.6 1.9 4.6 5.2V20h-3v-5.5c0-1.7-.6-2.7-2-2.7-1.5 0-2.4 1.1-2.4 2.9V20H9V9Z" />
                </svg>
              </a>
            </div>

            {/* MENU / CLOSE */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="group flex items-center gap-4 rounded-full bg-[#cc5500] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#e06010] md:px-6"
            >
              <ButtonText text={menuOpen ? "Close" : "Menu"} />

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10">
                {menuOpen ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                  >
                    <path d="M4 8h16M4 16h16" />
                  </svg>
                )}
              </span>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
