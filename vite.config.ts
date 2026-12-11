import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { rmSync } from "node:fs";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  base: process.env.VITE_BASE_PATH || "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), {
    name: "exclude-private-cv-from-build",
    closeBundle() {
      for (const file of ["cv.pdf", "CV - LCL.pdf"]) {
        rmSync(path.resolve(__dirname, "dist", file), { force: true });
      }
    },
  }],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
