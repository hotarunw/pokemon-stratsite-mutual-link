import { mdiOpenInNew } from "@mdi/js";
import mdiVue from "mdi-vue/v3";
import { createApp } from "vue";
import App from "./App.vue";
import { detectSite } from "./detectSite";

/**
 * - サイトごとに実行する処理の条件分岐
 * - 内容からポケモンIDを特定
 */
(() => {
  let mountedElement: HTMLElement | undefined = undefined;
  const site = detectSite(document.location);

  // ポケ徹
  if (site === "yakkunZukan") {
    const target = document.getElementsByClassName("gen_list")[0];
    if (target == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    mountedElement = document.createElement("div");
    target.after(mountedElement);
  }
  if (site === "yakkunTheory") {
    const target = document.getElementById("theory_data");
    if (target == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    mountedElement = document.createElement("div");
    target.appendChild(mountedElement);
  }
  // ポケモンバトルデータベース
  if (site === "pokedb") {
    const target = document.getElementsByClassName("media")[0];
    if (target == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    mountedElement = document.createElement("div");
    mountedElement.classList.add("mb-3");
    target.after(mountedElement);
  }
  // ポケモン育成考察Wiki
  if (site === "pokewiki") {
    const target = document.getElementById("content_1_0");
    if (target == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    mountedElement = document.createElement("div");
    target.after(mountedElement);
  }
  // ポケモンWiki
  if (site === "pokemonwiki") {
    const target1 = document.getElementById("外部リンク");
    if (target1 == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    const target2 = target1.parentElement;
    if (target2 == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    const target3 = target2.nextElementSibling;
    if (target3 == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    mountedElement = document.createElement("div");
    target3.appendChild(mountedElement);
  }
  // 役割論理専用Wiki
  if (site === "yakuwarironri66") {
    const target = document.getElementById("pagetitle");
    if (target == undefined) {
      throw new Error("マウント場所が見つからない。");
    }
    mountedElement = document.createElement("div");
    target.after(mountedElement);
  }

  if (site == undefined) {
    console.info("実行対象外のページ");
    return;
  }
  if (mountedElement == undefined) {
    throw new Error("マウント場所が見当たらない。");
  }

  createApp(App)
    .use(mdiVue, {
      icons: {
        mdiOpenInNew,
      },
    })
    .mount(
      (() => {
        const app = document.createElement("div");
        mountedElement.appendChild(app);
        return app;
      })(),
    );
})();
