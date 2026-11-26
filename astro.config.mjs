import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://surupan.tech",
  trailingSlash: "always",
  build: { format: "directory" },
  i18n: {
    defaultLocale: "id",
    locales: ["id", "en"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: "id", locales: { id: "id-ID", en: "en-US" } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
