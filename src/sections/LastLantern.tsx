"use client";

import { ArrowUp } from "lucide-react";
import { LANTERN } from "@/config/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useScrollReveal } from "@/animations/useScrollReveal";
import { useMotionPrefs } from "@/components/MotionProvider";
import { SCENERY_END } from "@/config/media";

export function LastLantern() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const { animationsOff } = useMotionPrefs();

  return (
    <section
      id="lanterna"
      className="relative flex min-h-[min(92vh,820px)] items-center justify-center overflow-hidden border-t border-[var(--border)] py-28"
    >
      {/* Mundo do Minecraft atrás do agradecimento (Figma: div.lantern-landscape + div.lantern-shade) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SCENERY_END}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-[50%_50%]"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(1,8,3,0.66) 0%, rgba(1,8,3,0.3) 55%, rgba(1,8,3,0) 100%), linear-gradient(180deg, #07150e 0%, rgba(7,21,14,0.3) 16%, rgba(1,8,3,0.22) 62%, rgba(7,21,14,0.78) 90%, #07150e 100%)",
        }}
      />

      {/* lanternas flutuantes */}
      {!animationsOff &&
        Array.from({ length: 7 }).map((_, i) => (
          <span
            key={i}
            className="pointer-events-none absolute block h-3 w-2.5 rounded-[2px] bg-gold/80 animate-float"
            style={{
              left: `${8 + i * 13}%`,
              bottom: `${10 + (i % 3) * 18}%`,
              boxShadow: "0 0 16px 4px rgba(251,200,101,0.5)",
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${5 + (i % 3)}s`,
            }}
          />
        ))}

      <div
        ref={ref}
        className="relative z-10 flex max-w-[520px] flex-col items-center px-10 text-center transition-all duration-700"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)" }}
      >
        <SectionLabel index={LANTERN.index} label={LANTERN.label} />
        <h2 className="text-shadow-hero mt-5 font-serif text-[clamp(26px,4.5vw,40px)] leading-[1.3] tracking-[-0.03em] text-foreground">
          {LANTERN.heading}
        </h2>
        <p className="mt-4 text-[13px] leading-[1.9] text-foreground/85">{LANTERN.body}</p>
        <p className="mt-6 font-serif text-[18px] italic text-primary">{LANTERN.signature}</p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-8 flex items-center gap-2 rounded-token border border-[var(--border)] px-5 py-2.5 text-[11px] text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowUp size={14} />
          {LANTERN.backToStart}
        </button>
      </div>
    </section>
  );
}
