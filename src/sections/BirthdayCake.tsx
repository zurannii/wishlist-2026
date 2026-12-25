"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAKE } from "@/config/content";
import { useMotionPrefs } from "@/components/MotionProvider";

/**
 * O bolo de aniversário (antes de "Momentos da Rob").
 *
 * A seção é alta e o palco fica preso na tela (position: sticky). Conforme a
 * pessoa rola, o bolo é montado: prato → 1º, 2º e 3º andares → florzinhas →
 * velinhas subindo → o "22" → as chamas acendem → a mensagem aparece.
 *
 * Com `prefers-reduced-motion` o bolo aparece pronto, sem a seção alta.
 */

const CREAM = "#f6e9d6";
const CREAM_SHADE = "#e4d2b8";
const PINK = "#f3c6d5";
const PINK_DEEP = "#e39ab6";
const GOLD = "#fbc865";

/** Andares: x, y, largura, altura (viewBox 360 × 430). */
const TIERS = [
  { x: 60, y: 300, w: 240, h: 84 },
  { x: 96, y: 226, w: 168, h: 74 },
  { x: 130, y: 162, w: 100, h: 64 },
];

/** Dígito "2" em blocos (5 × 7). */
const TWO = ["####.", "....#", "....#", ".###.", "#....", "#....", "#####"];
const CELL = 7;

/** Velinhas finas nos degraus do 1º e do 2º andar. */
const CANDLES = [
  { x: 72, base: 300, h: 34, color: PINK },
  { x: 86, base: 300, h: 26, color: "#bfe3c0" },
  { x: 270, base: 300, h: 26, color: "#bfe3c0" },
  { x: 284, base: 300, h: 34, color: PINK },
  { x: 106, base: 226, h: 30, color: GOLD },
  { x: 250, base: 226, h: 30, color: GOLD },
];

/** Onde ficam as chamas: em cima de cada velinha e de cada "2". */
const DIGIT_X = [139, 186];
const DIGIT_TOP = 162 - TWO.length * CELL; // 113
const FLAMES = [
  ...CANDLES.map((c) => ({ x: c.x + 2, y: c.base - c.h - 4, s: 0.8 })),
  ...DIGIT_X.map((x) => ({ x: x + (TWO[0].length * CELL) / 2 - 3.5, y: DIGIT_TOP - 9, s: 1.15 })),
];

