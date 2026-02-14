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
        primary: {
          DEFAULT: "#820AD1",
          light: "#9D3FE8",
          dark: "#6A08B0",
        },
        secondary: {
          DEFAULT: "#F5F5F5",
          light: "#FFFFFF",
          dark: "#E0E0E0",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #820AD1 0%, #C724E8 100%)",
        "gradient-hero": "linear-gradient(135deg, #820AD1 0%, #9D3FE8 50%, #C724E8 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
