import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "index.js",
      name: "vex.js",
      fileName: "vex",
      formats: ["es", "umd"],
      outDir: "dist",
    },
  },
  server: {
    port: 5173,
  },
});
