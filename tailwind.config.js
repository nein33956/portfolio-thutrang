/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans:    ['"DM Sans"', '"Segoe UI"', "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#fdf9ec",
          100: "#faefc8",
          200: "#f5dc8e",
          300: "#eec455",
          400: "#e4aa2a",
          500: "#c8901a",
          600: "#a67213",
          700: "#83570d",
          800: "#613f09",
          900: "#3d2805",
          950: "#1f1402",
        },
        noir: {
          DEFAULT: "#0f0e0c",
          soft:    "#1c1a17",
          muted:   "#2e2b25",
          border:  "#3d3930",
        },
        ink: {
          DEFAULT: "#0f0e0c",
          soft:    "#3d3830",
          muted:   "#7a7060",
        },
        champagne: "#f9f5ed",
        ivory:     "#fdfaf4",
        paper:     "#ffffff",
      },
      boxShadow: {
        glow: "0 16px 48px -20px rgba(168,118,19,0.40)",
        card: "0 12px 40px -20px rgba(15,14,12,0.18)",
        soft: "0 6px 24px -12px rgba(15,14,12,0.12)",
        noir: "0 24px 60px -24px rgba(15,14,12,0.50)",
      },
      letterSpacing: {
        luxe: "0.30em",
        airy: "0.18em",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(-10px)" },
        },
      },
      animation: {
        floaty: "floaty 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
