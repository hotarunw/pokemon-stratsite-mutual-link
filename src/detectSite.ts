import pokemons from "@motemen/pokemon-data";
import { POKEMON } from "./types";

export type Site =
  | "yakkunZukan"
  | "yakkunTheory"
  | "pokedb"
  | "pokewiki"
  | "pokemonwiki"
  | "yakuwarironri66"
  | undefined;

export const detectSite = (url: URL | Location): Site => {
  // ポケ徹
  if (url.host === "yakkun.com" && url.pathname.startsWith("/ch/zukan/n")) {
    return "yakkunZukan";
  }
  if (url.host === "yakkun.com" && url.pathname.startsWith("/ch/theory/p")) {
    return "yakkunTheory";
  }

  // ポケモンバトルデータベース
  if (url.host.includes(".pokedb.tokyo") && url.pathname.startsWith("/pokemon/show")) {
    return "pokedb";
  }
  // ポケモン育成考察Wiki
  if (url.host.includes(".pokewiki.net")) {
    return "pokewiki";
  }

  // ポケモンWiki
  if (url.host === "wiki.pokemonwiki.com") {
    return "pokemonwiki";
  }

  // 役割論理専用Wiki
  if (url.host === "w.atwiki.jp" && url.pathname === "/yakuwarironri66/") {
    return "yakuwarironri66";
  }

  return undefined;
};

export const getPokemon = (url: URL | Location): POKEMON => {
  const site = detectSite(url);
  const lastPathSegment = decodeURI(url.pathname.split("/").slice(-1)[0]);
  if (site == undefined) {
    throw new Error("処理対象のサイトではない");
  }

  // ポケ徹
  if (site === "yakkunZukan") {
    const yakkuncomId = lastPathSegment;
    const pokemon = pokemons.find((p) => p.yakkuncom_id === yakkuncomId);
    if (pokemon == undefined) {
      throw new Error(`ID: ${yakkuncomId}に対応するポケモンが見つからない`);
    }
    return pokemon;
  }
  if (site === "yakkunTheory") {
    const yakkuncomId = lastPathSegment.replace(/^p/, "n");
    const pokemon = pokemons.find((p) => p.yakkuncom_id === yakkuncomId);
    if (pokemon == undefined) {
      throw new Error(`ID: ${yakkuncomId}に対応するポケモンが見つからない`);
    }
    return pokemon;
  }

  // ポケモンバトルデータベース
  if (site === "pokedb") {
    // FIXME: URLからIDを特定できないので、ページ内のポケ徹リンクから調べる
    const yakkuncomLink =
      (document.getElementsByClassName("link-poketetsu")[0] as HTMLAnchorElement) ||
      (document.getElementsByClassName("poketetsu-link")[0] as HTMLAnchorElement);
    if (yakkuncomLink == undefined) {
      throw new Error("ポケ徹のリンクが見当たらない");
    }
    const pokemon = (() => {
      const yakkuncomId = yakkuncomLink.pathname.split("/").slice(-1)[0];
      const url = new URL(yakkuncomLink.href);
      if (url.searchParams.get("national_no")) {
        return pokemons.find((p) => String(p.national_pokedex_number) === url.searchParams.get("national_no"));
      }
      return pokemons.find((p) => p.yakkuncom_id === yakkuncomId);
    })();

    if (pokemon == undefined) {
      throw new Error(`ID: ${yakkuncomLink.href}に対応するポケモンが見つからない`);
    }
    return pokemon;
  }

  // ポケモン育成考察Wiki
  if (site === "pokewiki") {
    const name = lastPathSegment;
    // FIXME: すがたが違うポケモンのページからIDの特定は、ヒューリスティックだがデータのすがた名がパス名に含まれていれば一致とみなす
    // 例：https://champions.pokewiki.net/ウォッシュロトム, https://champions.pokewiki.net/イダイトウ（オスのすがた）
    const pokemon = pokemons.find(
      (p) => p.pokeapi_species_name_ja === name || (p.pokeapi_form_name_ja && name.includes(p.pokeapi_form_name_ja)),
    );
    if (pokemon == undefined) {
      throw new Error(`名前: ${name}に対応するポケモンが見つからない`);
    }
    return pokemon;
  }

  // ポケモンWiki
  if (site === "pokemonwiki") {
    const name = lastPathSegment;
    const pokemon = pokemons.find((p) => p.pokeapi_species_name_ja === name);
    if (pokemon == undefined) {
      throw new Error(`名前: ${name}に対応するポケモンが見つからない`);
    }
    return pokemon;
  }

  // 役割論理専用Wiki
  if (site === "yakuwarironri66") {
    // パスからポケモンを特定できない タイトルがポケモン名か見る
    const name = document.getElementById("pagetitle")?.textContent.trim();
    if (name == null) {
      throw new Error("ページタイトルが見つからない");
    }
    const pokemon = pokemons.find(
      (p) => p.pokeapi_species_name_ja === name || (p.pokeapi_form_name_ja && name.includes(p.pokeapi_form_name_ja)),
    );
    if (pokemon == undefined) {
      throw new Error(`名前: ${name}に対応するポケモンが見つからない`);
    }
    return pokemon;
  }
  throw new Error("処理対象のサイトではない");
};
