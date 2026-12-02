import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cream paper tones
        cream: {
          50: "#FDF9F3",
          100: "#F7EFE3",
          200: "#EFE1CC",
          300: "#E2CCAB",
          400: "#CFAF85",
        },
        // Roasted brown ink tones
        bark: {
          400: "#9A7B66",
          500: "#7A5A45",
          600: "#5E4231",
          700: "#463022",
          800: "#2F1F16",
          900: "#22160F",
          950: "#170E09",
        },
        // Oxblood red (matches the logo #991b1b)
        ember: {
          300: "#E08A7C",
          400: "#C9503F",
          500: "#B0302A",
          600: "#991B1B",
          700: "#7C1515",
          800: "#5E1010",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        breathe: {
          "0%,100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 22s linear infinite",
        breathe: "breathe 2.4s cubic-bezier(0.16,1,0.3,1) infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
