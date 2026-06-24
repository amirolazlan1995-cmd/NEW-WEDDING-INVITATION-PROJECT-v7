import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#fbf7ef",
        porcelain: "#fffdf8",
        champagne: "#d8bd7f",
        "soft-gold": "#c7a961",
        "warm-beige": "#d9c8ad",
        ink: "#171411",
        "ink-soft": "#4f473d"
      },
      fontFamily: {
        display: ["var(--font-bodoni)", "Bodoni Moda", "ui-serif"],
        luxury: ["var(--font-cormorant)", "Cormorant Garamond", "ui-serif"],
        editorial: ["var(--font-playfair)", "Playfair Display", "ui-serif"],
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"]
      },
      boxShadow: {
        aureate: "0 30px 90px rgba(123, 92, 38, .18)",
        veil: "inset 0 1px rgba(255,255,255,.5), 0 20px 70px rgba(42,32,17,.16)"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        },
        float: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" }
        }
      },
      animation: {
        shimmer: "shimmer 2.8s ease-in-out infinite",
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
