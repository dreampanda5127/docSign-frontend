/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: (theme) => ({
        "hero-bg-1": "url('../../assets/logo/logo.png')",
        "hero-bg-2": "url('../../assets/logo/logo.png')",
      }),

      colors: {
        primary: "#0094B4",
        bg_slate: "#F2F2F2",
        /* black */
        "black_c-400": "#171717",
        "black_c-500": "#001F34",
        "black_c-600": "#09133f",
        /* slate */
        "slate_c-400": "#adaeb1",
        "slate_c-500": "#2f313f",
        secondary: "#FF6900",

        "yellow_c-500": "#FFE600",

        "white_c-500": "#F5F5F1",

        gray_text: "  #656565 ",
        /* red */
        "red_c-500": "#FF4343",
        /* gray */
        "gray_c-500": "  #707070 ",
        /* Green */
        "green_c-500": "#19E9AA",
        /* blue */
        "blue_c-500": "#2697FF",
        /* paste */
        "paste_c-600": "#01A0CC",
        "paste_c-500": "#73B7D3",
        "paste_c-200": "#1272A9",
        "paste_c-100": "#E3F5FF",
      },
    },
  },
  plugins: [],
};
