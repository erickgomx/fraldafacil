/**
 * 🎨 Sistema de Design e Temas (Tailwind CSS Configuration)
 *
 * Configuração visual do Fralda Online:
 * - Paleta Nuvem & Enxoval: tons pastel infantis suaves e harmoniosos (Cream luminoso, Azul Céu, Rosa Suave, Coral Pêssego, Amarelo Sol e Menta)
 * - Tipografia Editorial: tipografia com serifa clássica (Newsreader / Playfair / Georgia) e sans-serif limpa
 * - Suporte a Modo Escuro comutável via classe `.dark` no elemento raiz
 * - Animações orgânicas: float, shimmer, pulse-slow para celebrações e feedback
 */
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Fraunces", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["var(--font-sans)", "Plus Jakarta Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        hand: ["var(--font-hand)", "Caveat", "cursive"],
      },
      colors: {
        cream: {
          50: "#FFFDFB",
          100: "#FBF6F1",
          200: "#F3EAE1",
          300: "#E8DDD1",
        },
        charcoal: {
          900: "#2B2630",
          800: "#3D3644",
          700: "#524B5A",
          600: "#675F70",
          500: "#827A8B",
          400: "#A69FAE",
        },
        dusty: {
          blue: "#5B9BD5",
          "blue-light": "#EAF4FC",
          rose: "#E07A9A",
          "rose-light": "#FDF0F4",
        },
        butter: {
          light: "#FEF8E3",
          DEFAULT: "#F5D06B",
        },
        sage: {
          light: "#E8F7F0",
          DEFAULT: "#5BB38E",
        },
        terracotta: {
          DEFAULT: "#E87A64",
          dark: "#D6634D",
          light: "#FFF1ED",
        },
        warm: {
          border: "#EAE0D6",
          muted: "#827A8B",
          surface: "#FEFAF6",
        },
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shimmer: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "60%, 100%": { transform: "translateX(260%) skewX(-20deg)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.55" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(18px,-14px,0) scale(1.06)" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "progress-fill": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out both",
        shimmer: "shimmer 4.5s cubic-bezier(0.4,0,0.2,1) infinite",
        "spin-slow": "spin-slow 7s linear infinite",
        float: "float 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.22,1,0.36,1) infinite",
        drift: "drift 14s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "progress-fill": "progress-fill 1s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(43, 38, 48, 0.04), 0 1px 2px -1px rgba(43, 38, 48, 0.04)",
        card: "0 4px 12px -2px rgba(43, 38, 48, 0.05), 0 2px 6px -2px rgba(43, 38, 48, 0.03)",
        elevated: "0 12px 24px -4px rgba(43, 38, 48, 0.08), 0 4px 8px -2px rgba(43, 38, 48, 0.03)",
        lift: "0 22px 40px -12px rgba(43, 38, 48, 0.18), 0 8px 16px -8px rgba(43, 38, 48, 0.08)",
        featured: "0 30px 60px -18px rgba(43, 38, 48, 0.45), 0 12px 24px -12px rgba(232, 122, 100, 0.32)",
      },
    },
  },
  plugins: [],
};
export default config;
