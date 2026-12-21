import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { catalogUrls } from "./src/api/catalog-urls.ts";

const api = {
  "/api": {
    target: "https://gof.zzb.cx",
    changeOrigin: true,
  },
};

export default defineConfig(({ mode }) => {
  const urls = catalogUrls(loadEnv(mode, process.cwd()).VITE_API_URL);
  return {
    base: "./",
    plugins: [
      react(),
      {
        name: "preload-catalog",
        apply: "build",
        transformIndexHtml() {
          return Object.values(urls).map(href => ({
            tag: "link",
            attrs: { rel: "preload", as: "fetch", crossorigin: "anonymous", href },
            injectTo: "head" as const,
          }));
        },
      },
    ],
    server: { proxy: api },
    preview: { proxy: api },
  };
});
