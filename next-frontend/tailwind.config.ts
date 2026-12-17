import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        default: "#242526",
        main: "#ffcd00",
        contrast: "#ffffff",
        primary: "#242526",
        secondary: "#9ca3af",
        error: "#dc2626",
        success: "#16a34a",
      },
    },
  },
  plugins: [],
} satisfies Config;
