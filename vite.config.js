import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep CRA's output folder so the existing Vercel project settings still work
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
  },
});
