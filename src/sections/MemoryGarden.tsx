"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Send, Sparkles } from "lucide-react";
import { GARDEN } from "@/config/content";
import { fetchMessageCount, sendMessage } from "@/services/messages";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useScrollReveal } from "@/animations/useScrollReveal";

const LOCAL_KEY = "wishlist:cartinhas-enviadas";
const MAX_VISIBLE = 36;

function readLocalCount() {
  try {
    return Number(window.localStorage.getItem(LOCAL_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}
function writeLocalCount(n: number) {
  try {
    window.localStorage.setItem(LOCAL_KEY, String(n));
  } catch {
    /* armazenamento indisponível: segue sem lembrar */
  }
}

export function MemoryGarden() {
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [count, setCount] = useState(0);
  const [hint, setHint] = useState(false);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  // Número de cartinhas: do banco quando conectado; senão, as enviadas neste aparelho.
  useEffect(() => {
    let active = true;
    fetchMessageCount().then((n) => {
      if (active) setCount(n ?? readLocalCount());
    });
    return () => {
      active = false;
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setState("sending");
    const res = await sendMessage({ author, body });
    // Sem Supabase conectado, o envio é simbólico (modo demonstração).
    if (res.ok || res.reason === "not-configured") {
      setState("done");
      setAuthor("");
      setBody("");
      setCount((c) => c + 1);
      if (!res.ok) writeLocalCount(readLocalCount() + 1);
    } else {
      setState("error");
    }
  };

  const shown = Math.min(count, MAX_VISIBLE);

  return (
    <section id="recados" className="relative border-t border-[var(--border)] bg-[#07150ede] py-24">
      <div
        ref={ref}
        className="mx-auto flex max-w-[640px] flex-col items-center px-6 text-center transition-all duration-700 sm:px-10"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)" }}
      >
        <SectionLabel index={GARDEN.index} label={GARDEN.label} />
        <h2 className="mt-5 font-serif text-[clamp(28px,4.5vw,43px)] leading-[1.3] tracking-[-0.03em] text-foreground">
          {GARDEN.heading}
        </h2>
        <p className="mt-3 max-w-[48ch] text-[13px] leading-[1.9] text-muted-foreground">
          {GARDEN.subtitle}
        </p>

        {state === "done" ? (
          <div className="mt-8 flex w-full flex-col items-center gap-3 rounded-token border border-moss/40 bg-moss/10 px-6 py-8">
            <Sparkles className="text-gold" />
            <p className="text-[14px] text-moss">{GARDEN.success}</p>
            <button onClick={() => setState("idle")} className="mt-2 text-[11px] text-primary hover:underline">
              Escrever outra
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 w-full text-left">
            <label className="sr-only" htmlFor="recado-nome">
              {GARDEN.namePlaceholder}
            </label>
            <input
              id="recado-nome"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder={GARDEN.namePlaceholder}
              maxLength={80}
              className="mb-3 w-full rounded-token border border-[var(--border)] bg-card px-4 py-3 text-[13px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-rose-30"
            />
            <label className="sr-only" htmlFor="recado-texto">
              {GARDEN.bodyPlaceholder}
            </label>
            <textarea
              id="recado-texto"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={GARDEN.bodyPlaceholder}
              rows={4}
              maxLength={2000}
              required
              className="w-full resize-none rounded-token border border-[var(--border)] bg-card px-4 py-3 text-[13px] leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-rose-30"
            />
            <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <span className="flex items-center gap-2 text-left text-[10px] text-muted-foreground">
                <Lock size={12} className="shrink-0 text-moss" />
                {GARDEN.privacyNote}
              </span>
              <button
                type="submit"
                disabled={state === "sending"}
                className="flex shrink-0 items-center gap-2 rounded-token bg-primary px-6 py-3 text-[12px] font-bold text-primary-foreground shadow-btn-primary transition-transform active:translate-y-[2px] active:shadow-none disabled:opacity-60"
              >
                <Send size={14} />
                {state === "sending" ? GARDEN.sending : GARDEN.send}
              </button>
            </div>
            {state === "error" && (
              <p className="mt-3 text-center text-[11px] text-primary">
                Não consegui enviar agora. Tente novamente em instantes.
              </p>
            )}
          </form>
        )}

        {/* Cartinhas plantadas: aparecem fechadas — o conteúdo é só da Rob.
            O jardim é mais largo que o formulário (sai da coluna central). */}
        <div className="mt-16 w-[min(1040px,calc(100vw-40px))]">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-thread/30" />
            <span className="label-mono text-[9px] text-moss">
              {GARDEN.lettersTitle}
              {count > 0 ? ` · ${count}` : ""}
            </span>
            <span className="h-px flex-1 bg-thread/30" />
          </div>

          <GardenGrowth count={count} />

          {count === 0 ? (
            <p className="mt-6 text-[12px] text-muted-foreground">{GARDEN.lettersEmpty}</p>
          ) : (
            <ul className="mt-7 flex flex-wrap items-end justify-center gap-x-4 gap-y-5">
              <AnimatePresence initial={false}>
                {Array.from({ length: shown }).map((_, i) => (
                  <motion.li
                    key={i}
                    initial={{ y: -90, opacity: 0, rotate: -25 }}
                    animate={{ y: 0, opacity: 1, rotate: ((i * 37) % 13) - 6 }}
                    transition={{ type: "spring", damping: 11, stiffness: 170 }}
                  >
                    <button
                      type="button"
                      onClick={() => setHint(true)}
                      aria-label={GARDEN.letterSealed}
                      title={GARDEN.letterSealed}
                      className="block transition-transform duration-200 hover:-translate-y-1 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <Envelope />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
              {count > shown && (
                <li className="self-center text-[11px] text-muted-foreground">+{count - shown}</li>
              )}
            </ul>
          )}

          <p
            role="status"
            className={`mt-5 flex items-center justify-center gap-2 text-[11px] text-primary transition-opacity duration-300 ${
              hint ? "opacity-100" : "opacity-0"
            }`}
          >
            <Lock size={12} /> {GARDEN.letterSealed}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Marcos do jardim: o que nasce conforme chegam cartinhas. */
const MILESTONES = [
  { at: 1, label: "nascer a primeira flor" },
  { at: 5, label: "acender a primeira lanterna" },
  { at: 10, label: "florescer uma cerejeira" },
  { at: 20, label: "chegarem os vagalumes" },
];

/**
 * O jardim cresce com as cartinhas: cada uma planta flores; a cada 5 acende
 * uma lanterna; com 10 nasce uma cerejeira; com 20 chegam os vagalumes.
 * A lua e as estrelas estão sempre no céu.
 */
function GardenGrowth({ count }: { count: number }) {
  const flowers = Math.min(count * 3, 54);
  const lanterns = Math.min(Math.floor(count / 5), 5);
  const trees = count >= 25 ? 2 : count >= 10 ? 1 : 0;
  const fireflies = count >= 20 ? 9 : 0;
  const next = MILESTONES.find((m) => m.at > count);
  const pop = { type: "spring" as const, damping: 12, stiffness: 180 };

  return (
    <div className="mt-6">
      <div
        className="relative h-[250px] w-full overflow-hidden rounded-t-[3px] border-b border-thread/40 sm:h-[320px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #0b1630 0%, #10213a 34%, rgba(18,33,24,0.55) 78%, rgba(7,21,14,0) 100%)",
        }}
      >
        {/* céu: estrelas e a lua */}
        {STARS.map((st, i) => (
          <span
            key={`s${i}`}
            className="absolute block animate-shimmer rounded-full bg-[#f4e8d2]"
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              width: st.r,
              height: st.r,
              opacity: 0.75,
              animationDelay: `${(i % 5) * 0.6}s`,
            }}
          />
        ))}
        <div className="absolute right-[9%] top-[9%] animate-float sm:right-[12%]" style={{ animationDuration: "9s" }}>
          <Moon />
        </div>

        {/* cerejeiras */}
        {Array.from({ length: trees }).map((_, i) => (
          <motion.div
            key={`t${i}`}
            className="absolute bottom-0"
            style={{ left: i === 0 ? "8%" : "62%", originY: 1 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={pop}
          >
            <PixelTree />
          </motion.div>
        ))}

        {/* lanternas */}
        {Array.from({ length: lanterns }).map((_, i) => (
          <motion.div
            key={`l${i}`}
            className="absolute bottom-0 flex flex-col items-center"
            style={{ left: `${30 + i * 11}%`, originY: 1 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={pop}
          >
            <span className="h-3 w-2.5 animate-glow rounded-[2px] bg-gold shadow-[0_0_14px_4px_rgba(251,200,101,0.55)]" />
            <span className="h-14 w-[2px] bg-thread/70" />
          </motion.div>
        ))}

        {/* flores */}
        {Array.from({ length: flowers }).map((_, i) => (
          <motion.div
            key={`f${i}`}
            className="absolute bottom-0 flex flex-col items-center"
            style={{ left: `${(i * 37 + 5) % 96}%`, originY: 1 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={pop}
          >
            <PixelFlower />
            <span className="w-[2px] bg-moss/70" style={{ height: 6 + ((i * 7) % 14) }} />
          </motion.div>
        ))}

        {/* vagalumes */}
        {Array.from({ length: fireflies }).map((_, i) => (
          <span
            key={`v${i}`}
            className="absolute h-[3px] w-[3px] animate-float rounded-full bg-gold shadow-[0_0_8px_2px_rgba(251,200,101,0.7)]"
            style={{
              left: `${(i * 23 + 9) % 94}%`,
              top: `${30 + ((i * 17) % 50)}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      <p className="mt-3 text-[11px] text-muted-foreground">
        {GARDEN.growthHint}
        {next && (
          <>
            {" "}
            {next.at - count === 1 ? "Falta 1 cartinha" : `Faltam ${next.at - count} cartinhas`} para{" "}
            {next.label}.
          </>
        )}
      </p>
    </div>
  );
}

/** Estrelas do céu do jardim (posições fixas, em %). */
const STARS = [
  { x: 4, y: 12, r: 2 }, { x: 11, y: 30, r: 1.5 }, { x: 19, y: 8, r: 2 }, { x: 27, y: 22, r: 1.5 },
  { x: 35, y: 10, r: 2.5 }, { x: 43, y: 28, r: 1.5 }, { x: 51, y: 14, r: 2 }, { x: 58, y: 34, r: 1.5 },
  { x: 66, y: 7, r: 2 }, { x: 72, y: 26, r: 1.5 }, { x: 94, y: 30, r: 2 }, { x: 97, y: 9, r: 1.5 },
  { x: 15, y: 46, r: 1.5 }, { x: 47, y: 44, r: 1.5 }, { x: 80, y: 44, r: 1.5 },
];

/** Lua crescente com halo, como a das paisagens do site. */
function Moon() {
  return (
    <span className="relative block h-[64px] w-[64px] sm:h-[84px] sm:w-[84px]">
      <span
        className="absolute left-1/2 top-1/2 block h-[260%] w-[260%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,232,210,0.26) 0%, rgba(244,232,210,0.09) 38%, rgba(244,232,210,0) 68%)",
        }}
      />
      <svg viewBox="0 0 64 64" aria-hidden className="relative block h-full w-full">
        <defs>
          <mask id="garden-moon">
            <rect width="64" height="64" fill="#000" />
            <circle cx="32" cy="32" r="24" fill="#fff" />
            <circle cx="43" cy="25" r="21" fill="#000" />
          </mask>
        </defs>
        <circle cx="32" cy="32" r="24" fill="#f4e8d2" mask="url(#garden-moon)" />
        <circle cx="20" cy="38" r="2.4" fill="#e4d2b8" mask="url(#garden-moon)" />
        <circle cx="26" cy="49" r="1.6" fill="#e4d2b8" mask="url(#garden-moon)" />
      </svg>
    </span>
  );
}

/** Flor de cerejeira em pixels. */
function PixelFlower() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden>
      <rect x="4" y="0" width="4" height="4" fill="#f3c6d5" />
      <rect x="0" y="4" width="4" height="4" fill="#f3c6d5" />
      <rect x="8" y="4" width="4" height="4" fill="#f3c6d5" />
      <rect x="4" y="8" width="4" height="4" fill="#f3c6d5" />
      <rect x="4" y="4" width="4" height="4" fill="#fbc865" />
    </svg>
  );
}

/** Cerejeira em blocos. */
function PixelTree() {
  return (
    <svg width="108" height="144" viewBox="0 0 18 24" shapeRendering="crispEdges" aria-hidden>
      <rect x="3" y="1" width="12" height="3" fill="#e39ab6" />
      <rect x="1" y="4" width="16" height="6" fill="#f3c6d5" />
      <rect x="2" y="10" width="14" height="3" fill="#e39ab6" />
      <rect x="5" y="6" width="2" height="2" fill="#ffe3ee" />
      <rect x="11" y="4" width="2" height="2" fill="#ffe3ee" />
      <rect x="12" y="9" width="2" height="2" fill="#ffe3ee" />
      <rect x="8" y="13" width="2" height="11" fill="#5e3a18" />
      <rect x="7" y="20" width="4" height="4" fill="#7a4a22" />
    </svg>
  );
}

/** Envelope fechado com selo de coração. */
function Envelope() {
  return (
    <svg width="46" height="34" viewBox="0 0 46 34" aria-hidden className="drop-shadow-[0_6px_8px_rgba(0,0,0,0.4)]">
      <rect x="1" y="1" width="44" height="32" rx="2" fill="#ede0c8" stroke="#ccab79" />
      <path d="M1.5 2 L23 19 L44.5 2" fill="none" stroke="#b88d59" strokeWidth="1.2" />
      <path d="M1.5 32 L17 15 M44.5 32 L29 15" fill="none" stroke="#b88d59" strokeWidth="0.8" opacity="0.6" />
      <circle cx="23" cy="19" r="5.2" fill="#f3c6d5" stroke="#a07875" strokeWidth="0.8" />
      <path
        d="M23 21.6c-1.9-1.4-2.9-2.3-2.9-3.4 0-.8.6-1.4 1.4-1.4.6 0 1.1.3 1.5.8.4-.5.9-.8 1.5-.8.8 0 1.4.6 1.4 1.4 0 1.1-1 2-2.9 3.4z"
        fill="#382030"
      />
    </svg>
  );
}
