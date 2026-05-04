import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// v3_apple — served at /DMUK_homepage_v3_apple/ (the GitHub Pages path).
// Local dev server still runs on port 5181 alongside other DM projects.
export default defineConfig({
  plugins: [react()],
  base: "/DMUK_homepage_v3_apple/",
  server: {
    port: 5181,
    host: true,
    strictPort: true,
  },
});
