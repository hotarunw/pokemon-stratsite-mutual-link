import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import monkey, { cdn } from "vite-plugin-monkey";
import packageJson from "./package.json" with { type: "json" };

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    monkey({
      entry: "src/main.ts",
      userscript: {
        name: packageJson.name,
        namespace: `https://github.com/${packageJson.author}`,
        version: packageJson.version,
        author: packageJson.author,
        description: packageJson.description,
        match: [
          "https://yakkun.com/ch/zukan/*",
          "https://yakkun.com/ch/theory/p*",
          "https://*.pokedb.tokyo/pokemon/show/*",
          "https://*.pokewiki.net/*",
          "https://wiki.pokemonwiki.com/wiki/*",
          "https://w.atwiki.jp/yakuwarironri66/?*pageid=*",
        ],
        license: packageJson.license,
      },
      build: {
        externalGlobals: {
          vue: cdn.jsdelivr("Vue", "dist/vue.global.prod.js"),
        },
      },
    }),
  ],
});
