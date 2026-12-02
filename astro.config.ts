import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: "https://tkwsa.dev",
  trailingSlash: "always",
  integrations: [sitemap()],
  env: {
    schema: {
      // GA4 の測定 ID。Cloudflare Pages の Production 環境変数にだけ設定する
      PUBLIC_GA_MEASUREMENT_ID: envField.string({
        context: "client",
        access: "public",
        optional: true,
        startsWith: "G-",
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
