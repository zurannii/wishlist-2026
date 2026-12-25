"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPrefs } from "./MotionProvider";

/**
 * Camada viva do mundo: florzinhas de cerejeira sobrevoando a tela e
 * lanternas brilhando nas bordas, do começo ao fim do site.
 *
 * Tudo reage à rolagem:
 * - as flores têm "profundidade" (parallax): as mais próximas passam mais
 *   rápido, e uma rolagem forte vira uma rajada que as faz girar;
 * - as lanternas sobem e descem devagar com a página, balançam com o
 *   movimento e brilham mais enquanto a pessoa rola.
 *
 * Um único requestAnimationFrame move tudo por `transform` (GPU). Some por
 * completo com `prefers-reduced-motion`.
 */

type Flower = {
  x: number; // 0..1 da largura
  y: number; // px dentro da faixa
  depth: number; // 0.25 (longe) .. 1 (perto)
  size: number;
  fall: number; // px/s
  sway: number;
  freq: number;
  phase: number;
  rot: number;
  spin: number; // graus/s
  tone: number; // índice da cor
};

type Lantern = {
  side: -1 | 1;
  inset: number; // distância da borda, px
  baseY: number; // px dentro da faixa
  depth: number;
  size: number;
  phase: number;
};

const PETAL_TONES = ["#f3c6d5", "#f7d6e1", "#e9a9c0", "#fbe4ec"];
const MARGIN = 90; // sobra fora da tela, em cima e embaixo

const wrap = (v: number, span: number) => ((v % span) + span) % span;

export function AmbientWorld() {
  const { animationsOff } = useMotionPrefs();
  const [scene, setScene] = useState<{ flowers: Flower[]; lanterns: Lantern[] } | null>(null);
  const flowerEls = useRef<(HTMLSpanElement | null)[]>([]);
  const lanternEls = useRef<(HTMLSpanElement | null)[]>([]);
  const glowEls = useRef<(HTMLSpanElement | null)[]>([]);

  // Valores aleatórios só no navegador (evita diferença servidor × cliente).
  useEffect(() => {
    const small = window.innerWidth < 768;
    const band = window.innerHeight + MARGIN * 2;
    const flowers: Flower[] = Array.from({ length: small ? 7 : 13 }, (_, i) => {
      const depth = 0.25 + Math.random() * 0.75;
      return {
        x: Math.random(),
        y: Math.random() * band,
        depth,
        size: (small ? 9 : 11) + depth * (small ? 9 : 13),
        fall: 10 + depth * 22,
        sway: 14 + Math.random() * 26,
        freq: 0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * 360,
        spin: (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 22),
        tone: i % PETAL_TONES.length,
      };
    });
    const count = small ? 4 : 8;
    const lanterns: Lantern[] = Array.from({ length: count }, (_, i) => {
      const depth = 0.18 + Math.random() * 0.22;
      return {
        side: i % 2 === 0 ? -1 : 1,
        inset: small ? 6 + Math.random() * 6 : 18 + Math.random() * 46,
        baseY: (Math.floor(i / 2) + 0.2 + Math.random() * 0.6) * ((band * 1.5) / (count / 2)),
        depth,
        size: small ? 13 : 15 + depth * 22,
        phase: Math.random() * Math.PI * 2,
      };
    });
    setScene({ flowers, lanterns });
  }, []);

  useEffect(() => {
    if (!scene || animationsOff) return;
    let raf = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    let velocity = 0; // rolagem suavizada, px por quadro

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const w = window.innerWidth;
      const band = window.innerHeight + MARGIN * 2;
      const scroll = window.scrollY;
      const delta = scroll - lastScroll;
      lastScroll = scroll;
      velocity += (delta - velocity) * 0.12;
      const gust = Math.max(-40, Math.min(40, velocity));

      scene.flowers.forEach((f, i) => {
        const el = flowerEls.current[i];
        if (!el) return;
        // cai devagar; rolar para baixo faz a flor "ficar para trás"
        f.y += f.fall * dt - delta * f.depth * 0.55;
        if (f.y > band || f.y < 0) {
          f.y = wrap(f.y, band);
          f.x = Math.random();
        }
        f.rot += (f.spin + gust * 9 * f.depth) * dt;
        const x = f.x * w + Math.sin(t * f.freq + f.phase) * f.sway;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${(f.y - MARGIN).toFixed(1)}px, 0) rotate(${f.rot.toFixed(1)}deg)`;
      });

      const span = band * 1.5;
      const energy = Math.min(1, Math.abs(gust) / 18);
      scene.lanterns.forEach((l, i) => {
        const el = lanternEls.current[i];
        const glow = glowEls.current[i];
        if (!el) return;
        const y = wrap(l.baseY - scroll * l.depth, span) - MARGIN + Math.sin(t * 0.7 + l.phase) * 7;
        const x = l.side < 0 ? l.inset : w - l.inset - l.size;
        const swing = Math.sin(t * 0.9 + l.phase) * 3.5 + Math.max(-12, Math.min(12, gust * 0.6));
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${swing.toFixed(2)}deg)`;
        if (glow) {
          const pulse = 0.5 + Math.sin(t * 1.3 + l.phase) * 0.14 + energy * 0.36;
          glow.style.opacity = pulse.toFixed(3);
          glow.style.transform = `translate(-50%, -50%) scale(${(1 + energy * 0.45).toFixed(3)})`;
        }
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scene, animationsOff]);

  if (!scene || animationsOff) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[6] overflow-hidden">
      {scene.lanterns.map((l, i) => (
        <span
          key={`l${i}`}
          ref={(el) => {
            lanternEls.current[i] = el;
          }}
          className="absolute left-0 top-0 block origin-top will-change-transform"
          style={{ width: l.size, opacity: 0.55 + l.depth * 1.1 }}
        >
          <span
            ref={(el) => {
              glowEls.current[i] = el;
            }}
            className="absolute left-1/2 top-[62%] block rounded-full"
            style={{
              width: l.size * 5.5,
              height: l.size * 5.5,
              background:
                "radial-gradient(circle, rgba(251,200,101,0.5) 0%, rgba(251,200,101,0.16) 38%, rgba(251,200,101,0) 70%)",
            }}
          />
          <LanternSvg />
        </span>
      ))}
      {scene.flowers.map((f, i) => (
        <span
          key={`f${i}`}
          ref={(el) => {
            flowerEls.current[i] = el;
          }}
          className="absolute left-0 top-0 block will-change-transform"
          style={{
            width: f.size,
            height: f.size,
            marginLeft: -f.size / 2,
            opacity: 0.4 + f.depth * 0.5,
            filter: f.depth < 0.5 ? "blur(0.6px)" : undefined,
          }}
        >
          <FlowerSvg color={PETAL_TONES[f.tone]} />
        </span>
      ))}
    </div>
  );
}

