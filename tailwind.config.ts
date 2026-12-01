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
        'brand-brown': '#3E1F0A',
        'brand-orange': '#C4521A',
        'brand-gold': '#C8A84B',
        'brand-cream': '#FDF6EC',
        'brand-dark': '#0D0805',
      },
    },
  },
  plugins: [],
};
export default config;
