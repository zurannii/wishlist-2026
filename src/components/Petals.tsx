"use client";

import { useEffect, useState } from "react";
import { useMotionPrefs } from "./MotionProvider";

/**
 * Camada ambiente de pétalas de cerejeira caindo + pontos de luz.
 * 100% CSS (keyframes `fall`), leve e desligável por reduced-motion/pausa.
 */
export function Petals({ count = 22 }: { count?: number }) {
  const { animationsOff } = useMotionPrefs();

  // As pétalas usam valores aleatórios, então só são geradas no navegador
  // (depois de montar) para o HTML do servidor e o do cliente baterem.
  const [petals, setPetals] = useState<
    { i: number; left: number; delay: number; duration: number; size: number; sway: number; opacity: number }[]
  >([]);

  useEffect(() => {
    setPetals(
      Array.from({ length: count }).map((_, i) => ({
        i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 9 + Math.random() * 10,
        size: 6 + Math.random() * 8,
        sway: Math.random() > 0.5 ? 1 : -1,
        opacity: 0.35 + Math.random() * 0.5,
      }))
    );
  }, [count]);

  if (animationsOff) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.i}
          className="absolute block"
          style={{
            left: `${p.left}%`,
            top: "-5vh",
            width: p.size,
            height: p.size * 0.78,
            opacity: p.opacity,
            background:
              "radial-gradient(120% 120% at 30% 20%, #ffe3ee 0%, #f3c6d5 55%, #e39ab6 100%)",
            borderRadius: "80% 10% 80% 10%",
            transform: `scaleX(${p.sway})`,
            animation: `fall ${p.duration}s linear ${p.delay}s infinite`,
            filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.25))",
          }}
        />
      ))}
    </div>
  );
}
