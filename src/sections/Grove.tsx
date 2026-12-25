"use client";

import { GROVE } from "@/config/content";
import { GROVE_WINDOW_PHOTO } from "@/config/media";
import { PhotoMural } from "./PhotoMural";
import { BirthdayCake } from "./BirthdayCake";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useScrollReveal } from "@/animations/useScrollReveal";
import { useParallax } from "@/animations/useParallax";

export function Grove() {
  const copy = useScrollReveal<HTMLDivElement>();
  const windowRef = useParallax<HTMLDivElement>(0.12);

  return (
    <section id="bosque" className="relative bg-[#07150ede] py-24">
      <div className="mx-auto grid max-w-world grid-cols-1 gap-14 px-10 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start">
        {/* Copy */}
        <div
          ref={copy.ref}
          className="flex flex-col gap-5 transition-all duration-700"
          style={{
            opacity: copy.visible ? 1 : 0,
            transform: copy.visible ? "none" : "translateY(28px)",
          }}
        >
          <SectionLabel index={GROVE.index} label={GROVE.label} />
          <h2 className="font-serif text-[clamp(30px,4.5vw,43px)] leading-[1.3] tracking-[-0.03em] text-foreground">
            {GROVE.headingBefore}
            <em className="not-italic text-primary">
              <span className="italic">{GROVE.headingAccent}</span>
            </em>
          </h2>
          {GROVE.body.map((paragraph) => (
            <p key={paragraph} className="max-w-[44ch] text-[13px] leading-[1.9] text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Janela do bosque — moldura com cantos (fiel ao Figma) */}
        <div ref={windowRef} className="relative mx-auto w-full max-w-[520px] will-change-transform">
          <div className="relative -rotate-2 border border-[var(--border)] bg-secondary p-2.5 shadow-window">
            <div className="relative aspect-[483/312] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GROVE_WINDOW_PHOTO}
                alt="Rob segurando um bolo de aniversário num jardim de cerejeiras"
                className="h-full w-full object-cover object-[50%_46%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#010803aa] to-transparent" />
            </div>
            {/* cantos moss */}
            <span className="absolute -left-[5px] -top-[5px] h-3 w-3 border-l-2 border-t-2 border-moss/50" />
            <span className="absolute -bottom-[5px] -right-[5px] h-3 w-3 border-b-2 border-r-2 border-moss/50" />
          </div>
        </div>
      </div>

      {/* Bolo de aniversário: é montado conforme a rolagem */}
      <div className="mt-16">
        <BirthdayCake />
      </div>

      {/* Momentos da Rob — mural de fotos suspensas (Figma: "Cortina de fotos") */}
      <div className="mx-auto mt-10 max-w-world px-6 sm:px-10">
        <h3 className="font-serif text-[clamp(22px,3vw,29px)] italic leading-[1.5] text-[#f4e8d2]">
          {GROVE.galleryTitle}
        </h3>
        <div className="mt-4 h-px w-full bg-thread/30" />
        <PhotoMural />
      </div>
    </section>
  );
}
