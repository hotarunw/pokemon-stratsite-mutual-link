import { describe, expect, test } from "vitest";

import pokemons from "@motemen/pokemon-data";
import {
  buildObsidianURL,
  buildPokeDbURL,
  buildPokeIKWikiURL,
  buildPokemonWikiURL,
  buildYakkunTheoryURL,
  buildYakkunZukanURL,
  buildYakuwarironri66SearchURL,
} from "./link";
import type { POKEMON } from "./types";

/**
 * テストケースは下
 * - メガリザードンＸ（メガすがた違い）
 * - 水ケンタロス（ハードコーディング）
 * - ギャラドス（メガシンカありの非メガ）
 * - ウォッシュロトム（すがた名が種族名を含む）
 * - ブリジュラス（すがた違いなし）
 */

describe("link builders", () => {
  const メガリザードンＸ = pokemons.find((p) => p.yakkuncom_id === "n6x") as POKEMON;
  const 炎ケンタロス = pokemons.find((p) => p.yakkuncom_id === "n128b") as POKEMON;
  const ギャラドス = pokemons.find((p) => p.yakkuncom_id === "n130") as POKEMON;
  const ウォッシュロトム = pokemons.find((p) => p.yakkuncom_id === "n479w") as POKEMON;
  const ブリジュラス = pokemons.find((p) => p.yakkuncom_id === "n1023") as POKEMON;
  type CaseType = [
    [typeof メガリザードンＸ, string],
    [typeof 炎ケンタロス, string],
    [typeof ギャラドス, string],
    [typeof ウォッシュロトム, string],
    [typeof ブリジュラス, string],
  ];

  test.each([
    [メガリザードンＸ, "https://yakkun.com/ch/zukan/n6x"],
    [炎ケンタロス, "https://yakkun.com/ch/zukan/n128b"],
    [ギャラドス, "https://yakkun.com/ch/zukan/n130"],
    [ウォッシュロトム, "https://yakkun.com/ch/zukan/n479w"],
    [ブリジュラス, "https://yakkun.com/ch/zukan/n1023"],
  ] satisfies CaseType)("builds yakkun zukan URLs for %s", (pokemon, expectedURL) => {
    expect(buildYakkunZukanURL(pokemon)).toBe(expectedURL);
  });

  test.each([
    [メガリザードンＸ, "https://yakkun.com/ch/theory/p6x"],
    [炎ケンタロス, "https://yakkun.com/ch/theory/p128b"],
    [ギャラドス, "https://yakkun.com/ch/theory/p130"],
    [ウォッシュロトム, "https://yakkun.com/ch/theory/p479w"],
    [ブリジュラス, "https://yakkun.com/ch/theory/p1023"],
  ] satisfies CaseType)("builds yakkun theory URLs", (pokemon, expectedURL) => {
    expect(buildYakkunTheoryURL(pokemon)).toBe(expectedURL);
  });

  test.each([
    [メガリザードンＸ, "https://sv.pokedb.tokyo/pokemon/show/0006-01"],
    [炎ケンタロス, "https://sv.pokedb.tokyo/pokemon/show/0128-02"],
    [ギャラドス, "https://sv.pokedb.tokyo/pokemon/show/0130-00"],
    [ウォッシュロトム, "https://sv.pokedb.tokyo/pokemon/show/0479-02"],
    [ブリジュラス, "https://sv.pokedb.tokyo/pokemon/show/1018-00"],
  ] satisfies CaseType)("builds PokeDB URLs", (pokemon, expectedURL) => {
    expect(buildPokeDbURL(pokemon)).toBe(expectedURL);
  });

  test.each([
    [メガリザードンＸ, "https://champions.pokewiki.net/リザードン"],
    [炎ケンタロス, "https://champions.pokewiki.net/ケンタロス（パルデアのすがた・ブレイズしゅ）"],
    [ギャラドス, "https://champions.pokewiki.net/ギャラドス"],
    [ウォッシュロトム, "https://champions.pokewiki.net/ウォッシュロトム"],
    [ブリジュラス, "https://champions.pokewiki.net/ブリジュラス"],
  ] satisfies CaseType)("builds PokeIWiki URLs", (pokemon, expectedURL) => {
    expect(buildPokeIKWikiURL(pokemon)).toBe(expectedURL);
  });

  test.each([
    [メガリザードンＸ, "https://wiki.pokemonwiki.com/wiki/リザードン"],
    [炎ケンタロス, "https://wiki.pokemonwiki.com/wiki/ケンタロス"],
    [ギャラドス, "https://wiki.pokemonwiki.com/wiki/ギャラドス"],
    [ウォッシュロトム, "https://wiki.pokemonwiki.com/wiki/ロトム"],
    [ブリジュラス, "https://wiki.pokemonwiki.com/wiki/ブリジュラス"],
  ] satisfies CaseType)("builds Pokemon Wiki URLs", (pokemon, expectedURL) => {
    expect(buildPokemonWikiURL(pokemon)).toBe(expectedURL);
  });

  test.each([
    [メガリザードンＸ, "https://w.atwiki.jp/yakuwarironri66/?cmd=wikisearch&keyword=リザードン"],
    [炎ケンタロス, "https://w.atwiki.jp/yakuwarironri66/?cmd=wikisearch&keyword=ケンタロス"],
    [ギャラドス, "https://w.atwiki.jp/yakuwarironri66/?cmd=wikisearch&keyword=ギャラドス"],
    [ウォッシュロトム, "https://w.atwiki.jp/yakuwarironri66/?cmd=wikisearch&keyword=ロトム"],
    [ブリジュラス, "https://w.atwiki.jp/yakuwarironri66/?cmd=wikisearch&keyword=ブリジュラス"],
  ] satisfies CaseType)("builds Yakuwarironri66 search URLs", (pokemon, expectedURL) => {
    expect(buildYakuwarironri66SearchURL(pokemon)).toBe(expectedURL);
  });

  test.each([
    [メガリザードンＸ, "obsidian://new?file=ポケモン/リザードン"],
    [炎ケンタロス, "obsidian://new?file=ポケモン/ケンタロス"],
    [ギャラドス, "obsidian://new?file=ポケモン/ギャラドス"],
    [ウォッシュロトム, "obsidian://new?file=ポケモン/ロトム"],
    [ブリジュラス, "obsidian://new?file=ポケモン/ブリジュラス"],
  ] satisfies CaseType)("builds Obsidian URLs", (pokemon, expectedURL) => {
    expect(buildObsidianURL(pokemon)).toBe(expectedURL);
  });
});
