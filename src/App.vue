<template>
  <div style="display: flex; flex-wrap: wrap; gap: 10px">
    <div v-for="link in links" :key="link.url">
      <a :href="link.url" rel="noreferrer">{{ link.name }}</a>
      <a v-if="!link.noIcon" :href="link.url" target="_blank" rel="noopener noreferrer"
        ><mdicon name="open-in-new"
      /></a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { detectSite, getPokemon, Site } from "./detectSite";
import {
  buildObsidianURL,
  buildPokeDbURL,
  buildPokeIKWikiURL,
  buildPokemonWikiURL,
  buildYakkunTheoryURL,
  buildYakkunZukanURL,
  buildYakuwarironri66SearchURL,
} from "./link";

type Link = {
  name: string;
  url: string;
  noIcon?: boolean;
};

const site = detectSite(location);
const pokemon = getPokemon(location);

// 別サイトでもアイコンを表示しないサイトの組み合わせ
const noIconSitesSet: ReadonlyMap<Site, ReadonlySet<Site>> = new Map([
  ["yakkunTheory", new Set(["yakkunZukan"])],
  ["pokedb", new Set(["yakkunZukan"])],
]);

const createLinks = () => {
  let links: Link[] = [];
  if (site !== "yakkunZukan" && !noIconSitesSet.get(site)?.has("yakkunZukan")) {
    links.push({
      name: "ポケ徹",
      url: buildYakkunZukanURL(pokemon),
    });
  }
  if (site !== "yakkunTheory" && !noIconSitesSet.get(site)?.has("yakkunTheory")) {
    links.push({
      name: "ポケ徹育成論",
      url: buildYakkunTheoryURL(pokemon),
    });
  }
  if (site !== "pokedb" && !noIconSitesSet.get(site)?.has("pokedb")) {
    links.push({
      name: "バトルDB",
      url: buildPokeDbURL(pokemon),
    });
  }
  if (site !== "pokewiki" && !noIconSitesSet.get(site)?.has("pokewiki")) {
    links.push({
      name: "育成考察",
      url: buildPokeIKWikiURL(pokemon),
    });
  }
  if (site !== "pokemonwiki" && !noIconSitesSet.get(site)?.has("pokemonwiki")) {
    links.push({
      name: "Wiki",
      url: buildPokemonWikiURL(pokemon),
    });
  }
  if (site !== "yakuwarironri66" && !noIconSitesSet.get(site)?.has("yakuwarironri66")) {
    links.push({
      name: "論理",
      url: buildYakuwarironri66SearchURL(pokemon),
    });
  }
  links.push({
    name: "Obsidian",
    url: buildObsidianURL(pokemon),
    noIcon: true,
  });
  return links;
};

let links = ref<Link[]>(createLinks());
</script>
