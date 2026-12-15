import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths work on both a custom domain and GitHub Pages project sites.
export default defineConfig({
  plugins: [react()],
  base: "./"
});