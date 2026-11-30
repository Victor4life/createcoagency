
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const letters = lettersRef.current;

    const tl = gsap.timeline({
      onComplete: () => setFinished(true),
    });

    tl.fromTo(
      letters,
      {
        x: -150,
        y: 100,
        rotation: 90,
        opacity: 0,
        scale: 0.7,
      },
      {
        x: 0,
        y: 0,
        rotation: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: "back.out(1.7)",
      }
    );

    tl.to({}, { duration: 0.7 });

    tl.to(containerRef.current, {
      opacity: 0.3,
      duration: 0.9,
      ease: "power2.inOut",
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (finished) return null;

  const word = "CREATECO.";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050505]"
    >
      <div className="overflow-hidden">
        <h1 className="flex items-center justify-center whitespace-nowrap text-[12vw] font-black tracking-[0.12em]">
          {word.split("").map((letter, index) => (
            <span
              key={index}
              ref={(el) => {
                if (el) lettersRef.current[index] = el;
              }}
              className="inline-block opacity-0"
              style={{
                color: "#0b0b0b",
                WebkitTextStroke: "1px #cc5500",
              }}
            >
              {letter}
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
}
