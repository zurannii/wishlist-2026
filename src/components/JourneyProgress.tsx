"use client";

import { useEffect, useState } from "react";

/** Barra fina no topo que mostra o progresso da "jornada" pelo mundo. */
export function JourneyProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
        setProgress(Math.min(1, Math.max(0, scrolled)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent">
      <div
        className="journey-progress h-full origin-left transition-transform duration-150"
        style={{ transform: `scaleX(${progress})`, width: "100%" }}
      />
    </div>
  );
}
