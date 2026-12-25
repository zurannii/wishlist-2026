"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPrefs } from "@/components/MotionProvider";

/**
 * Revela um elemento quando ele entra na viewport (IntersectionObserver).
 * Respeita reduced-motion: se desligado, aparece imediatamente.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options?: { threshold?: number; once?: boolean; rootMargin?: string }
) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  const { animationsOff } = useMotionPrefs();

  useEffect(() => {
    if (animationsOff) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    // Fallback de segurança: nunca deixe o conteúdo preso invisível caso o
    // IntersectionObserver não dispare (JS lento, ambientes sem suporte, etc.).
    const fallback = window.setTimeout(() => setVisible(true), 1200);

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return () => window.clearTimeout(fallback);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            window.clearTimeout(fallback);
            if (options?.once !== false) obs.unobserve(entry.target);
          } else if (options?.once === false) {
            setVisible(false);
          }
        });
      },
      {
        threshold: options?.threshold ?? 0.2,
        rootMargin: options?.rootMargin ?? "0px 0px -10% 0px",
      }
    );
    obs.observe(el);
    return () => {
      window.clearTimeout(fallback);
      obs.disconnect();
    };
  }, [animationsOff, options?.threshold, options?.once, options?.rootMargin]);

  return { ref, visible };
}
