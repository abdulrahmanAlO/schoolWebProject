import { lang } from "$lib/stores/lang.svelte";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({ data, params, fetch }) => {
  let pre_lang = params.lang;
  if (pre_lang && ["de", "en"].includes(pre_lang)) {
    lang.set(pre_lang as "de"| "en");
  } else {
    pre_lang = "de";
  }
  console.log(pre_lang);

  let lectures: lecturejson = await fetch(`/lectures/${pre_lang}.json`).then(
    (r) => r.json()
  );
  let solutions: solutionjson = await fetch("/solution.json").then((r) =>
    r.json()
  );
  let solutionTypes: solutionTypejson = await fetch("/solutionType.json").then(
    (r) => r.json()
  );
  let keys: keys = await fetch("/keys.json").then((r) => r.json());
  return { lectures, solutions, solutionTypes, keys };
};
