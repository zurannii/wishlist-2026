# Rob's Birthday Wishlist 🌸

Um mundo digital explorável inspirado no bioma de cerejeiras do Minecraft — a
wishlist de aniversário da Rob. Não é um e‑commerce: é uma jornada por 5
ambientes (bosque, floresta de presentes, jardim de recados, Pix e a
última lanterna), com scroll storytelling, pétalas caindo e lanternas.

> Reconstruído fielmente a partir do design (Figma) e do app ao vivo, agora como
> um projeto **próprio** em Next.js que você controla e publica.

---

## 🧱 Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (tokens de cor/tipografia extraídos do Figma)
- **Framer Motion** (modais, revelações, spring) + parallax leve próprio
- **Supabase** (opcional) — status de presentes em tempo real + cartinhas privadas com RLS
- **lucide-react** (ícones)

Fontes: **Lora** (títulos), **DM Sans** (corpo), **Inter** (labels) via `next/font`.

---

## ▶️ Como rodar localmente

Você precisa do **Node 18.17+** (recomendado Node 20/22).

```bash
npm install
npm run dev
```

Abra **http://localhost:3000**. A área privada das cartinhas fica em
**http://localhost:3000/admin**.

> Sem configurar o Supabase o site roda em **modo demonstração**: tudo aparece e
> funciona visualmente, mas marcar presentes e enviar cartinhas não persiste.
> Para persistência real de verdade, siga a seção do Supabase abaixo.

---

## 📁 Estrutura de pastas

```
src/
  app/            rotas (/, /admin), layout e CSS global
  components/     Header, Footer, Petals, AmbientWorld (flores e lanternas), JourneyProgress, MotionProvider, ui/
  sections/       Hero, Grove, PhotoMural, GiftForest, GiftCard, GiftModal,
                  MemoryGarden, PixSection, LastLantern
  animations/     useScrollReveal, useParallax
  hooks/          useGifts (status + realtime), useMediaQuery
  services/       gifts.ts, messages.ts (chamadas ao Supabase)
  lib/supabase/   client do navegador (anon key)
  data/           products.ts (os 125 itens, com foto e link de compra)
  config/         content.ts (todos os textos) e media.ts (fotos e mural)
  types/          tipos centrais
public/assets/    photos/ (fotos pessoais), produtos/livros/ (capas),
                  video/ (fundo do hero), scenery/ (paisagem)
assets-originais/ arquivos originais enviados (não são usados pelo site)
supabase/migrations/  0001_init.sql e _seed_gifts.sql
```

---

## 🔐 Conectar o SEU Supabase (passo a passo)

Faça tudo na **sua conta pessoal** do Supabase — não use a conta/organização da
empresa.

### 1) Criar o projeto
1. Acesse **https://supabase.com** e entre com a sua conta.
2. **New project** → dê um nome (ex.: `wishlist-rob`), escolha uma senha de banco
   forte e a região **South America (São Paulo)**. Crie e espere ~2 min.

### 2) Rodar o schema (tabelas + segurança)
1. No projeto, abra **SQL Editor** → **New query**.
2. Cole todo o conteúdo de `supabase/migrations/0001_init.sql` e clique **Run**.
   Isso cria as tabelas `gifts` e `messages`, ativa **RLS**, cria a função
   atômica `claim_gift`, a contagem pública `messages_count` (só o número de
   cartinhas, nunca o conteúdo) e liga o **Realtime** na tabela `gifts`.
3. Nova query → cole `supabase/migrations/_seed_gifts.sql` e **Run**. Isso
   insere os 125 presentes com status inicial.

### 3) Pegar as chaves públicas
1. **Project Settings → API**.
2. Copie o **Project URL** e a **anon public key** (a chave `anon` é pública e
   segura no front — quem protege os dados é a RLS).

