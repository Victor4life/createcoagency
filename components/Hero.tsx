
"use client";

import { useState } from "react";
import ButtonText from "@/components/ButtonText";
import HeroMarquee from "./HeroMarquee";

const cardContent = [
  {
    label: "OUR IMPACT",
    title: "230+",
    description:
      "Ideas transformed into brands, experiences and digital products that make a lasting impression.",
  },
  {
    label: "OUR MISSION",
    title: "GOALS",
    description:
      "To help ambitious brands find their voice, tell meaningful stories and create work that moves people.",
  },
  {
    label: "OUR VISION",
    title: "PLANS",
    description:
      "A world where creativity shapes culture, businesses thrive and bold ideas are never overlooked.",
  },
];

export default function Hero() {
  const [activeCard, setActiveCard] = useState(0);

  const brands = ["LUMEN", "HALCYON", "KOVA", "SOLACE", "MIRAGE", "IND"];

  const nextCard = () => {
    setActiveCard((current) => (current + 1) % cardContent.length);
  };

  return (
    <section className="hero">
      {/* Background video */}
      <div className="hero-video">
        <video autoPlay muted loop playsInline>
          <source src="/videos/HERO-VID.mov" type="video/quicktime" />
        </video>
      </div>

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Floating particles */}
      <div className="hero-particles">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 8) * -1.7}s`,
              animationDuration: `${12 + (i % 10) * 2}s`,
              opacity: 0.2 + (i % 5) * 0.1,
            }}
          />
        ))}
      </div>

      {/* Hero content */}
      <div className="hero-content">
        {/* Left */}
        <div className="hero-left">

          {/* EYEBROWS */}
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />

            <div className="h-[18px] overflow-hidden">
              <div className="badge-roll-track">
                <div className="badge-roll-item">Brands without borders</div>
                <div className="badge-roll-item">Ideas into impact</div>
                <div className="badge-roll-item">Creativity that moves</div>
                <div className="badge-roll-item">Digital experiences</div>
                <div className="badge-roll-item">Brands without borders</div>
              </div>
            </div>
          </div>

          {/* Heading */}
          <h1 className="mt-14 text-white/90 max-w-[1250px] text-4xl font-medium leading-[1.08] tracking-tight md:mt-20 md:text-4xl lg:text-5xl xl:text-[75px]">
            We build brands
            that
            refuse to
            be
            <span className="font-normal italic text-[#cc5500]">
ignored</span>
          </h1>

          <p className="hero-description">
            An independent design & technology studio. We shape identities, products and immersive web experiences for founders who would rather be remembered than blend in.          </p>

          <div className="hero-actions">
            <button className="group flex items-center gap-3 rounded-full bg-[#cc5500] px-6 py-4 text-white">
              <ButtonText text="Start a project" />
              <span>↗</span>
            </button>
            <a href="#work" className="hero-secondary">
              <span className="play-icon">▶</span>
              Explore our work
            </a>
          </div>
          <div className="hero-social-proof">
            <div className="social-avatars">
              <div className="social-avatar avatar-one">FR</div>
              <div className="social-avatar avatar-two">DA</div>
              <div className="social-avatar avatar-three">AM</div>
              <div className="social-avatar avatar-four">+</div>
            </div>

            <div className="social-proof-content">
              <div className="social-rating">
                <span className="rating-score">4.95</span>
                <span className="rating-stars">★★★★★</span>
              </div>

              <p>
                Trusted by 200+ founders & product teams worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* Centre stamp */}
        <div className="hero-stamp-position">
          <div className="hero-stamp rounded-full border-2 border border-white/20 bg-black/30 backdrop-blur-xl">
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] stamp-svg"
            >
              <defs>
                <path
                  id="stamp-circle"
                  d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text
                fontSize="8"
                letterSpacing="2"
                className="stamp-text"
              >
                <textPath href="#stamp-circle">
               CREATECO • CREATIVE SOLUTIONS • EST •
                </textPath>
              </text>
            </svg>

            <div className="stamp-arrow shadow-[0_0_30px_rgba(204,85,0,0.5)]">↗</div>
          </div>
        </div>

        {/* Right cards */}
        <div className="hero-cards">
          {/* Interactive impact / mission / vision card */}
          <div className="impact-card-wrapper">

            <div
              className="hero-glass stats-card interactive-card"
              role="button"
              tabIndex={0}
              aria-label={`${cardContent[activeCard].label}. Click to view the next card.`}
              onClick={nextCard}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  nextCard();
                }
              }}
            >
              <div className="card-progress">
                {cardContent.map((_, index) => (
                  <span
                    key={index}
                    className={`progress-segment ${
                      index === activeCard ? "active" : ""
                    }`}
                  />
                ))}
              </div>

              <div className="pt-4">
              <span className="card-label">
                {cardContent[activeCard].label}
              </span>

              <h2 key={cardContent[activeCard].title} className="card-title">
                {cardContent[activeCard].title}
              </h2>

              <p key={cardContent[activeCard].description} className="card-description">
                {cardContent[activeCard].description}
                </p>
              </div>
            </div>
          </div>
          {/* Brands card */}
          <div className="brands-card hero-glass">
            <div className="brands-heading">
              <span>Trusted by teams</span>
              <span className="brands-arrow">↗</span>
            </div>

            {/* First marquee */}
            <div className="brands-marquee">
              <div className="brands-track">
                <span className="brand-name">LUMEN</span>
                <span className="brand-name brand-halcyon">HALCYON</span>
                <span className="brand-name">KOVA</span>
                <span className="brand-name brand-mirage">SOLACE</span>
                <span className="brand-name">MIRAGE</span>
                <span className="brand-name">IND</span>

                {/* Duplicate for seamless loop */}
                <span className="brand-name">LUMEN</span>
                <span className="brand-name brand-halcyon">HALCYON</span>
                <span className="brand-name">KOVA</span>
                <span className="brand-name brand-mirage">SOLACE</span>
                <span className="brand-name">MIRAGE</span>
                <span className="brand-name">IND</span>
              </div>
            </div>

            {/* Second marquee - opposite direction */}
            <div className="brands-marquee brands-marquee-reverse">
              <div className="brands-track brands-track-reverse">
                <span className="brand-name brand-halcyon">STUDIO 01</span>
                <span className="brand-name">NORTHSTAR</span>
                <span className="brand-name brand-mirage">FORM & CO.</span>
                <span className="brand-name">ARCHIVE</span>
                <span className="brand-name">KINETIC</span>
                <span className="brand-name brand-halcyon">MONO</span>

                {/* Duplicate for seamless loop */}
                <span className="brand-name brand-halcyon">STUDIO 01</span>
                <span className="brand-name">NORTHSTAR</span>
                <span className="brand-name brand-mirage">FORM & CO.</span>
                <span className="brand-name">ARCHIVE</span>
                <span className="brand-name">KINETIC</span>
                <span className="brand-name brand-halcyon">MONO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HeroMarquee />
      {/* HERO BRAND MARQUEE */}
      {/* HERO BRAND MARQUEE */}
      <div className="hero-brand-marquee">
        <div className="hero-brand-track">
          {[...Array(4)].map((_, index) => (
            <div className="hero-brand-item" key={index}>
              <span>CREATECO CREATIVE AGENCY</span>
              <span className="hero-brand-star">✳</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
