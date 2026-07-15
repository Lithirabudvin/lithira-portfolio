/** @type {import('tailwindcss').Config} */

// Lets `bg-teal/40`, `border-base/85`, etc. work while the underlying color
// comes from a CSS variable that can be swapped per section (light vs dark).
function withOpacity(varName) {
  return ({ opacityValue }) =>
    opacityValue !== undefined
      ? `rgb(var(${varName}) / ${opacityValue})`
      : `rgb(var(${varName}))`;
}

module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "surface" = page/card surfaces, "teal" = brand green accent (kept
        // the token name for continuity even though the theme is green, not
        // teal), "ink" = text colors. DEFAULT variants are backed by CSS
        // variables (see globals.css) so wrapping any section in the
        // `.tone-dark` class flips backgrounds/text to a black block
        // automatically, without touching component code.
        //
        // NOTE: this token is deliberately NOT named "base" — Tailwind's
        // built-in font-size scale already has a "base" key (text-base =
        // 1rem), and a same-named color key silently generates a second,
        // conflicting `.text-base` rule that can override text color
        // site-wide. "surface" avoids the collision.
        surface: {
          DEFAULT: withOpacity("--surface-rgb"),
          card: "var(--surface-card)",
          card2: "var(--surface-card2)",
          border: "var(--surface-border)",
        },
        teal: {
          DEFAULT: withOpacity("--teal-rgb"),
          bright: "var(--teal-bright)",
          soft: "var(--teal-soft)",
          dim: "var(--teal-dim)",
        },
        ink: {
          DEFAULT: withOpacity("--ink-rgb"),
          dim: "var(--ink-dim)",
          faint: "var(--ink-faint)",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: 0, transform: "translateY(18px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        rise: "rise 0.7s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

