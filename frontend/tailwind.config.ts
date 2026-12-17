import type { Config } from "tailwindcss";

// 品牌色取自「論文精讀」頁：橘 #ff7a3d、深藍紫 #17142a、藍 #1f49d8、淡紫灰 #f3f1f8
// 直接覆寫 slate／blue／orange 三組色階，讓舊頁面的 class 不用逐一改也會換成新配色
const ink = {
  50: "#f8f7fb",
  100: "#f3f1f8",
  200: "#e2dfeb",
  300: "#c9c4d8",
  400: "#9a94b0",
  500: "#77728c",
  600: "#4a4660",
  700: "#36324a",
  800: "#2e2a3d",
  900: "#1e1b29",
  950: "#14121c",
};

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: ink,
        gray: ink,
        stone: ink,
        blue: {
          50: "#eef2ff",
          100: "#dde5fe",
          200: "#bccbfc",
          300: "#8aa4ff",
          400: "#5f80ee",
          500: "#3a5fe3",
          600: "#1f49d8",
          700: "#1a3cb3",
          800: "#19348f",
          900: "#1a2f70",
          950: "#1b2346",
        },
        orange: {
          50: "#fff4ed",
          100: "#ffe6d5",
          200: "#ffc9a8",
          300: "#ffa477",
          400: "#ff7a3d",
          500: "#f4621f",
          600: "#d94b12",
          700: "#b8460f",
          800: "#8f3112",
          900: "#3d220f",
          950: "#1a0d05",
        },
        amber: {
          50: "#fff4ed",
          100: "#ffe6d5",
          200: "#ffc9a8",
          300: "#ffa477",
          400: "#ff7a3d",
          500: "#f4621f",
          600: "#d94b12",
          700: "#b8460f",
          800: "#8f3112",
          900: "#3d220f",
        },
        ink: { DEFAULT: "#17142a", soft: "#4a4660", zone: "#f3f1f8" },
        hot: { DEFAULT: "#ff7a3d", text: "#b8460f" },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-noto-tc)",
          '"Noto Sans TC"',
          "system-ui",
          "-apple-system",
          '"Segoe UI"',
          "sans-serif",
        ],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
