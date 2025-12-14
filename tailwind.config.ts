import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 20px 80px rgba(0,0,0,0.35)",
      }
    },
  },
  plugins: [],
} satisfies Config;
