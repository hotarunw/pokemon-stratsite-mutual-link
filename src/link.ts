import pokemons from "@motemen/pokemon-data";
import type { POKEMON } from "./types";

export const buildYakkunZukanURL = (pokemon: POKEMON): string => `https://yakkun.com/ch/zukan/${pokemon.yakkuncom_id}`;

export const buildYakkunTheoryURL = (pokemon: POKEMON): string => {
  return `https://yakkun.com/ch/theory/${pokemon.yakkuncom_id?.replace(/^n/, "p")}`;
};

export const buildPokeDbURL = (pokemon: POKEMON): string => {
  // FIXME: ここのIDの計算方法はかなり適当に書いていて、すがた違いはバグが出ると思う
  const majorId = pokemon.national_pokedex_number.toString().padStart(4, "0");
  const minorId = (pokemon.pokeapi_form_order - 1).toString().padStart(2, "0");
  const id = `${majorId}-${minorId}`;
  return `https://champs.pokedb.tokyo/pokemon/show/${id}`;
};

export const buildPokeIKWikiURL = (pokemon: POKEMON): string => {
  pokemon = getNonMegaForm(pokemon); // メガシンカのすがたのページはないので、メガシンカのすがたの場合は非メガシンカのポケモンに変更
  // 例：https://champions.pokewiki.net/ウォッシュロトム, https://champions.pokewiki.net/イダイトウ（オスのすがた）
  let name = pokemon.pokeapi_species_name_ja;
  if (pokemon.pokeapi_form_name_ja != null) {
    name = hogehoge(pokemon);
  }
  return `https://champions.pokewiki.net/${name}`;
};

export const buildPokemonWikiURL = (pokemon: POKEMON): string => {
  // ポケモンWikiのページ作成単位は種族のため、種族のリンクを作成
  return `https://wiki.pokemonwiki.com/wiki/${pokemon.pokeapi_species_name_ja}`;
};

export const buildYakuwarironri66SearchURL = (pokemon: POKEMON): string => {
  return encodeURI(`https://w.atwiki.jp/yakuwarironri66/?cmd=wikisearch&keyword=${pokemon.pokeapi_species_name_ja}`);
};

export const buildObsidianURL = (pokemon: POKEMON): string => {
  return encodeURI(`obsidian://new?file=ポケモン/${hogehoge(pokemon)}`);
};

const getNonMegaForm = (pokemon: POKEMON): POKEMON => {
  if (pokemon.pokeapi_form_name?.startsWith("mega")) {
    const nonMega = pokemons.find((p) => p.pokeapi_species_id === pokemon.pokeapi_species_id);
    if (nonMega == null) {
      throw new Error(`${pokemon.pokeapi_species_name_ja}の非メガシンカのすがたが見つからない`);
    }
    return nonMega;
  }
  return pokemon;
};

const hogehoge = (pokemon: POKEMON) => {
  if (pokemon.yakkuncom_id === "n128b") {
    // FIXME: ケンタロスはハードコーディング
    return "ケンタロス（パルデアのすがた・ブレイズしゅ）";
  } else if (pokemon.yakkuncom_id === "n128c") {
    return "ケンタロス（パルデアのすがた・ウォーターしゅ）";
  } else if (pokemon.pokeapi_form_name_ja?.includes(pokemon.pokeapi_species_name_ja)) {
    // ウォッシュロトムのような、すがた名に種族名が含まれる場合は、すがた名のページが作成されている
    return pokemon.pokeapi_form_name_ja;
  } else {
    // FIXME: その他は種族名（すがた名）でページが作成されているが、怪しい
    return `${pokemon.pokeapi_species_name_ja}（${pokemon.pokeapi_form_name_ja}）`;
  }
};
