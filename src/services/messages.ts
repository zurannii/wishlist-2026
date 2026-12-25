"use client";

import { getSupabaseClient } from "@/lib/supabase/client";
import type { MessageRow } from "@/types";

/**
 * Envia uma cartinha privada. RLS permite INSERT para qualquer visitante,
 * mas NUNCA permite SELECT a não ser para a proprietária autenticada.
 */
export async function sendMessage(input: {
  author?: string;
  body: string;
}): Promise<{ ok: boolean; reason?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, reason: "not-configured" };
  const body = input.body.trim();
  if (!body) return { ok: false, reason: "empty" };
  const { error } = await supabase.from("messages").insert({
    author: input.author?.trim() || null,
    body,
  });
  if (error) return { ok: false, reason: error.message };
  return { ok: true };
}

/* ===== Área privada (somente proprietária autenticada) ===== */

export async function signIn(email: string, password: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, reason: "not-configured" as const };
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return error ? { ok: false, reason: error.message } : { ok: true as const };
}

export async function signOut() {
  const supabase = getSupabaseClient();
  if (supabase) await supabase.auth.signOut();
}

export async function getSession() {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}

/** Lista as cartinhas — só retorna dados se a RLS reconhecer a proprietária. */
export async function fetchMessages(): Promise<MessageRow[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as MessageRow[];
}

export async function markRead(id: string, isRead: boolean) {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  await supabase.from("messages").update({ is_read: isRead }).eq("id", id);
}

export async function deleteMessage(id: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  await supabase.from("messages").delete().eq("id", id);
}

/**
 * Quantas cartinhas já foram plantadas no jardim. Só o NÚMERO é público (função
 * `messages_count` no banco); o conteúdo continua visível apenas para a dona.
 */
export async function fetchMessageCount(): Promise<number | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  const { data, error } = await supabase.rpc("messages_count");
  if (error || typeof data !== "number") return null;
  return data;
}
