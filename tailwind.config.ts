import type { Config } from "tailwindcss";

/**
 * Tokens extraídos fielmente do Figma (fonte de verdade).
 * Paleta "Minecraft Cherry Blossom" — bosque noturno + rosa de cerejeira.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#07150e", // fundo — bosque noturno
        foreground: "#f3eee4", // texto claro quente
        primary: {
          DEFAULT: "#f3c6d5", // rosa cerejeira
          foreground: "#382030", // texto sobre o rosa
        },
        secondary: "#122118", // verde escuro
        card: "#14231b", // card
        muted: {
          foreground: "#a0a79b", // sage suave
        },
        moss: "#8fbc8a", // musgo (accent / "disponível")
        gold: "#fbc865", // dourado (estrela ✦)
        paper: "#ede0c8", // papel das fotos (polaroid)
        thread: "#b88d59", // fio dourado das fotos
        clip: "#ccab79", // presilha das fotos
        veil: "rgba(1,8,3,0.78)",
        "rose-8": "rgba(243,198,213,0.08)",
        "rose-22": "rgba(243,198,213,0.22)",
        "rose-30": "rgba(243,198,213,0.30)",
        borderline: "rgba(179,195,181,0.15)",
      },
      fontFamily: {
        serif: ["var(--font-lora)", "Lora", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "DM Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        token: "3px",
      },
      boxShadow: {
        "btn-primary": "0px 4px 0px #a07875",
        "live-dot": "0px 0px 9px 0px rgba(143,188,138,0.65)",
        photo: "0px 10px 9.5px rgba(0,0,0,0.36)",
        window: "0px 20px 25px #010803",
      },
      maxWidth: {
        world: "1160px",
      },
      keyframes: {
        fall: {
          "0%": { transform: "translateY(-10vh) translateX(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.9" },
          "100%": { transform: "translateY(110vh) translateX(40px) rotate(320deg)", opacity: "0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%,100%": { opacity: "0.55", filter: "brightness(1)" },
          "50%": { opacity: "1", filter: "brightness(1.35)" },
        },
        shimmer: {
          "0%,100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 4s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
