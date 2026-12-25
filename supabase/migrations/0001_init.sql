-- =====================================================================
-- Rob's Birthday Wishlist — Schema inicial (Supabase / Postgres)
-- Tabelas: gifts (status compartilhado) e messages (cartinhas privadas)
-- Segurança: RLS ligado em ambas. Função atômica claim_gift evita duplicidade.
-- =====================================================================

-- ---------- Extensões ----------
create extension if not exists "pgcrypto";

-- =====================================================================
-- GIFTS — status de cada presente, compartilhado entre todos os visitantes
-- =====================================================================
create table if not exists public.gifts (
  id         text primary key,                 -- mesmo id do data/products.ts
  status     text not null default 'disponivel'
             check (status in ('disponivel', 'escolhido')),
  updated_at timestamptz not null default now()
);

alter table public.gifts enable row level security;

-- Qualquer visitante pode LER o status (é público por natureza).
drop policy if exists "gifts_select_public" on public.gifts;
create policy "gifts_select_public"
  on public.gifts for select
  using (true);

-- NINGUÉM altera gifts diretamente pelo cliente. A troca de status acontece
-- somente via função segura claim_gift (security definer). Sem policy de
-- update/insert/delete => bloqueado para anon e authenticated.

-- Função ATÔMICA de reserva: marca como 'escolhido' apenas se ainda estiver
-- 'disponivel'. Retorna true se reservou agora, false se já estava escolhido.
create or replace function public.claim_gift(gift_id text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  affected int;
begin
  update public.gifts
    set status = 'escolhido', updated_at = now()
    where id = gift_id and status = 'disponivel';
  get diagnostics affected = row_count;
  return affected = 1;  -- true somente para quem conseguiu reservar primeiro
end;
$$;

-- Permite que visitantes (anon) e autenticados chamem a função.
grant execute on function public.claim_gift(text) to anon, authenticated;

-- (Opcional) Reverter uma reserva — só a proprietária autenticada.
create or replace function public.release_gift(gift_id text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare affected int;
begin
  if auth.role() <> 'authenticated' then
    return false;
  end if;
  update public.gifts set status = 'disponivel', updated_at = now()
    where id = gift_id and status = 'escolhido';
  get diagnostics affected = row_count;
  return affected = 1;
end;
$$;
grant execute on function public.release_gift(text) to authenticated;

-- Realtime: emitir mudanças da tabela gifts para os assinantes.
alter publication supabase_realtime add table public.gifts;

-- =====================================================================
-- MESSAGES — cartinhas privadas. Visitantes ESCREVEM, só a dona LÊ.
-- =====================================================================
create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  author     text,
  body       text not null check (char_length(body) between 1 and 2000),
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

-- Visitantes (anon) podem INSERIR uma cartinha.
drop policy if exists "messages_insert_anon" on public.messages;
create policy "messages_insert_anon"
  on public.messages for insert
  to anon, authenticated
  with check (char_length(body) between 1 and 2000);

-- Visitantes NÃO podem ler/editar/excluir. Apenas usuários autenticados
-- (a proprietária) têm SELECT / UPDATE / DELETE.
drop policy if exists "messages_select_owner" on public.messages;
create policy "messages_select_owner"
  on public.messages for select
  to authenticated
  using (true);

drop policy if exists "messages_update_owner" on public.messages;
create policy "messages_update_owner"
  on public.messages for update
  to authenticated
  using (true) with check (true);

drop policy if exists "messages_delete_owner" on public.messages;
create policy "messages_delete_owner"
  on public.messages for delete
  to authenticated
  using (true);

-- Índice para ordenar por data.
create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- Contagem pública de cartinhas: o jardim mostra QUANTAS cartinhas existem
-- (envelopes fechados), sem expor autor nem conteúdo de nenhuma delas.
create or replace function public.messages_count()
returns integer
language sql
security definer
stable
set search_path = public
as $$
  select count(*)::int from public.messages;
$$;
grant execute on function public.messages_count() to anon, authenticated;
