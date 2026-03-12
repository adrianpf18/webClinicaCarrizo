// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Configuración unificada de Astro para webClinicaCarrizo.
// Tailwind CSS se integra vía plugin de Vite.
export default defineConfig({
  srcDir: "src",
  vite: {
    plugins: [tailwindcss()],
  },
});