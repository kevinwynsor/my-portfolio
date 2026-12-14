import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

// Values for night and day are in app/globals.css.
const color = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: color("page"),
        card: color("card"),
        ink: color("ink"),
        body: color("body"),
        muted: color("muted"),
        accent: color("accent"),
        line: color("line"),
        tag: color("tag"),
        taghover: color("taghover"),
        tagline: color("tagline"),
        glow: color("glow"),
        trace: color("trace"),
        star: color("star"),
        sunbird: color("sunbird"),
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-dm-serif)", "Georgia", "serif"],
      },
      borderRadius: {
        "2xl": "18px",
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => addVariant("day", '[data-theme="day"] &')),
  ],
};
export default config;
