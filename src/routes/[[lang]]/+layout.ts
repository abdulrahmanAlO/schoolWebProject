import { keys, lang } from "$lib/stores/lang.svelte";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({ data, params, fetch }) => {
  let pre_lang = params.lang;
  if (pre_lang && ["de", "en"].includes(pre_lang)) {
    lang.set(pre_lang as "de" | "en");
  } else {
    pre_lang = "de";
  }

  let lectures: lecturejson = await fetch(`/lectures/${pre_lang}.json`).then(
    (r) => r.json()
  );
  let solutions: solutionjson = await fetch("/solution.json").then((r) =>
    r.json()
  );
  let solutionTypes: solutionTypejson = await fetch("/solutionType.json").then(
    (r) => r.json()
  );

  let svgrefs: svgrefjson = await fetch("/topic_svg.json").then((r) => r.json());
  
  let load_keys: keys = await fetch("/keys.json").then((r) => r.json());
  keys.set(load_keys);
  console.log(svgrefs[Object.keys(lectures)[0]].ref);
  

  return { lectures, solutions, solutionTypes, svgrefs };
};
