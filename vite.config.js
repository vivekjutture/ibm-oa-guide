import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { routes } from "./src/routes.js";

function pageFiles() {
  return {
    name: "page-files",
    apply: "build",
    writeBundle({ dir }) {
      const home = join(dir, "index.html");
      for (const { path } of routes) {
        if (path === "/") continue;
        const folder = join(dir, path);
        mkdirSync(folder, { recursive: true });
        copyFileSync(home, join(folder, "index.html"));
      }
      copyFileSync(home, join(dir, "404.html"));
    },
  };
}

export default defineConfig({
  base: "/ibm-oa-guide/",
  plugins: [react(), tailwindcss(), pageFiles()],
});
