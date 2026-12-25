/**
 * Fotos pessoais do mural "Momentos da Rob". Para trocar uma foto, substitua o
 * arquivo em /public/assets/photos mantendo o nome. Para acrescentar, salve como
 * lembranca-25.jpeg, 26… e aumente TOTAL_PHOTOS e as posições mais abaixo.
 */
const TOTAL_PHOTOS = 24;
export const GALLERY: string[] = Array.from(
  { length: TOTAL_PHOTOS },
  (_, i) => `/assets/photos/lembranca-${String(i + 1).padStart(2, "0")}.jpeg`
);

/**
 * Enquadramento de cada foto dentro da moldura (object-position do CSS),
 * pelo número da foto. Serve para fotos deitadas, em que a Rob não está no
 * centro. Sem entrada aqui = centralizada.
 */
export const GALLERY_FOCUS: Record<number, string> = {
  12: "50% 60%",
  13: "40% 50%",
  14: "38% 50%",
  15: "82% 50%",
  16: "100% 50%",
  17: "50% 70%",
  18: "38% 50%",
  19: "50% 75%",
  20: "50% 70%",
  21: "50% 40%",
  22: "45% 50%",
  23: "45% 55%",
  24: "50% 45%",
};

export interface MuralLayout {
  /** Tamanho do "palco" de referência; tudo abaixo é medido nele. */
  width: number;
  height: number;
  /** Fios dourados: posição x e até onde descem. */
  threads: { x: number; length: number }[];
  /** Fotos: centro (cx, cy), tamanho do papel (w, h) e rotação em graus. */
  photos: { cx: number; cy: number; w: number; h: number; rotate: number }[];
}

/** Posição x dos quatro fios (Figma, "Fios e fotos suspensas", palco de 1080). */
const THREAD_X = [140, 405, 664, 916];
const threads = (lengths: number[]) => THREAD_X.map((x, i) => ({ x, length: lengths[i] }));

/** As oito primeiras fotos, nas medidas do Figma. */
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

/** Telas bem largas: como no Figma, algumas fotos flutuam fora do palco, nas laterais. */
export const MURAL_WIDE: MuralLayout = {
  width: 1080,
  height: 1800,
  threads: threads([1722, 1700, 1750, 1728]),
  photos: [
    ...FIGMA_PHOTOS,
    { cx: -122, cy: 329, w: 208, h: 222, rotate: -7 },
    { cx: 1191, cy: 325, w: 211, h: 234, rotate: 7 },
    { cx: 664, cy: 820, w: 200, h: 222, rotate: -4 },
    { cx: 150, cy: 810, w: 198, h: 222, rotate: -6 },
    { cx: 410, cy: 910, w: 190, h: 220, rotate: 6 },
    { cx: 916, cy: 955, w: 194, h: 216, rotate: 7 },
    { cx: -122, cy: 1010, w: 206, h: 224, rotate: 6 },
    { cx: 1191, cy: 1000, w: 208, h: 230, rotate: -6 },
    { cx: 146, cy: 1140, w: 194, h: 218, rotate: 7 },
    { cx: 398, cy: 1240, w: 190, h: 222, rotate: -7 },
    { cx: 668, cy: 1150, w: 204, h: 224, rotate: 5 },
    { cx: 920, cy: 1285, w: 188, h: 214, rotate: -6 },
    { cx: 156, cy: 1470, w: 190, h: 216, rotate: -5 },
    { cx: 412, cy: 1570, w: 196, h: 220, rotate: 6 },
    { cx: 656, cy: 1480, w: 200, h: 226, rotate: -7 },
    { cx: 906, cy: 1615, w: 192, h: 216, rotate: 7 },
  ],
};

/** Desktop comum: as 24 fotos ficam dentro do palco, seis por fio. */
export const MURAL_DESKTOP: MuralLayout = {
  width: 1080,
  height: 2090,
  threads: threads([2012, 1994, 2040, 2014]),
  photos: [
    ...FIGMA_PHOTOS,
    { cx: 150, cy: 820, w: 198, h: 222, rotate: -6 },
    { cx: 908, cy: 925, w: 196, h: 220, rotate: 6 },
    { cx: 655, cy: 800, w: 200, h: 222, rotate: -4 },
    { cx: 410, cy: 910, w: 190, h: 220, rotate: 6 },
    { cx: 146, cy: 1150, w: 194, h: 218, rotate: 7 },
    { cx: 398, cy: 1240, w: 190, h: 222, rotate: -7 },
    { cx: 668, cy: 1130, w: 204, h: 224, rotate: 5 },
    { cx: 920, cy: 1255, w: 188, h: 214, rotate: -6 },
    { cx: 156, cy: 1480, w: 190, h: 216, rotate: -5 },
    { cx: 412, cy: 1570, w: 196, h: 220, rotate: 6 },
    { cx: 656, cy: 1460, w: 200, h: 226, rotate: -7 },
    { cx: 906, cy: 1585, w: 192, h: 216, rotate: 7 },
    { cx: 148, cy: 1810, w: 198, h: 222, rotate: 6 },
    { cx: 402, cy: 1900, w: 190, h: 216, rotate: -5 },
    { cx: 670, cy: 1790, w: 202, h: 222, rotate: 4 },
    { cx: 922, cy: 1915, w: 190, h: 214, rotate: -7 },
  ],
};

/** Celular: dois fios, fotos alternadas. */
const MOBILE_ROTATE = [-7, 6, -5, 7, 6, -6, 7, -7, -5, 6, -4, 5];
export const MURAL_MOBILE: MuralLayout = {
  width: 400,
  height: 2610,
  threads: [
    { x: 108, length: 2560 },
    { x: 292, length: 2580 },
  ],
  photos: Array.from({ length: TOTAL_PHOTOS }, (_, i) => ({
    cx: i % 2 === 0 ? 108 : 292,
    cy: 120 + Math.floor(i / 2) * 205 + (i % 2 === 0 ? 0 : 96),
    w: 158,
    h: 180,
    rotate: MOBILE_ROTATE[i % MOBILE_ROTATE.length],
  })),
};

/** Foto em destaque na "janela" do bosque. */
export const GROVE_WINDOW_PHOTO = "/assets/photos/rob-jardim-lua.jpg";

/** Mundo do Minecraft atrás do agradecimento final ("A última lanterna"). */
export const SCENERY_END = "/assets/scenery/mundo-minecraft.jpg";

/** Paisagem do poster do hero. */
export const SCENERY = "/assets/scenery/bosque-cerejeiras.jpg";
