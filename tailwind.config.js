/** Configuración de Tailwind CSS (v3). Tras cambiar clases: npm run build */
module.exports = {
  content: ["./index.html", "./main.js"],
  theme: {
    extend: {
      colors: {
        background: "#0f141e", // Fondo principal
        surface: "#1e293b", // Tarjetas y ventanas
        primary: "#4aa3ff", // Azul para textos, iconos y bordes
        accion: { DEFAULT: "#1668c9", hover: "#1257a8" }, // Botones con texto blanco
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
};
