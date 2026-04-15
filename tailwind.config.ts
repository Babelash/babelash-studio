import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1a1a",
        ivory: "#f5f0eb",
        gold: "#c9a96e",
        concrete: "#9e9e9e",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: { widest2: "0.25em" },
      animation: {
        marquee: "marquee 40s linear infinite",
        "fade-in": "fade-in 1s ease-out both",
        "slide-up": "slide-up 0.8s cubic-bezier(0.16,1,0.3,1) both",
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        "fade-in": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        "slide-up": { "0%": { opacity: "0", transform: "translateY(40px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
} satisfies Config;