"use client";

import { useState } from "react";
import { Copy, Check, Info } from "lucide-react";
import { PIX } from "@/config/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useScrollReveal } from "@/animations/useScrollReveal";

type Copied = "key" | "payload" | null;

export function PixSection() {
  const [copied, setCopied] = useState<Copied>(null);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const copy = async (what: Exclude<Copied, null>) => {
    try {
      await navigator.clipboard.writeText(what === "key" ? PIX.key : PIX.payload);
      setCopied(what);
      setTimeout(() => setCopied(null), 2500);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="pix" className="relative border-t border-[var(--border)] bg-background py-24">
      <div
        ref={ref}
        className="mx-auto grid max-w-world grid-cols-1 items-center gap-12 px-10 lg:grid-cols-[1fr_auto] transition-all duration-700"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)" }}
      >
        <div className="flex flex-col gap-4">
          <SectionLabel index={PIX.index} label={PIX.label} />
          <h2 className="max-w-[16ch] font-serif text-[clamp(28px,4.5vw,43px)] leading-[1.3] tracking-[-0.03em] text-foreground">
            {PIX.heading}
          </h2>
          <p className="max-w-[44ch] text-[13px] leading-[1.9] text-muted-foreground">
            {PIX.subtitle}
          </p>
          <p className="flex items-center gap-2 text-[11px] text-muted-foreground/80">
            <Info size={13} className="text-gold" />
            {PIX.confirmNote}
          </p>
          <p className="mt-2 text-[13px] leading-[1.8] text-foreground/90">
            {PIX.letterNudge}{" "}
            <button
              onClick={() => document.getElementById("recados")?.scrollIntoView({ behavior: "smooth" })}
              className="text-primary underline-offset-4 hover:underline"
            >
              {PIX.letterCta} →
            </button>
          </p>
        </div>

        {/* Caixa Pix */}
        <div className="w-full max-w-[360px] rounded-token border border-rose-30 bg-card p-6 shadow-window">
          <div className="mx-auto w-48 rounded-token border border-[var(--border)] bg-white p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PIX.qr} alt={PIX.qrAlt} className="block h-auto w-full" />
          </div>
          <p className="eyebrow mt-3 text-center text-[9px] text-muted-foreground">{PIX.qrHint}</p>

          <p className="mt-5 text-center text-[11px] text-muted-foreground">
            {PIX.keyLabel} · <span className="text-foreground">{PIX.bank}</span>
          </p>
          <div className="mt-2 break-all rounded-token border border-[var(--border)] bg-background px-3 py-2.5 text-center text-[13px] tracking-[0.08em] text-foreground">
            {PIX.key}
          </div>
          <button
            onClick={() => copy("key")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-token bg-primary px-4 py-3 text-[12px] font-bold text-primary-foreground shadow-btn-primary transition-transform active:translate-y-[2px] active:shadow-none"
          >
            {copied === "key" ? <Check size={15} /> : <Copy size={15} />}
            {copied === "key" ? PIX.copied : PIX.copy}
          </button>
          <button
            onClick={() => copy("payload")}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-token border border-[var(--border)] px-4 py-2.5 text-[11px] text-muted-foreground transition-colors hover:text-primary"
          >
            {copied === "payload" ? <Check size={14} /> : <Copy size={14} />}
            {copied === "payload" ? PIX.copiedPayload : PIX.copyPayload}
          </button>
        </div>
      </div>
    </section>
  );
}
