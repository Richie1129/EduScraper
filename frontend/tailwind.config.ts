import type { Config } from "tailwindcss";

// 配色取自 Figma「Color combinations」第 64 組 Cappuccino（官方說明：適合閱讀與生產力類 App）
// 四個原色：奶茶棕 #D6B588、暖灰 #C6C0B9、可可棕 #705E46、深咖啡 #422701
// 直接覆寫 slate／blue／orange 三組色階，舊頁面的 class 不用逐一改也會換成柔和配色
// slate＝暖灰（以 #C6C0B9 為 300）、orange／amber＝奶茶棕（#D6B588 為 400、#422701 為 900）、blue＝可可棕（#705E46 為 600）
const ink = {
  50: "#faf8f5",
  100: "#f3f0ec",
  200: "#e7e2dc",
  300: "#c6c0b9",
  400: "#a29a90",
  500: "#6f665c",
  600: "#5f574e",
  700: "#4a433b",
  800: "#35302a",
  900: "#26221d",
  950: "#1a1714",
};

const latte = {
  50: "#fbf7f1",
  100: "#f5ebdc",
  200: "#ecdcc2",
  300: "#e2c9a4",
  400: "#d6b588",
  500: "#c29b68",
  600: "#a27c4c",
  700: "#7f5f36",
  800: "#5e4421",
  900: "#422701",
  950: "#2b1a03",
};

const cocoa = {
  50: "#f6f3ef",
  100: "#ebe5dd",
  200: "#d8cdc0",
  300: "#bba996",
  400: "#9a8670",
  500: "#84715a",
  600: "#705e46",
  700: "#5c4c38",
  800: "#483b2c",
  900: "#352b20",
  950: "#231c15",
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
        blue: cocoa,
        orange: latte,
        amber: latte,
        ink: { DEFAULT: "#26221d", soft: "#5f574e", zone: "#f3f0ec" },
        hot: { DEFAULT: "#d6b588", text: "#7f5f36" },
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
