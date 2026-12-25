"use client";

import { getSupabaseClient } from "@/lib/supabase/client";
import type { GiftRow, GiftStatus } from "@/types";

/**
 * Busca o status (disponível / escolhido) de todos os presentes.
 * Retorna um mapa id -> status. Vazio se o Supabase não estiver configurado.
 */
export async function fetchGiftStatuses(): Promise<Record<string, GiftStatus>> {
  const supabase = getSupabaseClient();
  if (!supabase) return {};
  const { data, error } = await supabase.from("gifts").select("id,status");
  if (error || !data) return {};
  const map: Record<string, GiftStatus> = {};
  for (const row of data as Pick<GiftRow, "id" | "status">[]) map[row.id] = row.status;
  return map;
}

/**
 * Marca um presente como "escolhido" de forma ATÔMICA, evitando compras
 * duplicadas. A função RPC `claim_gift` só altera se o item ainda estiver
 * disponível e retorna true/false. Ver supabase/migrations.
 */
export async function claimGift(id: string): Promise<{ ok: boolean; reason?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, reason: "not-configured" };
  const { data, error } = await supabase.rpc("claim_gift", { gift_id: id });
  if (error) return { ok: false, reason: error.message };
  // data === true => conseguiu reservar; false => já estava escolhido
  return { ok: data === true, reason: data === true ? undefined : "already-claimed" };
}

/** Assina mudanças de status em tempo real para todos os visitantes. */
export function subscribeGiftChanges(onChange: (row: GiftRow) => void) {
  const supabase = getSupabaseClient();
  if (!supabase) return () => {};
  const channel = supabase
    .channel("gifts-realtime")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "gifts" },
      (payload) => {
        if (payload.new) onChange(payload.new as GiftRow);
      }
    )
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}
