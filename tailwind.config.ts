import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#CCFF66", // main color
          black: "#000000",
          gray: "#F3F3F3",
          bgGray: "#AAAAAA",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"], // default UI font
        poppins: ["var(--font-poppins)"],
        noto: ["var(--font-noto)"],
        logo: ["var(--font-pondar)"],
      },
    },
  },
  plugins: [],
};

export default config;