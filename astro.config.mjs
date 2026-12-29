import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
export default defineConfig({
  output: "static",
  integrations: [
    tailwind({
      outputStyle: "export",
    }),
  ],
  vite: {
    server: {
      ports: {
        dev: 4321,
      },
    },
  },
});
