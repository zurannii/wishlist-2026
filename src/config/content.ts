/**
 * Todos os textos da experiência, extraídos fielmente do Figma / site ao vivo.
 * Centralizado para facilitar ajustes sem mexer nos componentes.
 */

export const SITE = {
  brand: "Rob's Birthday Wishlist",
  footerBrand: "arrob’s Birthday Wishlist",
  footerTagline: "Feito de blocos, sonhos e carinho.",
};

export const HERO = {
  titleLine1: "Rob’s Birthday",
  titleLine2: "Wishlist",
};

export const GROVE = {
  label: "O BOSQUE",
  index: "01",
  headingBefore: "Tem um pouquinho de mim em cada ",
  headingAccent: "bloco.",
  body: [
    "Muita gente me perguntou o que eu queria ganhar — e a verdade é que nem eu sei direito. Então juntei aqui algumas ideias, só para ajudar.",
    "Não precisa ser nada caro, e também não é obrigatório. Mas, se puder, deixa pelo menos uma cartinha lá embaixo: é o que eu mais vou gostar de receber.",
  ],
  galleryTitle: "Momentos da Rob",
};

/** Bolo de aniversário (aparece antes de "Momentos da Rob"). */
export const CAKE = {
  aria: "Bolo de aniversário de três andares com velinhas e o número 22",
  eyebrow: "22 years old",
  title: "Vinte e dois verões.",
  /** 22 anos (31/12/2004 → 31/12/2026) são 8.035 noites: uma lua no céu por noite. */
  line: "o equivalente a 8.035 luas, uma no céu por noite",
};

export const GIFTS = {
  index: "02",
  label: "A FLORESTA DOS PRESENTES",
  headingBefore: "Pequenos desejos. ",
  headingAccent: "Grandes sorrisos.",
  subtitle: "Coisinhas que eu adoraria encontrar pelo caminho do meu aniversário.",
  searchPlaceholder: "Encontre um desejo…",
  cardCta: "Descobrir este desejo",
  buy: "Comprar este presente",
  bought: "Já comprei",
  noLink: "Este desejo é uma ideia, sem loja certa: escolha onde preferir.",
  statusAvailable: "Disponível",
  categoryNotes: {
    todos: "Tudo junto: ideias de todos os tamanhos. Escolha o que tiver mais a ver com você.",
    livros: "Eu amo ler — romantasia, terror e tudo que tiver capa bonita. Estes são os que estão na minha lista (sempre o livro físico).",
    meias: "Sou fanática por meias divertidas. Quanto mais personagem, melhor.",
    tecnologia: "Coisinhas que, se eu ganhasse, eu ficaria muito feliz.",
    estilo: "Meu estilo é mais dark: preto, vinho e prata. As fotos são referências do que eu gosto, e o botão abre a busca na Shein. Blusas: tamanho P.",
    experiencias: "Não sabe o que dar? Aqui vão dicas. Não precisa ser exatamente isso: é só uma ideia do que eu gostaria.",
  },
  farAwayTitle: "Está longe e quer me presentear?",
  farAwayBody: "Fala comigo que eu te passo o endereço para entrega e combino tudo com você.",
  afterBought: "Deixar uma cartinha para a Rob",
  statusTaken: "Presente escolhido",
  photoSoon: "FOTO EM BREVE",
  perPage: 12,
};

export const GARDEN = {
  index: "03",
  label: "O JARDIM DE RECADOS",
  heading: "Deixe um recado no jardim.",
  subtitle:
    "Escreva uma mensagem de aniversário. Ela fica só para mim — como uma cartinha fechada.",
  cta: "Deixar uma mensagem",
  namePlaceholder: "Seu nome (opcional)",
  bodyPlaceholder: "Escreva algo bonito…",
  send: "Enviar cartinha",
  sending: "Enviando…",
  success: "Sua cartinha foi plantada no jardim. Obrigada! 🌸",
  privacyNote:
    "Ninguém além de mim consegue ler as mensagens. Pode escrever à vontade.",
  lettersTitle: "Cartinhas plantadas no jardim",
  growthHint: "Quanto mais cartinhas, mais o jardim floresce sob a lua.",
  lettersEmpty: "Ainda não há cartinhas. A primeira pode ser a sua.",
  letterSealed: "Cartinha fechada — só a Rob pode abrir.",
};

export const PIX = {
  index: "04",
  label: "UM CARINHO EM FORMA DE PIX",
  heading: "Se quiser, um carinho em Pix.",
  subtitle:
    "Totalmente opcional. Se preferir presentear assim, a chave está logo abaixo.",
  /** Chave Pix (celular) e banco. Aparece no site para quem quiser copiar. */
  key: "81992747418",
  keyLabel: "Chave Pix (celular)",
  bank: "Nubank",
  /**
   * "Pix copia e cola" e QR Code gerados para a chave acima. Se a chave mudar,
   * os dois precisam ser gerados de novo (o QR fica em /public/assets/pix).
   */
  payload: "00020126360014br.gov.bcb.pix0114+55819927474185204000053039865802BR5903ROB6006BRASIL62070503***6304325E",
  qr: "/assets/pix/qrcode-pix.svg",
  qrAlt: "QR Code do Pix da Rob",
  qrHint: "Aponte a câmera do app do banco",
  copy: "Copiar chave Pix",
  copied: "Chave copiada! 💗",
  copyPayload: "Copiar Pix copia e cola",
  copiedPayload: "Código copiado! 💗",
  confirmNote: "Confirme o nome do recebedor no seu banco antes de enviar.",
  letterNudge: "Mandou um Pix? Deixa uma cartinha para eu saber de quem veio o carinho.",
  letterCta: "Escrever uma cartinha",
};

export const LANTERN = {
  index: "05",
  label: "A ÚLTIMA LANTERNA",
  heading: "Obrigada por fazer parte do meu pequeno mundo.",
  body:
    "Cada presente, cada recado e cada visita vira uma luzinha aqui dentro. " +
    "Você acabou de acender mais uma.",
  signature: "Com carinho, Rob",
  backToStart: "Voltar ao começo",
};
