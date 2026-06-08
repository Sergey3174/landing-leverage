import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  server: {
    host: true,
    port: 5173,
    allowedHosts: ["arden-strychnic-pleasingly.ngrok-free.dev", "0.0.0.0"],
    proxy: {
      "/api": {
        target: "http://185.80.234.165:1992",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
