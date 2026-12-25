"use client";

import { useEffect, useRef } from "react";
import { useMotionPrefs } from "@/components/MotionProvider";

/**
 * Parallax leve e performático baseado em scroll (sem dependências pesadas no
 * caminho crítico). Move o elemento em Y conforme a rolagem, proporcional a
 * `speed` (negativo = sobe mais devagar, positivo = mais rápido).
 * Usa requestAnimationFrame e transform (GPU). Desliga com reduced-motion.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(speed = 0.2) {
  const ref = useRef<T | null>(null);
  const { animationsOff } = useMotionPrefs();

  useEffect(() => {
    const el = ref.current;
    if (!el || animationsOff) {
      if (el) el.style.transform = "";
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const elementCenter = rect.top + rect.height / 2;
        const delta = (elementCenter - viewportCenter) * -speed;
        el.style.transform = `translate3d(0, ${delta.toFixed(1)}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [animationsOff, speed]);

  return ref;
}
