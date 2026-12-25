"use client";

import { useEffect, useState } from "react";
import { Lock, LogOut, Trash2, Mail, MailOpen, RefreshCw } from "lucide-react";
import type { MessageRow } from "@/types";
import {
  signIn,
  signOut,
  getSession,
  fetchMessages,
  markRead,
  deleteMessage,
} from "@/services/messages";
import { isSupabaseConfigured } from "@/lib/supabase/client";

/**
 * Área privada da proprietária. Protegida por Supabase Auth (autenticação real).
 * As cartinhas só aparecem porque a RLS libera SELECT apenas para autenticados.
 */
export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [loading, setLoading] = useState(false);

  const configured = isSupabaseConfigured();

  useEffect(() => {
    getSession().then((s) => setAuthed(Boolean(s)));
  }, []);

  const load = async () => {
    setLoading(true);
    setMessages(await fetchMessages());
    setLoading(false);
  };

  useEffect(() => {
    if (authed) load();
  }, [authed]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await signIn(email, password);
    if (res.ok) {
      setAuthed(true);
    } else {
      setError(
        res.reason === "not-configured"
          ? "Supabase ainda não configurado. Veja o README."
          : "E-mail ou senha incorretos."
      );
    }
  };

  const logout = async () => {
    await signOut();
    setAuthed(false);
    setMessages([]);
  };

  const toggleRead = async (m: MessageRow) => {
    await markRead(m.id, !m.is_read);
    setMessages((prev) => prev.map((x) => (x.id === m.id ? { ...x, is_read: !m.is_read } : x)));
  };

  const remove = async (id: string) => {
    if (!confirm("Excluir esta cartinha para sempre?")) return;
    await deleteMessage(id);
    setMessages((prev) => prev.filter((x) => x.id !== id));
  };

  if (authed === null) {
    return <Centered>Carregando…</Centered>;
  }

  if (!authed) {
    return (
      <Centered>
        <form
          onSubmit={handleLogin}
          className="w-full max-w-[360px] rounded-token border border-rose-30 bg-card p-6"
        >
          <div className="mb-4 flex items-center gap-2 text-primary">
            <Lock size={18} />
            <h1 className="font-serif text-[18px]">Cartinhas privadas</h1>
          </div>
          <p className="mb-5 text-[12px] text-muted-foreground">
            Área restrita. Só você consegue ler as mensagens.
          </p>
          {!configured && (
            <p className="mb-4 rounded-token border border-gold/30 bg-gold/10 px-3 py-2 text-[11px] text-gold">
              Configure o Supabase (.env.local) para ativar o login real.
            </p>
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
            required
            className="mb-3 w-full rounded-token border border-[var(--border)] bg-background px-4 py-3 text-[13px] text-foreground outline-none focus:border-rose-30"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            required
            className="mb-4 w-full rounded-token border border-[var(--border)] bg-background px-4 py-3 text-[13px] text-foreground outline-none focus:border-rose-30"
          />
          {error && <p className="mb-3 text-[11px] text-primary">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-token bg-primary px-4 py-3 text-[12px] font-bold text-primary-foreground shadow-btn-primary transition-transform active:translate-y-[2px] active:shadow-none"
          >
            Entrar
          </button>
        </form>
      </Centered>
    );
  }

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div className="mx-auto min-h-screen max-w-[720px] px-6 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-[22px] text-foreground">Cartinhas do jardim</h1>
          <p className="text-[12px] text-muted-foreground">
            {messages.length} no total · {unread} não lidas
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={load}
            className="flex items-center gap-2 rounded-token border border-[var(--border)] px-3 py-2 text-[11px] text-muted-foreground hover:text-foreground"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Atualizar
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-token border border-[var(--border)] px-3 py-2 text-[11px] text-muted-foreground hover:text-primary"
          >
            <LogOut size={13} /> Sair
          </button>
        </div>
      </header>

      {messages.length === 0 ? (
        <p className="py-16 text-center text-[13px] text-muted-foreground">
          Nenhuma cartinha ainda. 🌱
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {messages.map((m) => (
            <li
              key={m.id}
              className={`rounded-token border bg-card p-4 transition-colors ${
                m.is_read ? "border-[var(--border)] opacity-70" : "border-rose-22"
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-medium text-foreground">
                  {m.author || "Anônimo"}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {new Date(m.created_at).toLocaleString("pt-BR")}
                </span>
              </div>
              <p className="whitespace-pre-wrap text-[13px] leading-relaxed text-foreground/90">
                {m.body}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => toggleRead(m)}
                  className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-moss"
                >
                  {m.is_read ? <MailOpen size={13} /> : <Mail size={13} />}
                  {m.is_read ? "Marcar como não lida" : "Marcar como lida"}
                </button>
                <button
                  onClick={() => remove(m.id)}
                  className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary"
                >
                  <Trash2 size={13} /> Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-muted-foreground">
      {children}
    </div>
  );
}
