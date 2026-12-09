import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss({ optimize: false })],
  build: {
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
    cssTarget: ["chrome87", "edge88", "firefox90", "safari14", "ios14"],
  },
  css: {
    lightningcss: {
      errorRecovery: true,
    },
  },
});
