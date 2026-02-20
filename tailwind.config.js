/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        amethyst: {
          lightest: "#F2EAF7",
          light: "#C59DD9",
          mid: "#7A3F91",
          dark: "#2B0D3E",
        },
      },
      keyframes: {
        slideUpPage: {
          "0%":   { transform: "translateY(100vh)", opacity: "0" },
          "100%": { transform: "translateY(0)",     opacity: "1" },
        },
        barSlideUp: {
          "0%":   { transform: "translateY(80px)", opacity: "0" },
          "100%": { transform: "translateY(0)",    opacity: "1" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        waveFloat: {
          "0%,100%": { transform: "translateX(0) scaleY(1)" },
          "50%":     { transform: "translateX(-20px) scaleY(1.05)" },
        },
        shimmer: {
          "0%":   { left: "-100%" },
          "100%": { left: "200%" },
        },
        boxAppear: {
          "0%":   { opacity: "0", transform: "translateY(40px) scale(.95)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        pulseRed: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(239,68,68,0.5)" },
          "50%":     { boxShadow: "0 0 0 10px rgba(239,68,68,0)" },
        },
      },
      animation: {
        slideUpPage:  "slideUpPage .9s cubic-bezier(.16,1,.3,1) both",
        barSlideUp:   "barSlideUp .85s .3s cubic-bezier(.16,1,.3,1) both",
        fadeUp:       "fadeUp .6s .1s both",
        waveFloat:    "waveFloat 8s ease-in-out infinite",
        shimmer:      "shimmer 2s linear infinite",
        boxAppear1:   "boxAppear .6s .1s cubic-bezier(.16,1,.3,1) both",
        boxAppear2:   "boxAppear .6s .25s cubic-bezier(.16,1,.3,1) both",
        boxAppear3:   "boxAppear .6s .4s cubic-bezier(.16,1,.3,1) both",
        pulseRed:     "pulseRed 1.5s ease-in-out infinite",
      },
    },
  },
  
  plugins: [],
};