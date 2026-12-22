import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  // Relative asset paths, so the build works both at findingyourflow.de
  // and at vanshika-bawa.github.io/finding-your-hoop-flow/ (HashRouter).
  base: "./",
  assetsInclude: ["**/*.mov"],
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
