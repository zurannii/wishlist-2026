"use client";

import { useEffect, useState } from "react";
import { HERO } from "@/config/content";
import { useMotionPrefs } from "@/components/MotionProvider";

export function Hero() {
  const { animationsOff } = useMotionPrefs();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  // Fade-up suave; com animações desligadas o título aparece direto.
  const reveal: React.CSSProperties = animationsOff
    ? {}
    : {
        opacity: mounted ? 1 : 0,
        transform: mounted ? "none" : "translateY(24px)",
        transition:
          "opacity 1.1s cubic-bezier(0.22,1,0.36,1) 0.15s, transform 1.1s cubic-bezier(0.22,1,0.36,1) 0.15s",
      };

  return (
    <section
      id="inicio"
      className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-background"
    >
      {/* Cenário de fundo — vídeo das cerejeiras */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/assets/video/passeio-cerejeiras.mp4"
        poster="/assets/scenery/bosque-cerejeiras.jpg"
        autoPlay={!animationsOff}
        loop
        muted
        playsInline
      />
      {/* Véu / gradiente (fiel ao div.hero-shade) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(1,8,3,0.78) 0%, rgba(1,8,4,0.23) 24%, rgba(1,8,3,0.2) 48%, rgba(1,8,3,0.78) 88%, #07150e 100%)",
        }}
      />

      <h1 style={reveal} className="text-shadow-hero relative z-10 px-6 text-center font-serif leading-[1.13]">
        <span className="block text-[clamp(44px,9vw,83px)] font-medium tracking-[-0.03em] text-foreground">
          {HERO.titleLine1}
        </span>
        <span className="relative block text-[clamp(44px,9vw,83px)] font-medium italic tracking-[-0.03em] text-primary">
          {HERO.titleLine2}
          <span className="ml-3 align-top text-[0.4em] not-italic text-gold">✦</span>
        </span>
      </h1>
    </section>
  );
}
