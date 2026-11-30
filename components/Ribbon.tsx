"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const topItems = [
  "Brand Identity",
  "Web Design",
  "Development",
  "Motion",
  "Strategy",
];

const bottomItems = [
  "Ideas that inspire",
  "Brands that last",
  "Design that moves",
  "Stories that matter",
];

export default function Ribbon() {
  const sectionRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const topTrack = topTrackRef.current;
    const bottomTrack = bottomTrackRef.current;

    if (!section || !topTrack || !bottomTrack) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topTrack,
        { xPercent: 0 },
        {
          xPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        bottomTrack,
        { xPercent: -25 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="ribbon-section">
      {/* TOP RIBBON */}
      <div className="ribbon ribbon-top">
        <div ref={topTrackRef} className="ribbon-track">
          {[...topItems, ...topItems, ...topItems, ...topItems].map(
            (item, index) => (
              <span className="ribbon-top-item" key={index}>
                {item}
                <span className="ribbon-star">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* BOTTOM RIBBON */}
      <div className="ribbon ribbon-bottom">
        <div ref={bottomTrackRef} className="ribbon-track">
          {[...bottomItems, ...bottomItems, ...bottomItems, ...bottomItems].map(
            (item, index) => (
              <span className="ribbon-bottom-item" key={index}>
                {item}
                <span className="ribbon-star">✦</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
