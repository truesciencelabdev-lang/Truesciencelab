import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        trl: {
          black: "#111518",
          navy: "#0A1930",
          charcoal: "#121917",
          teal: "#2EE6B8",
          tealDark: "#0F3D33",
          tealSoft: "#E3FBF4",
          sky: "#CBE5FC",
          lavender: "#E8E5FF",
          muted: "#55606E",
          silver: "#C9CED2",
          cream: "#F6F5F1",
        },
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      fontFamily: {
        display: ["var(--font-home-display)", "Georgia", "serif"],
        ui: ["var(--font-home-body)", "system-ui", "sans-serif"],
        sans: ["var(--font-home-body)", "system-ui", "sans-serif"],
        inter: ["var(--font-home-body)", "system-ui", "sans-serif"],
        opensans: ["var(--font-home-body)", "system-ui", "sans-serif"],
        futuristic: ["var(--font-home-body)", "system-ui", "sans-serif"],
        michroma: ["var(--font-home-body)", "system-ui", "sans-serif"],
        caviar: ["var(--font-home-body)", "system-ui", "sans-serif"],
        cormorant: ["var(--font-home-display)", "Georgia", "serif"],
        butler: ["var(--font-home-display)", "Georgia", "serif"],
        serif: ["var(--font-home-display)", "Georgia", "serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
