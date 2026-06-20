import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: { port: 1420, strictPort: true },
  envPrefix: ["VITE_", "TAURI_"],
  build: {
    target: "es2022",
    minify: !process.env.TAURI_DEBUG ? "esbuild" : false,
    sourcemap: !!process.env.TAURI_DEBUG,
  },
  resolve: {
    alias: {
      "@flowday/parser": path.resolve(__dirname, "../../packages/parser/src/browser.ts"),
      "@flowday/core": path.resolve(__dirname, "../../packages/core/src/browser.ts"),
      "@flowday/ui-tokens": path.resolve(__dirname, "../../packages/ui-tokens/src/index.ts"),
    },
  },
});
