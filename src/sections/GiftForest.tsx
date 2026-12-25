"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { Search, MapPin } from "lucide-react";
import { GIFTS } from "@/config/content";
import { CATEGORIES } from "@/data/products";
import type { Category, Product } from "@/types";
import { useGifts } from "@/hooks/useGifts";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GiftCard } from "./GiftCard";
import { GiftModal } from "./GiftModal";

export function GiftForest() {
  const { products, claim } = useGifts();
  const [cat, setCat] = useState<Category>("todos");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // sempre o estado mais recente do item aberto (status em tempo real)
  const selected: Product | null = products.find((p) => p.id === selectedId) ?? null;

  const counts = useMemo(() => {
    const c: Record<string, number> = { todos: products.length };
    for (const p of products) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const okCat = cat === "todos" || p.category === cat;
      const okQ =
        !q || p.name.toLowerCase().includes(q) || (p.author ?? "").toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [products, cat, query]);

  const perPage = GIFTS.perPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * perPage, current * perPage);

  const changeCat = (c: Category) => {
    setCat(c);
    setPage(1);
  };
  const changeQuery = (v: string) => {
    setQuery(v);
    setPage(1);
  };

  // Abas no celular: bordas esmaecidas indicam que há mais para os lados.
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const [tabsEdge, setTabsEdge] = useState({ start: true, end: true });
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft <= 4;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setTabsEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  // Ao trocar de categoria, a aba escolhida vem para o meio da linha.
  useEffect(() => {
    const el = tabsRef.current;
    const active = el?.querySelector<HTMLElement>("[data-active]");
    if (!el || !active || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({
      left: active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [cat]);
  const tabsMask = `linear-gradient(to right, ${tabsEdge.start ? "#000" : "transparent"} 0, #000 44px, #000 calc(100% - 64px), ${tabsEdge.end ? "#000" : "transparent"} 100%)`;

  return (
    <section id="desejos" className="relative border-t border-[var(--border)] bg-[#07150ede] py-24">
      <div className="mx-auto max-w-world px-10">
        {/* Topo */}
        <div className="flex flex-col gap-4">
          <SectionLabel index={GIFTS.index} label={GIFTS.label} />
          <h2 className="font-serif text-[clamp(30px,4.5vw,43px)] leading-[1.3] tracking-[-0.03em] text-foreground">
            {GIFTS.headingBefore}
            <em className="italic text-primary">{GIFTS.headingAccent}</em>
          </h2>
          <p className="max-w-[46ch] text-[13px] leading-[1.9] text-muted-foreground">
            {GIFTS.subtitle}
          </p>
        </div>

        {/* Toolbar: abas + busca */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[var(--border)] py-5 lg:flex-row lg:items-center lg:justify-between">
          {/* No celular: uma linha só, que rola para o lado. As bordas esmaecem
              enquanto houver mais abas escondidas. No desktop, quebra em linhas. */}
          <div
            ref={tabsRef}
            className="no-scrollbar -mx-10 flex gap-2 overflow-x-auto px-10 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
            style={{
              WebkitMaskImage: tabsMask,
              maskImage: tabsMask,
            }}
          >
            {CATEGORIES.map((c) => {
              const active = cat === c.id;
              const n = counts[c.id] ?? 0;
              return (
                <button
                  key={c.id}
                  data-active={active || undefined}
                  onClick={() => changeCat(c.id)}
                  className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-token px-3 py-2.5 text-[11px] transition-colors ${
                    active
                      ? "border border-rose-22 bg-rose-8 text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c.label}
                  <span className={`text-[10px] ${active ? "text-primary/70" : "text-muted-foreground/60"}`}>
                    {n}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="flex w-full items-center gap-2 rounded-token border border-[var(--border)] px-3 py-2.5 lg:w-[240px]">
            <Search size={14} className="text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder={GIFTS.searchPlaceholder}
              className="w-full bg-transparent text-[11px] text-foreground outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>

        {/* Recadinho da categoria escolhida */}
        <p key={cat} className="mt-5 max-w-[60ch] font-serif text-[15px] italic leading-[1.7] text-primary">
          {GIFTS.categoryNotes[cat]}
        </p>

        {/* Grade */}
        {pageItems.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {pageItems.map((p) => (
              <GiftCard key={p.id} product={p} onOpen={(item) => setSelectedId(item.id)} />
            ))}
          </div>
        ) : (
          <p className="mt-16 text-center text-[13px] text-muted-foreground">
            Nenhum desejo encontrado por aqui. 🌸
          </p>
        )}

        {/* Paginação */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <PagerBtn onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={current === 1}>
              Anterior
            </PagerBtn>
            {Array.from({ length: totalPages }).map((_, i) => {
              const n = i + 1;
              return (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`h-8 w-8 rounded-token text-[11px] transition-colors ${
                    n === current
                      ? "border border-rose-22 bg-rose-8 text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n}
                </button>
              );
            })}
            <PagerBtn
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={current === totalPages}
            >
              Próxima
            </PagerBtn>
          </div>
        )}
      </div>

      {/* Para quem está longe */}
      <div className="mx-auto mt-14 max-w-world px-10">
        <div className="flex flex-col items-start gap-3 rounded-token border border-rose-22 bg-rose-8 px-6 py-5 sm:flex-row sm:items-center sm:gap-5">
          <MapPin size={22} className="shrink-0 text-primary" />
          <div>
            <p className="font-serif text-[17px] text-foreground">{GIFTS.farAwayTitle}</p>
            <p className="mt-1 text-[12px] leading-[1.8] text-muted-foreground">{GIFTS.farAwayBody}</p>
          </div>
        </div>
      </div>

      <GiftModal product={selected} onClose={() => setSelectedId(null)} onClaim={claim} />
    </section>
  );
}

function PagerBtn({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-token border border-[var(--border)] px-3 py-1.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}
