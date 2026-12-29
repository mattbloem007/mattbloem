/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  corePlugins: {
    // Use the design-system .container defined in src/styles/globals.css.
    container: false,
  },
  theme: {
    extend: {
      colors: {
        paper: "var(--bg)",
        card: "var(--card)",
        ink: "var(--text)",
        red: "var(--red)",
        accent: "var(--accent)",
        muted: "var(--muted)",
        hair: "var(--hair)",
        yellow: "var(--yellow)",
      },
      fontFamily: {
        sans: ['"Archivo Variable"', '"Archivo"', "system-ui", "sans-serif"],
        display: ['"Archivo Variable"', '"Archivo"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "22px",
        "2xl": "28px",
        "3xl": "32px",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.55s cubic-bezier(0.22, 0.61, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
