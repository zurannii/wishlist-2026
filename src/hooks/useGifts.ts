"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { fetchGiftStatuses, claimGift, subscribeGiftChanges } from "@/services/gifts";
import type { GiftStatus, Product } from "@/types";

/**
 * Estado dos presentes combinando o catálogo estático (data/products.ts) com o
 * status compartilhado vindo do Supabase (tempo real). Em "modo demonstração"
 * (Supabase não configurado) usa o status inicial do catálogo.
 */
export function useGifts() {
  // mapa id -> status (overlay sobre o catálogo)
  const [statuses, setStatuses] = useState<Record<string, GiftStatus>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetchGiftStatuses().then((map) => {
      if (!active) return;
      setStatuses(map);
      setLoaded(true);
    });
    const unsub = subscribeGiftChanges((row) => {
      setStatuses((prev) => ({ ...prev, [row.id]: row.status }));
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  const products: Product[] = useMemo(
    () =>
      PRODUCTS.map((p) => ({
        ...p,
        status: statuses[p.id] ?? p.status,
      })),
    [statuses]
  );

  const availableCount = useMemo(
    () => products.filter((p) => p.status === "disponivel").length,
    [products]
  );

  /** Reserva atômica; otimista com rollback se falhar. */
  const claim = useCallback(async (id: string) => {
    setStatuses((prev) => ({ ...prev, [id]: "escolhido" }));
    const res = await claimGift(id);
    if (!res.ok && res.reason !== "already-claimed" && res.reason !== "not-configured") {
      // falha real de rede: reverte
      setStatuses((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
    return res;
  }, []);

  return { products, availableCount, claim, loaded };
}
