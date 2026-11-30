
"use client";

import { useEffect, useRef } from "react";

export default function CursorWater() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSpawn = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();

      // Limit ripple frequency
      if (now - lastSpawn.current < 70) return;
      lastSpawn.current = now;

      const container = containerRef.current;
      if (!container) return;

      const ripple = document.createElement("div");

      ripple.className = "absolute";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;

      ripple.innerHTML = `
        <span class="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-white/25 animate-ping"></span>
        <span class="absolute -left-2 -top-2 h-4 w-4 rounded-full border border-[#cc5500]/40 animate-ping [animation-delay:150ms]"></span>
      `;

      container.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 900);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    />
  );
}
