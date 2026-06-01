import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: true,
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "~features": path.resolve(__dirname, "src/features"),
      "~libs": path.resolve(__dirname, "src/libs"),
      "~components": path.resolve(__dirname, "src/components"),
    },
  },
});
