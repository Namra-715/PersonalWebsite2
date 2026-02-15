/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'],
        league: ['"League Gothic"', 'sans-serif'],
        serif: ["Instrument Serif", "serif"],
        mono: ["Space Mono", "Courier New", "monospace"],
      },
      colors: {
        brand: {
          dark: "#0a0a0a",
          surface: "#0d0d0d", // Darker surface for better contrast
          accent: "#2C5A9E", // More refined Metallic Cobalt
          red: "#B02A2A",    // Radiant Metallic Red
          silver: "#c0c0c0",
          gold: "#C5A059",
          border: "rgba(255,255,255,0.1)",
          white: "#ffffff",
        },
        gray: {
          50: "#18181b",
          100: "#27272a",
          200: "#3f3f46",
          300: "#52525b",
          400: "#a1a1aa", // Much brighter Zinc
          500: "#d4d4d8", // Brightened
          600: "#e4e4e7", // Brightened
          700: "#f4f4f5",
          800: "#fafafa",
          900: "#ffffff",
        }
      },
      fontSize: {
        "display-2xl": ["clamp(3rem, 8vw, 6.5rem)", { lineHeight: "1", letterSpacing: "-0.04em" }],
        "display-xl": ["clamp(2.5rem, 6vw, 4.5rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "body-xl": ["clamp(1.125rem, 1.8vw, 1.5rem)", { lineHeight: "1.5" }],
      },
      backgroundImage: {
        "noise": "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')",
      },
      boxShadow: {
        "premium-lg": "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
    },
  },
  plugins: [],
}
