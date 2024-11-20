import type { RequestHandler } from "./$types";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { error } from "@sveltejs/kit";
import { keys } from "$lib/stores/lang.svelte";
import { get } from "svelte/store";
interface requesttype {
  lang: "de" | "en";
  lesson_id: number;
  solved: undefined | boolean;
}
export const POST: RequestHandler = async ({ request, fetch }) => {
  let req: requesttype = await request.json();
  let lectures: lecturejson = await fetch(`/lectures/${req.lang}.json`).then(
    (r) => r.json()
  );
  let lesson = lectures[req.lesson_id];
  let solutionjson: solutionjson | undefined = undefined;
  let solutions: solution["Loesung"][] | undefined = undefined;
  if (req.solved) {
    solutionjson = await fetch("/solution.json").then((r) => r.json());
    solutions = lesson.Solutions.map(
      (id_string) => (solutionjson as solutionjson)[id_string].Loesung
    );
  }
  await mkdir("generated").catch((e) => {});
  let s = generateLecture(lesson, req.lang, solutions);
  await writeFile("generated/_.txt", s).then((r) => console.log(r));
  let file = await readFile("generated/_.txt");
  if (file) {
    return new Response(file);
  } else {
    return error(404);
  }
};

function generateLecture(
  lesson: lecture,
  lang: "de" | "en",
  solutions?: solution["Loesung"][]
) {
  let k = get(keys);
  let s = lesson.Topic + "\n\n";
  if (lesson.Description) {
    s += " * " + k.Descripton[lang] + "\n\n";
    s += lesson.Description + "\n\n";
  }
  s += " * " + k.Example[lang] + "\n\n";
  s += lesson.Example + "\n\n";
  if (lesson.Formula) {
    s += " * " + k.Formula[lang] + "\n\n";
    s += lesson.Formula + "\n\n";
  }
  s += " * " + k.Assignments[lang].title + "\n\n";
  for (let i = 0; i < lesson.Assignments.length; i++) {
    s += `${i + 1}) ` + lesson.Assignments[i] + "\n";
  }
  s+="\n"
  if (solutions) {
    s += " * " + k.Solution[lang].head + "\n\n";
    for (let i = 0; i < solutions.length; i++) {
      s += `${i + 1}) `;
      if (solutions[i] instanceof Array) {
        s += (solutions[i] as Array<number>).join(" - ");
      } else {
        s += solutions[i];
      }
      s += "\n";
    }
  }
  s+="\n"
  return s;
}
