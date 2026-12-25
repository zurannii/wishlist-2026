"use client";

import { Gift, ArrowUpRight, Flower2, Heart } from "lucide-react";
import type { Product } from "@/types";
import { GIFTS } from "@/config/content";

export const CAT_LABEL: Record<Product["category"], string> = {
  livros: "Livros",
  meias: "Meias",
  tecnologia: "Tecnologia",
  estilo: "Estilo e decoração",
  experiencias: "Experiências e ideias",
};

export function GiftCard({ product, onOpen }: { product: Product; onOpen: (p: Product) => void }) {
  const taken = product.status === "escolhido";

  return (
    <button
      onClick={() => onOpen(product)}
      className="group relative flex flex-col overflow-hidden rounded-token border border-[var(--border)] bg-card text-left transition-all duration-300 hover:-translate-y-1 hover:border-rose-30 hover:shadow-[0_12px_30px_-12px_#010803]"
    >
      {/* Área da imagem (papel) */}
      <div className="relative m-2.5 overflow-hidden bg-paper">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden">
          {product.image ? (
            <Cover src={product.image} alt={product.name} mode={coverMode(product.category)} />
          ) : (
            <Placeholder />
          )}

          {/* status pill */}
          <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-[2px] bg-background px-2 py-1">
            <StatusIcon taken={taken} />
            <span className="text-[9px] text-foreground">
              {taken ? GIFTS.statusTaken : GIFTS.statusAvailable}
            </span>
          </span>

          {taken && <div className="absolute inset-0 bg-[#07150e]/45" />}
        </div>
      </div>

      {/* Texto */}
      <div className="flex flex-1 flex-col px-4 pb-4">
        <span className="label-mono text-[8px] text-moss">{CAT_LABEL[product.category]}</span>
        <h3 className="mt-1.5 line-clamp-2 text-[13px] leading-[1.6] text-foreground">{product.name}</h3>
        {product.author && (
          <p className="mt-0.5 line-clamp-1 text-[10px] text-muted-foreground">{product.author}</p>
        )}
        <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] pt-3">
          <span className="text-[9px] text-primary">{GIFTS.cardCta}</span>
          <ArrowUpRight
            size={15}
            className="text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>
    </button>
  );
}

/** Florzinha para "disponível", coração para "já escolhido". */
export function StatusIcon({ taken, size = 11 }: { taken: boolean; size?: number }) {
  return taken ? (
    <Heart size={size} className="fill-primary text-primary" />
  ) : (
    <Flower2 size={size} className="text-primary" />
  );
}

export type CoverMode = "book" | "product" | "photo";

/** Como mostrar a imagem de cada categoria. */
export const coverMode = (category: Product["category"]): CoverMode =>
  category === "livros" ? "book" : category === "meias" ? "product" : "photo";

/**
 * Imagem do produto.
 * - book: capa apoiada no papel; `multiply` funde o fundo branco com o papel.
 * - product: foto de loja inteira, sem cortes (meias).
 * - photo: foto que preenche o quadro (tecnologia, estilo, experiências).
 */
export function Cover({
  src,
  alt,
  big,
  mode = "book",
}: {
  src: string;
  alt: string;
  big?: boolean;
  mode?: CoverMode;
}) {
  const zoom = "transition-transform duration-500 group-hover:scale-[1.04]";
  if (mode === "photo") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${zoom}`} />;
  }
  if (mode === "product") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading="lazy" className={`h-full w-full bg-[#f1f1f1] object-contain ${zoom}`} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`${
        big ? "max-h-[86%] max-w-[70%]" : "max-h-[80%] max-w-[78%]"
      } h-full w-auto object-contain mix-blend-multiply drop-shadow-[0_8px_10px_rgba(56,32,48,0.35)] ${zoom}`}
    />
  );
}

/** Placeholder "FOTO EM BREVE" com losango girado (fiel ao Figma). */
export function Placeholder() {
  return (
    <div className="pixel-grid relative flex h-full w-full flex-col items-center justify-center bg-secondary">
      <div className="absolute inset-[4%] rotate-45 border border-[var(--border)] bg-secondary" />
      <Gift size={44} className="relative z-[2] text-muted-foreground drop-shadow-[0px_5px_12px_#010803]" />
      <span className="label-mono relative z-[2] mt-4 text-[6px] tracking-[2px] text-muted-foreground">
        {GIFTS.photoSoon}
      </span>
    </div>
  );
}
