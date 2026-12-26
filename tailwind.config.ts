import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#040D33",
        amberGold: "#FFB100",
        sunsetOrange: "#FF6B00",
        magenta: "#FF007A",
        electricPurple: "#8200D4",
        limeGreen: "#77C500",
        brightBlue: "#0077FF",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta-sans)", "var(--font-noto-malayalam)", "Poppins", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #FFB100 0%, #FF6B00 30%, #FF007A 65%, #8200D4 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
