/**
 * 🎨 Sistema de Design e Temas (Tailwind CSS Configuration)
 *
 * Configuração visual do Fralda Online:
 * - Paleta "Algodão Doce & Brinquedo": Cream luminoso, Azul Céu, Rosa Morango, Coral Vivo, Amarelo Sol e Verde Menta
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
          50: "#FFFDF9",
          100: "#FFF8F0",
          200: "#FFEEDD",
          300: "#FFE0C4",
        },
        charcoal: {
          900: "#231F20",
          800: "#332E30",
          700: "#4A4345",
          600: "#5E5659",
          500: "#7E7578",
          400: "#A89FA2",
        },
        dusty: {
          blue: "#2B9EE8",
          "blue-light": "#E0F4FF",
          rose: "#EC4899",
          "rose-light": "#FCE7F3",
        },
        butter: {
          light: "#FEF9C3",
          DEFAULT: "#FACC15",
        },
        sage: {
          light: "#D1FAE5",
          DEFAULT: "#10B981",
        },
        terracotta: {
          DEFAULT: "#FF6B5B",
          dark: "#E85545",
          light: "#FFF0ED",
        },
        warm: {
          border: "#F0E5D8",
          muted: "#7E7578",
          surface: "#FFFBF5",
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
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out both",
        shimmer: "shimmer 4.5s cubic-bezier(0.4,0,0.2,1) infinite",
        "spin-slow": "spin-slow 7s linear infinite",
        float: "float 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.22,1,0.36,1) infinite",
        drift: "drift 14s ease-in-out infinite",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(35, 31, 32, 0.04), 0 1px 2px -1px rgba(35, 31, 32, 0.04)",
        card: "0 4px 12px -2px rgba(35, 31, 32, 0.05), 0 2px 6px -2px rgba(35, 31, 32, 0.03)",
        elevated: "0 12px 24px -4px rgba(35, 31, 32, 0.08), 0 4px 8px -2px rgba(35, 31, 32, 0.03)",
        lift: "0 22px 40px -12px rgba(35, 31, 32, 0.18), 0 8px 16px -8px rgba(35, 31, 32, 0.08)",
        featured: "0 30px 60px -18px rgba(35, 31, 32, 0.45), 0 12px 24px -12px rgba(255, 107, 91, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
