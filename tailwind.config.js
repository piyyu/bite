/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "primary": "#E11D48", // Rose-600 (Launch Screen) - unify to this
        "primary-dark": "#BE123C",
        "charcoal": "#0F0F0F",
        "deep-charcoal": "#080808",
        "background-light": "#f8f6f6",
        "background-dark": "#0a0505",
        "surface-dark": "#160b0c",
        "accent": "#FF3B30",
        "white": "#FFFFFF",
        "black": "#000000",
      },
      fontFamily: {
        display: ['System'], // Using System font to mock "Plus Jakarta Sans" feel
        sans: ['System'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        'ios': '20px',
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(0, 0, 0, 0.15)',
        'premium': '0 12px 32px -8px rgba(238, 43, 52, 0.5)',
      }
    },
  },
  plugins: [],
}
