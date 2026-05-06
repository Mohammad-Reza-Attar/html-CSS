// tailwind.config.js
module.exports = {
  darkMode: "class", // این خط خیلی مهم است!
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
      },
    },
  },
  plugins: [],
};
