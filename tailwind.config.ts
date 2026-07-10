import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Psychological palette — warm, grounded, hopeful.
        ivory: {
          DEFAULT: "#F7F1E4", // Warm Ivory — openness, calm
          50: "#FFFDF9",
          100: "#F7F1E4",
          200: "#EFE4CC",
        },
        sand: {
          DEFAULT: "#DCC79B", // Sand — the land, patience
          50: "#F0E5CE",
          100: "#DCC79B",
          200: "#C4A876",
        },
        earth: {
          DEFAULT: "#7A4E2B", // Earth — roots, labor, home
          50: "#A97D51",
          100: "#7A4E2B",
          200: "#5A3820",
        },
        forest: {
          DEFAULT: "#1F3D2B", // Forest Green — growth, service, trust
          50: "#2F5A3E",
          100: "#1F3D2B",
          200: "#132A1C",
          300: "#0C1E14",
        },
        navy: {
          DEFAULT: "#0A1B2A", // Deep Navy — night, reflection, depth
          50: "#132C42",
          100: "#0A1B2A",
          200: "#050F18",
        },
        golden: {
          DEFAULT: "#E08A2E", // Golden Hour Orange — hope, energy, dawn
          50: "#F5B266",
          100: "#E08A2E",
          200: "#B96A1B",
        },
        soft: {
          DEFAULT: "#FBFAF7", // Soft White — clarity
        },
        charcoal: {
          DEFAULT: "#181614", // Charcoal — gravity, contrast
          light: "#2A2622",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      fontSize: {
        "fluid-hero": "clamp(2.75rem, 8vw, 8rem)",
        "fluid-h1": "clamp(2.25rem, 6vw, 5.5rem)",
        "fluid-h2": "clamp(1.75rem, 4vw, 3.5rem)",
        "fluid-body": "clamp(1rem, 1.4vw, 1.25rem)",
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
        silk: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "grain": "grain 8s steps(10) infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "twinkle": "twinkle 4s ease-in-out infinite",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "30%": { transform: "translate(3%, 2%)" },
          "50%": { transform: "translate(-3%, 1%)" },
          "70%": { transform: "translate(2%, -2%)" },
          "90%": { transform: "translate(-1%, 3%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
