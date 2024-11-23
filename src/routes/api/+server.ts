import type { RequestHandler } from "./$types";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { error } from "@sveltejs/kit";
import { keys } from "$lib/stores/lang.svelte";
import { get } from "svelte/store";
import PDFDocument from "pdfkit";
import fs from "node:fs";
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
  let write_promise = fs.createWriteStream("generated/_.pdf")
  let doc = new PDFDocument();
  doc.pipe(write_promise);
  generateLecture(doc, lesson, req.lang, solutions);
  doc.end();
  return new Promise((res, rej)=> {
    write_promise.on("close",async ()=> {
      let file = await readFile("generated/_.pdf");
      if (file) {
        res(new Response(file));
      } else {
        res(error(404));
      }
    })
  })
  
};

function generateLecture(
  doc: PDFKit.PDFDocument,
  lesson: lecture,
  lang: "de" | "en",
  solutions?: solution["Loesung"][]
) {
  let k = get(keys);
  add_paragraph(doc, lesson.Topic)
  //doc.moveDown();
  if (lesson.Description) {
    add_paragraph(doc, k.Descripton[lang], lesson.Description)
  }
  add_paragraph(doc, k.Example[lang], lesson.Example)
  if (lesson.Formula) {
    add_paragraph(doc, k.Example[lang], lesson.Example)
  }
  add_paragraph(doc, k.Assignments[lang].title)
  for (let i = 0; i < lesson.Assignments.length; i++) {
    add_line(doc, lesson.Assignments[i]);
  }
  if (solutions) {
    add_paragraph(doc, k.Solution[lang].head)
    for (let i = 0; i < solutions.length; i++) {
      add_line(doc, `${i + 1}) ${
        solutions[i] instanceof Array? (solutions[i] as Array<number>).join(" - "):solutions[i]
      }`);
    }
  }
  return;
}

function set_font(doc: PDFKit.PDFDocument, type: "h1" | "p") {
  if (type == "h1") {
    doc.font("Times-Bold");
    doc.fontSize(20);
  } else {
    doc.font("Times-Roman");
    doc.fontSize(14);
  }
}

function add_paragraph(doc: PDFKit.PDFDocument, title: string, paragraph?: string) {
  set_font(doc, "h1");
  doc.text(title);
  if (paragraph) {
    add_line(doc, paragraph)
  }
}

function add_line(doc:PDFKit.PDFDocument, line:string) {
  set_font(doc, "p");
  doc.text(line);
}