### 4) Criar o arquivo `.env.local`
Na raiz do projeto, crie um arquivo `.env.local` (copie de `.env.local.example`):

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
```

Reinicie `npm run dev`.

### 5) Habilitar Realtime (se necessário)
O SQL já adiciona `gifts` à publicação de realtime. Se quiser conferir:
**Database → Replication → supabase_realtime** e veja se `gifts` está marcada.

---

## 🔑 Cadastrar a SUA senha privada das cartinhas

A autenticação é **real** (Supabase Auth). A senha **nunca** fica no código, no
front ou em variáveis públicas — ela é um usuário no Supabase. (Nada de usar
frases como "quero ser livre" como chave: a segurança é do Supabase Auth + RLS.)

1. No projeto Supabase: **Authentication → Users → Add user**.
2. Informe um **e‑mail** (o seu) e uma **senha** à sua escolha. Marque como
   confirmado (auto‑confirm) se a opção aparecer.
3. (Recomendado) Em **Authentication → Providers → Email**, desative
   "Enable sign‑ups" para que ninguém mais consiga criar conta.
4. Pronto. Acesse **/admin**, entre com esse e‑mail e senha, e você verá todas as
   cartinhas. A RLS garante que **só você** (autenticada) consegue ler, marcar
   como lida ou excluir — visitantes só conseguem **enviar**.

Para trocar a senha depois: **Authentication → Users →** (seu usuário) **→ Reset
password**, ou delete e recrie o usuário.

---

## 🖼️ Trocar / adicionar assets

- **Fotos pessoais do mural:** substitua os arquivos em `public/assets/photos/`
  (`lembranca-01.jpeg` … `lembranca-11.jpeg`). As posições dos fios e das fotos
  (medidas do Figma) ficam em `src/config/media.ts`.
- **Foto da janela do bosque:** `public/assets/photos/rob-jardim-lua.jpg`.
- **Paisagem (seção final e poster do hero):**
  `public/assets/scenery/bosque-cerejeiras.jpg`.
- **Vídeo do hero:** `public/assets/video/passeio-cerejeiras.mp4`.

## 🛍️ Produtos, capas e links de compra

Tudo fica em `src/data/products.ts`. Cada item tem:

- `image`: caminho da foto (ex.: `/assets/produtos/livros/05-nocticadia.jpg`) ou
  `null` (mostra "FOTO EM BREVE");
- `link`: endereço aberto pelo botão **Comprar este presente** ou `null` (sem
  botão de loja — usado nas experiências);
- `status`: status inicial (`disponivel` / `escolhido`).

**Livros.** Os 60 livros com capa vieram da wishlist da Amazon importada no
Figma. O `link` de cada um é de um destes dois tipos:

- `https://www.amazon.com.br/dp/...` — página do **livro físico** (edição em
  capa dura/comum igual à da lista). 27 livros já estão assim.
- `https://www.amazon.com.br/s?k=...&i=stripbooks` — busca restrita ao
  departamento de livros físicos (não abre a Loja Kindle). Para ir direto ao
  produto, troque pelo endereço `/dp/...` da edição física.

**Meias.** As 29 meias são da Renner: nome exato do produto, foto oficial e
link direto para a página dele (`/p/...?sku=...`). Para trocar uma, edite o item
em `src/data/products.ts` e a foto em `public/assets/produtos/meias/`.

**Estilo e decoração.** Colares, cintos, paletas, batom, blusas (tamanho P) e
decorações. As fotos são as referências da Shein enviadas pela Rob (a do batom
é do Unsplash) e o botão abre a busca do item na Shein.

**Tecnologia e experiências.** As fotos são ilustrativas, de banco de imagens
livre (Unsplash). As experiências não têm link de loja (`link: null`). Para usar
outra foto, salve em `public/assets/produtos/<categoria>/` com o mesmo nome do
arquivo atual.

> Se você mudar a lista (adicionar/remover itens) depois de já ter rodado o
> `_seed_gifts.sql` no Supabase, rode o seed de novo: ele só insere os ids novos.

## 💳 Pix

A chave (celular, Nubank), o "Pix copia e cola" e o QR Code ficam em
`src/config/content.ts` (bloco `PIX`) e em `public/assets/pix/qrcode-pix.svg`.
O QR e o copia e cola foram gerados para a chave atual: se a chave mudar, os
dois precisam ser gerados de novo. A chave aparece no site para qualquer
visitante.

---

## 🚀 Publicar (Vercel)

1. Suba o projeto para um repositório no GitHub (sem a pasta `node_modules`).
2. Em **https://vercel.com** → **Add New → Project** → importe o repositório.
3. Em **Environment Variables**, adicione as mesmas chaves do `.env.local`
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
4. **Deploy**. A Vercel te dá um link público para compartilhar. 🌸

---

## ♿ Acessibilidade e performance

- Respeita **`prefers-reduced-motion`** (desliga pétalas/animações).
- Botão **Pausar** no header pausa todas as animações ambiente.
- Animações usam `transform`/`opacity` (GPU) e IntersectionObserver.

---

## 📝 O que ainda falta (fácil de completar)

- Fotos de 3 livros ("FOTO EM BREVE").
- Link direto do produto para 36 livros (hoje abrem a busca de livros físicos).
