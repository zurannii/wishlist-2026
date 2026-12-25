// Tipos centrais da aplicação.

export type Category = "todos" | "livros" | "meias" | "tecnologia" | "estilo" | "experiencias";

export type GiftStatus = "disponivel" | "escolhido";

export interface Product {
  id: string;
  name: string;
  author: string | null;
  category: Exclude<Category, "todos">;
  status: GiftStatus;
  image: string | null;
  link: string | null;
  order: number;
}

/** Linha da tabela `gifts` no Supabase (status compartilhado em tempo real). */
export interface GiftRow {
  id: string;
  status: GiftStatus;
  updated_at: string;
}

/** Cartinha privada enviada por um visitante. */
export interface MessageRow {
  id: string;
  author: string | null;
  body: string;
  created_at: string;
  is_read: boolean;
}