export function BirthdayCake() {
  const { animationsOff } = useMotionPrefs();
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || animationsOff) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(wrap);
      const grow = { scaleY: 0, transformOrigin: "50% 100%" };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: wrap,
          start: "top 55%",
          end: "bottom bottom",
          scrub: 0.9,
        },
      });

      tl.fromTo(q("[data-cake]"), { scale: 0.82, transformOrigin: "50% 100%" }, { scale: 1, duration: 1 }, 0)
        .fromTo(q("[data-plate]"), { scaleX: 0, opacity: 0, transformOrigin: "50% 50%" }, { scaleX: 1, opacity: 1, duration: 0.08, ease: "power2.out" }, 0)
        .fromTo(q('[data-tier="0"]'), grow, { scaleY: 1, duration: 0.16, ease: "back.out(1.4)" }, 0.06)
        .fromTo(q('[data-tier="1"]'), grow, { scaleY: 1, duration: 0.16, ease: "back.out(1.4)" }, 0.22)
        .fromTo(q('[data-tier="2"]'), grow, { scaleY: 1, duration: 0.16, ease: "back.out(1.4)" }, 0.38)
        .fromTo(q("[data-deco]"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.05, stagger: 0.008, ease: "back.out(2)" }, 0.5)
        .fromTo(q("[data-candle]"), grow, { scaleY: 1, duration: 0.07, stagger: 0.02, ease: "power2.out" }, 0.56)
        .fromTo(q("[data-digit]"), { ...grow, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.08, stagger: 0.03, ease: "back.out(1.6)" }, 0.66)
        .fromTo(q("[data-flame]"), { scale: 0, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.04, stagger: 0.012, ease: "back.out(3)" }, 0.76)
        .fromTo(q("[data-halo]"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.76)
        .fromTo(q("[data-msg]"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.07, stagger: 0.03, ease: "power2.out" }, 0.84);
    }, wrap);

    return () => ctx.revert();
  }, [animationsOff]);

  return (
    <div
      ref={wrapRef}
      id="bolo"
      className={animationsOff ? "relative py-20" : "relative h-[250vh]"}
      aria-label={CAKE.aria}
    >
      <div
        className={
          animationsOff
            ? "relative flex flex-col items-center px-6"
            : "sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16"
        }
      >
        {/* luz das velas */}
        <span data-halo aria-hidden className="pointer-events-none absolute inset-0 block">
          <span
            className="absolute left-1/2 top-[38%] block h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(251,200,101,0.2) 0%, rgba(243,198,213,0.09) 38%, rgba(7,21,14,0) 68%)",
            }}
          />
        </span>

        <div className="relative w-full max-w-[min(440px,50vh)]">
          <svg viewBox="0 0 360 430" className="block w-full overflow-visible" role="img" aria-label={CAKE.aria}>
            <defs>
              <linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#ff9d4d" />
                <stop offset="0.55" stopColor={GOLD} />
                <stop offset="1" stopColor="#fff6dc" />
              </linearGradient>
            </defs>

            <g data-cake>
              {/* prato */}
              <g data-plate shapeRendering="crispEdges">
                <rect x="34" y="384" width="292" height="10" fill="#d9c7a6" />
                <rect x="46" y="394" width="268" height="6" fill="#b99f78" />
                <rect x="150" y="400" width="60" height="14" fill="#b99f78" />
                <rect x="120" y="414" width="120" height="8" fill="#d9c7a6" />
              </g>

              {/* andares */}
              {TIERS.map((t, i) => (
                <g key={i} data-tier={i} shapeRendering="crispEdges">
                  <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={CREAM} />
                  <rect x={t.x} y={t.y + t.h - 12} width={t.w} height={12} fill={CREAM_SHADE} />
                  <rect x={t.x + t.w - 10} y={t.y} width={10} height={t.h} fill={CREAM_SHADE} opacity="0.55" />
                  {/* cobertura rosa escorrendo */}
                  <rect x={t.x - 4} y={t.y} width={t.w + 8} height={14} fill={PINK} />
                  {Array.from({ length: Math.floor(t.w / 24) }).map((_, d) => (
                    <rect
                      key={d}
                      x={t.x + 6 + d * 24}
                      y={t.y + 14}
                      width={12}
                      height={[10, 20, 8, 16, 12][(d + i) % 5]}
                      fill={PINK}
                    />
                  ))}
                  <rect x={t.x - 4} y={t.y} width={t.w + 8} height={4} fill="#fbe4ec" />
                  {/* fita de bolinhas */}
                  {Array.from({ length: Math.floor((t.w - 20) / 20) }).map((_, d) => (
                    <rect key={`p${d}`} x={t.x + 16 + d * 20} y={t.y + t.h - 26} width={6} height={6} fill={d % 2 ? GOLD : PINK_DEEP} />
                  ))}
                </g>
              ))}

              {/* florzinhas de cerejeira */}
              {[
                { x: 78, y: 340 }, { x: 180, y: 346 }, { x: 282, y: 340 },
                { x: 124, y: 262 }, { x: 236, y: 262 }, { x: 180, y: 196 },
              ].map((f, i) => (
                <g key={i} shapeRendering="crispEdges" transform={`translate(${f.x - 9} ${f.y - 9})`}>
                  <g data-deco>
                    <rect x="6" y="0" width="6" height="6" fill={PINK_DEEP} />
                    <rect x="0" y="6" width="6" height="6" fill={PINK_DEEP} />
                    <rect x="12" y="6" width="6" height="6" fill={PINK_DEEP} />
                    <rect x="6" y="12" width="6" height="6" fill={PINK_DEEP} />
                    <rect x="6" y="6" width="6" height="6" fill={GOLD} />
                  </g>
                </g>
              ))}

              {/* velinhas finas */}
              {CANDLES.map((c, i) => (
                <g key={i} data-candle shapeRendering="crispEdges">
                  <rect x={c.x} y={c.base - c.h} width={7} height={c.h} fill={c.color} />
                  {Array.from({ length: Math.floor(c.h / 10) }).map((_, s) => (
                    <rect key={s} x={c.x} y={c.base - c.h + 4 + s * 10} width={7} height={3} fill="#ffffff" opacity="0.65" />
                  ))}
                  <rect x={c.x + 3} y={c.base - c.h - 4} width={1.5} height={4} fill="#3a2f22" />
                </g>
              ))}

              {/* velas "22" */}
              {DIGIT_X.map((dx, i) => (
                <g key={i} data-digit shapeRendering="crispEdges">
                  {TWO.flatMap((row, r) =>
                    row.split("").map((ch, c) =>
                      ch === "#" ? (
                        <rect
                          key={`${r}-${c}`}
                          x={dx + c * CELL}
                          y={DIGIT_TOP + r * CELL}
                          width={CELL}
                          height={CELL}
                          fill={(r + c) % 2 ? PINK : "#fbe4ec"}
                          stroke={PINK_DEEP}
                          strokeWidth="0.6"
                        />
                      ) : null
                    )
                  )}
                  <rect x={dx + (TWO[0].length * CELL) / 2 - 4.25} y={DIGIT_TOP - 5} width={1.5} height={5} fill="#3a2f22" />
                </g>
              ))}

              {/* chamas */}
              {FLAMES.map((f, i) => (
                <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
                  <g data-flame>
                    <g className="cake-flame" style={{ animationDelay: `${(i % 4) * -0.23}s` }}>
                      <circle cx="3.5" cy="-6" r="13" fill={GOLD} opacity="0.2" />
                      <path d="M3.5 -17 C8 -11 9 -6 7.5 -2.5 C6.5 0 0.5 0 -0.5 -2.5 C-2 -6 -1 -11 3.5 -17 Z" fill="url(#flameGrad)" />
                      <path d="M3.5 -9 C5.5 -6.5 5.6 -4 4.8 -2.4 C4.2 -1.2 2.8 -1.2 2.2 -2.4 C1.4 -4 1.5 -6.5 3.5 -9 Z" fill="#fffbe8" />
                    </g>
                  </g>
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* mensagem vintage */}
        <div className="relative mt-5 flex flex-col items-center text-center">
          <p data-msg className="eyebrow flex items-center gap-3 text-[10px] text-gold/90">
            <Ornament />
            {CAKE.eyebrow}
            <Ornament flip />
          </p>
          <h3
            data-msg
            className="mt-3 font-serif text-[clamp(28px,5.2vw,46px)] italic leading-[1.15] tracking-[-0.02em] text-[#f4e8d2]"
          >
            {CAKE.title}
          </h3>
          <p data-msg className="eyebrow mt-3 text-[9px] text-muted-foreground">
            {CAKE.line}
          </p>
          <div data-msg className="mt-4">
            <MoonPhases />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Florão de cartão antigo: traço — losango — traço. */
function Ornament({ flip }: { flip?: boolean }) {
  return (
    <svg
      width="46"
      height="8"
      viewBox="0 0 46 8"
      aria-hidden
      className="text-gold/70"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M0 4 H30" stroke="currentColor" strokeWidth="1" />
      <path d="M34 4 l4 -3 l4 3 l-4 3 z" fill="currentColor" />
      <circle cx="31" cy="4" r="1.2" fill="currentColor" />
    </svg>
  );
}

/** Fileira de luas: da nova à cheia e de volta, como num almanaque antigo. */
function MoonPhases() {
  // fração iluminada: 0 = nova, 1 = cheia; negativo = minguante
  const phases = [0.18, 0.5, 0.8, 1, -0.8, -0.5, -0.18];
  return (
    <svg width="150" height="16" viewBox="0 0 150 16" aria-hidden className="block">
      {phases.map((p, i) => {
        const cx = 9 + i * 22;
        const lit = Math.abs(p);
        // sombra deslocada: cobre a parte escura da lua
        const shift = (p > 0 ? -1 : 1) * lit * 12;
        return (
          <g key={i}>
            <clipPath id={`moon-clip-${i}`}>
              <circle cx={cx} cy="8" r="6" />
            </clipPath>
            <circle cx={cx} cy="8" r="6" fill="#f4e8d2" opacity={i === 3 ? 1 : 0.9} />
            {lit < 1 && (
              <circle cx={cx + shift} cy="8" r="6.4" fill="#0a1b12" clipPath={`url(#moon-clip-${i})`} />
            )}
            <circle cx={cx} cy="8" r="6" fill="none" stroke="#ccab79" strokeWidth="0.6" opacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
}
