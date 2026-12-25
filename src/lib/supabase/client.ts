"use client";

import { createBrowserClient } from "@supabase/ssr";

/**
 * Cliente Supabase para o navegador.
 * Usa apenas a ANON KEY (pública e segura) — o acesso real é controlado por
 * Row Level Security (RLS) no banco. Ver supabase/migrations.
 *
 * Se as variáveis não estiverem configuradas, retorna null e a UI entra em
 * "modo demonstração" (sem persistência), sem quebrar a experiência visual.
 */
let cached: ReturnType<typeof createBrowserClient> | null = null;

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) return null;
  if (!cached) cached = createBrowserClient(url, anon);
  return cached;
}

export const isSupabaseConfigured = () =>
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
