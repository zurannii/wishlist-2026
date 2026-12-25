/**
 * Fotos pessoais do mural "Momentos da Rob". Para trocar uma foto, substitua o
 * arquivo em /public/assets/photos mantendo o nome.
 */
export const GALLERY: string[] = Array.from(
  { length: 11 },
  (_, i) => `/assets/photos/lembranca-${String(i + 1).padStart(2, "0")}.jpeg`
);

export interface MuralLayout {
  /** Tamanho do "palco" de referência; tudo abaixo é medido nele. */
  width: number;
  height: number;
  /** Fios dourados: posição x e até onde descem. */
  threads: { x: number; length: number }[];
  /** Fotos: centro (cx, cy), tamanho do papel (w, h) e rotação em graus. */
  photos: { cx: number; cy: number; w: number; h: number; rotate: number }[];
}

/** Medidas do Figma ("Fios e fotos suspensas", palco 1080 × 1090). */
const FIGMA_THREADS = [
  { x: 140, length: 1012 },
  { x: 405, length: 990 },
  { x: 664, length: 1040 },
  { x: 916, length: 1010 },
];
const FIGMA_PHOTOS = [
  { cx: 152, cy: 152, w: 188, h: 216, rotate: -8 },
  { cx: 391, cy: 252, w: 190, h: 225, rotate: 7 },
  { cx: 673, cy: 122, w: 206, h: 212, rotate: -5 },
  { cx: 903, cy: 300, w: 180, h: 210, rotate: 8 },
  { cx: 154, cy: 480, w: 197, h: 220, rotate: 7 },
  { cx: 416, cy: 580, w: 190, h: 216, rotate: -6 },
  { cx: 651, cy: 468, w: 206, h: 230, rotate: 7 },
  { cx: 926, cy: 627, w: 194, h: 215, rotate: -7 },
];

/** Telas bem largas: como no Figma, duas fotos flutuam fora do palco, nas laterais. */
export const MURAL_WIDE: MuralLayout = {
  width: 1080,
  height: 1090,
  threads: FIGMA_THREADS,
  photos: [
    ...FIGMA_PHOTOS,
    { cx: -122, cy: 329, w: 208, h: 222, rotate: -7 },
    { cx: 1191, cy: 325, w: 211, h: 234, rotate: 7 },
    { cx: 664, cy: 820, w: 200, h: 222, rotate: -4 },
  ],
};

/** Desktop comum: as 11 fotos ficam dentro do palco. */
export const MURAL_DESKTOP: MuralLayout = {
  width: 1080,
  height: 1090,
  threads: FIGMA_THREADS,
  photos: [
    ...FIGMA_PHOTOS,
    { cx: 150, cy: 820, w: 198, h: 222, rotate: -6 },
    { cx: 908, cy: 925, w: 196, h: 220, rotate: 6 },
    { cx: 655, cy: 800, w: 200, h: 222, rotate: -4 },
  ],
};

/** Celular: dois fios, fotos alternadas. */
export const MURAL_MOBILE: MuralLayout = {
  width: 400,
  height: 1290,
  threads: [
    { x: 108, length: 1250 },
    { x: 292, length: 1265 },
  ],
  photos: Array.from({ length: 11 }, (_, i) => ({
    cx: i % 2 === 0 ? 108 : 292,
    cy: 120 + Math.floor(i / 2) * 205 + (i % 2 === 0 ? 0 : 96),
    w: 158,
    h: 180,
    rotate: [-7, 6, -5, 7, 6, -6, 7, -7, -5, 6, -4][i],
  })),
};

/** Foto em destaque na "janela" do bosque. */
export const GROVE_WINDOW_PHOTO = "/assets/photos/rob-jardim-lua.jpg";

/** Mundo do Minecraft atrás do agradecimento final ("A última lanterna"). */
export const SCENERY_END = "/assets/scenery/mundo-minecraft.jpg";

/** Paisagem do poster do hero. */
export const SCENERY = "/assets/scenery/bosque-cerejeiras.jpg";
