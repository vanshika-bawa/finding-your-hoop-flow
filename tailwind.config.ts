import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        heading: ["Outfit", "Inter", "sans-serif"],
      },
      colors: {
        background: "#0f0f0f", // pure black base
        foreground: "#ffffff", // crisp white text
        primary: {
          DEFAULT: "#ff6b6b", // Berlin red/coral
          foreground: "#000000",
        },
        secondary: {
          DEFAULT: "#4ecdc4", // Berlin teal
          foreground: "#000000",
        },
        accent: {
          DEFAULT: "#ffe66d", // Berlin yellow
          foreground: "#000000",
        },
        muted: {
          DEFAULT: "#2a2a2a", // dark gray
          foreground: "#a0a0a0",
        },
        // Berlin-specific colors
        berlin: {
          red: "#ff6b6b",
          teal: "#4ecdc4", 
          yellow: "#ffe66d",
          purple: "#a8e6cf",
          orange: "#ff8a80",
        },
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #ffe66d 100%)",
       },
      boxShadow: {
        neonRed: "0 0 25px rgba(255,107,107,0.8)",
        neonTeal: "0 0 25px rgba(78,205,196,0.8)",
        neonYellow: "0 0 25px rgba(255,230,109,0.8)",
        berlinGlow: "0 0 30px rgba(255,107,107,0.6), 0 0 60px rgba(78,205,196,0.4)",
        soft: "0 8px 30px rgba(0,0,0,0.25)",
      },
      borderRadius: {
        squircle: "30% / 30%",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseNeon: {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.9", filter: "brightness(1.3)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "pulse-neon": "pulseNeon 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