/** Flor de cerejeira em blocos (a mesma do ícone do site). */
function FlowerSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className="block h-full w-full">
      <rect x="4" y="0" width="4" height="4" fill={color} />
      <rect x="0" y="4" width="4" height="4" fill={color} />
      <rect x="8" y="4" width="4" height="4" fill={color} />
      <rect x="4" y="8" width="4" height="4" fill={color} />
      <rect x="4" y="4" width="4" height="4" fill="#fbc865" />
    </svg>
  );
}

/** Lanterna em blocos, pendurada por uma correntinha. */
function LanternSvg() {
  return (
    <svg viewBox="0 0 10 20" shapeRendering="crispEdges" className="relative block w-full">
      <rect x="4" y="0" width="2" height="6" fill="#5b4a33" />
      <rect x="3" y="6" width="4" height="2" fill="#3a2f22" />
      <rect x="1" y="8" width="8" height="2" fill="#4a3c2a" />
      <rect x="2" y="10" width="6" height="7" fill="#fbc865" />
      <rect x="3" y="11" width="4" height="5" fill="#ffe7a8" />
      <rect x="4" y="12" width="2" height="3" fill="#fff6dc" />
      <rect x="1" y="10" width="1" height="7" fill="#4a3c2a" />
      <rect x="8" y="10" width="1" height="7" fill="#4a3c2a" />
      <rect x="1" y="17" width="8" height="2" fill="#4a3c2a" />
      <rect x="3" y="19" width="4" height="1" fill="#3a2f22" />
    </svg>
  );
}
