import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        linen: "#f1e9dd",
        carbon: "#1e1e1e",
        cherry: "#5a000b",
        camel: "#b89b72",
        rose: "#915f66",
        amaranth: "#7a1c2e",
        silver: "#a8a2e9",
        parchment: "#f6efe5"
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        structural: ["var(--font-satoshi)", "Inter", "Arial", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "Arial", "sans-serif"]
      },
      boxShadow: {
        archival: "0 4px 24px rgba(0, 0, 0, 0.04)"
      },
      borderRadius: {
        archival: "20px"
      }
    }
  },
  plugins: []
};

export default config;
