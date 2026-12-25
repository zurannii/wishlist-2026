"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, ExternalLink, Gift, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { GIFTS } from "@/config/content";
import { CAT_LABEL, Cover, Placeholder, StatusIcon, coverMode } from "./GiftCard";

type Step = "idle" | "confirm" | "done";

export function GiftModal({
  product,
  onClose,
  onClaim,
}: {
  product: Product | null;
  onClose: () => void;
  onClaim: (id: string) => Promise<{ ok: boolean; reason?: string }>;
}) {
  const [step, setStep] = useState<Step>("idle");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setStep("idle");
    setBusy(false);
    setError(false);
  }, [product?.id]);

  // Esc fecha primeiro a confirmação; se ela não estiver aberta, fecha o presente.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (step === "confirm") setStep("idle");
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  const taken = product?.status === "escolhido";

  const handleClaim = async () => {
    if (!product) return;
    setBusy(true);
    setError(false);
    const res = await onClaim(product.id);
    setBusy(false);
    if (res.ok || res.reason === "already-claimed" || res.reason === "not-configured") {
      setStep("done");
    } else {
      setError(true);
    }
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-[#010803]/80 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            className="relative z-10 max-h-[92svh] w-full max-w-[460px] overflow-y-auto rounded-token border border-rose-30 bg-card shadow-[0_30px_60px_-20px_#000]"
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 300 }}
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-20 rounded-full bg-background/70 p-2 text-muted-foreground transition-colors hover:text-primary"
              aria-label="Fechar"
            >
              <X size={16} />
            </button>

            {/* imagem / placeholder */}
            <div className="relative m-2.5 flex aspect-[16/11] items-center justify-center overflow-hidden bg-paper">
              {product.image ? (
                <Cover src={product.image} alt={product.name} big mode={coverMode(product.category)} />
              ) : (
                <Placeholder />
              )}
            </div>

            <div className="px-6 pb-6 pt-2">
              <span className="label-mono text-[9px] text-moss">{CAT_LABEL[product.category]}</span>
              <h3 className="mt-1.5 font-serif text-[22px] leading-tight text-foreground">
                {product.name}
              </h3>
              {product.author && (
                <p className="mt-1 text-[12px] text-muted-foreground">{product.author}</p>
              )}

              <div className="mt-3 flex items-center gap-2">
                <StatusIcon taken={Boolean(taken)} size={13} />
                <span className="text-[11px] text-muted-foreground">
                  {taken ? GIFTS.statusTaken : GIFTS.statusAvailable}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {/* 1) Ir para a loja */}
                {product.link ? (
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-token bg-primary px-4 py-3 text-[12px] font-bold text-primary-foreground shadow-btn-primary transition-transform active:translate-y-[2px] active:shadow-none"
                  >
                    <ShoppingBag size={15} /> {GIFTS.buy} <ExternalLink size={13} />
                  </a>
                ) : (
                  <p className="rounded-token border border-[var(--border)] px-4 py-3 text-[12px] text-muted-foreground">
                    {GIFTS.noLink}
                  </p>
                )}

                {/* 2) Confirmar que comprou */}
                {step === "done" ? (
                  <div className="flex flex-col gap-3 rounded-token border border-moss/40 bg-moss/10 px-4 py-3 text-[13px] text-moss">
                    <span className="flex items-center gap-2">
                      <Check size={16} /> Presente marcado como comprado. Obrigada de coração!
                    </span>
                    <button
                      onClick={() => {
                        onClose();
                        document.getElementById("recados")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-fit text-[12px] text-primary underline-offset-4 hover:underline"
                    >
                      {GIFTS.afterBought} →
                    </button>
                  </div>
                ) : taken ? (
                  <div className="flex items-center gap-2 rounded-token border border-[var(--border)] px-4 py-3 text-[13px] text-muted-foreground">
                    <Heart size={15} className="text-primary" /> Alguém já comprou este presente.
                  </div>
                ) : (
                  <button
                    onClick={() => setStep("confirm")}
                    className="flex w-full items-center justify-center gap-2 rounded-token border border-rose-30 px-4 py-3 text-[12px] font-bold text-primary transition-colors hover:bg-rose-8"
                  >
                    <Check size={15} /> {GIFTS.bought}
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Confirmação do "Já comprei": um modal próprio, por cima do presente */}
          <AnimatePresence>
            {step === "confirm" && !taken && (
              <motion.div
                className="absolute inset-0 z-20 flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <div
                  className="absolute inset-0 bg-[#010803]/75 backdrop-blur-[3px]"
                  onClick={() => !busy && setStep("idle")}
                />
                <motion.div
                  role="alertdialog"
                  aria-modal="true"
                  aria-labelledby="confirm-title"
                  aria-describedby="confirm-desc"
                  className="relative z-10 w-full max-w-[380px] rounded-token border border-rose-30 bg-card px-6 pb-6 pt-7 text-center shadow-[0_30px_60px_-20px_#000]"
                  initial={{ scale: 0.9, y: 16, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", damping: 22, stiffness: 320 }}
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-rose-30 bg-rose-8 text-primary">
                    <Gift size={20} />
                  </span>
                  <h4 id="confirm-title" className="mt-4 font-serif text-[21px] leading-snug text-foreground">
                    Você já comprou este presente?
                  </h4>
                  <p className="mt-2 font-serif text-[15px] italic leading-snug text-primary">
                    “{product.name}”
                  </p>
                  <p id="confirm-desc" className="mt-4 text-[12px] leading-relaxed text-muted-foreground">
                    Ao confirmar, ele aparece como comprado para todo mundo e não dá para desfazer por
                    aqui. Seu nome não é registrado.
                  </p>
                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      autoFocus
                      disabled={busy}
                      onClick={handleClaim}
                      className="flex w-full items-center justify-center gap-2 rounded-token bg-primary px-4 py-3 text-[12px] font-bold text-primary-foreground shadow-btn-primary transition-transform active:translate-y-[2px] active:shadow-none disabled:opacity-60"
                    >
                      <Check size={15} /> {busy ? "Marcando…" : "Sim, já comprei"}
                    </button>
                    <button
                      disabled={busy}
                      onClick={() => setStep("idle")}
                      className="w-full rounded-token border border-[var(--border)] px-4 py-3 text-[12px] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-60"
                    >
                      Ainda não
                    </button>
                  </div>
                  {error && (
                    <p className="mt-3 text-[11px] text-primary">
                      Não consegui marcar agora. Tente de novo em instantes.
                    </p>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
