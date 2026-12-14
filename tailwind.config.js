/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        pop: {
          "0%": { transform: "scale(.6)", opacity: "0" },
          "60%": { transform: "scale(1.08)", opacity: "1" },
          "100%": { transform: "scale(1)" },
        },
        rise: {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        burst: {
          "0%": { transform: "translate(0,0) scale(1)", opacity: "1" },
          "100%": { transform: "translate(var(--dx), var(--dy)) scale(.4)", opacity: "0" },
        },
        glow: {
          "0%,100%": { boxShadow: "0 0 0 0 var(--glow)" },
          "50%": { boxShadow: "0 0 40px 6px var(--glow)" },
        },
      },
      animation: {
        pop: "pop .5s cubic-bezier(.2,.9,.3,1.2) both",
        rise: "rise .35s ease-out both",
        burst: "burst 1s ease-out forwards",
        glow: "glow 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
