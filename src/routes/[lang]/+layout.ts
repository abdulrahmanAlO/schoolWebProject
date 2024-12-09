import type { lang as lang_type } from "$lib/server/api";
import { keys, lang } from "$lib/stores/lang.svelte";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({ data, params, fetch, url }) => {
  let pre_lang = params.lang as lang_type;
  let lesson = params.lesson_header
  if (!["de", "en"].includes(pre_lang)) {
    pre_lang = "en";
  }
  keys.set(await fetch("/keys.json").then(r=>r.json()).catch(e=> console.log(e)))
  lang.set(pre_lang);
  return {  lang: pre_lang, lesson, url };
};
