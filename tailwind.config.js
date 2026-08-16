/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#20252B",
          2: "#2A2F35",
          3: "#343A41",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          2: "#F4F1EE",
        },
        gold: {
          DEFAULT: "#E8654F",
          bright: "#F5836A",
        },
        teal: "#3A3F45",
        signal: "#C97B5A",
        ash: "#6E6A63",
        mist: "#AFAAA0",
        inktext: {
          DEFAULT: "#20252B",
          soft: "#5B5F63",
        },
        cream: "#FAFAF8",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["IBM Plex Sans", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["IBM Plex Mono", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: {
        container: "1200px",
      },
      transitionTimingFunction: {
        loom: "cubic-bezier(.22,.61,.36,1)",
      },
    },
  },
  plugins: [],
};
