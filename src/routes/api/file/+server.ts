import type { RequestHandler } from "../$types";
import { mkdir, readFile } from "node:fs/promises";
import { error } from "@sveltejs/kit";
import { keys } from "$lib/stores/lang.svelte";
import { get } from "svelte/store";
import PDFDocument from "pdfkit";
import fs from "node:fs";
import type { lang, load_lesson, load_lesson_req } from "$lib/server/api";
import { mapAssignmentSolutions } from "$lib/assignment";
interface requesttype {
  lang: lang;
  lesson_id: number;
  solved: undefined | boolean;
}
export const POST: RequestHandler = async ({ request, fetch }) => {
  let req: requesttype = await request.json();
  let req_to_load: load_lesson_req = {lang: req.lang, id: req.lesson_id}

  let lesson: load_lesson = await fetch("/api/lesson", {method: "PUT", body: JSON.stringify(req_to_load)}).then(r=>r.json())
  let solutions: number[][] | undefined
  if (req.solved) {
    solutions = mapAssignmentSolutions(lesson);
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
  lesson: load_lesson,
  lang: "de" | "en",
  solutions?: number[][]
) {
  let k = get(keys);
  if (lesson.Topic) {
    add_paragraph(doc, lesson.Topic[lang])
  }
  //doc.moveDown();
  if (lesson.Description) {
    add_paragraph(doc, k.Descripton[lang], lesson.Description[lang])
  }
  if (lesson.Example) {
    add_paragraph(doc, k.Example[lang], lesson.Example[lang])
  }
  if (lesson.formula) {
    add_paragraph(doc, k.Example[lang], lesson.formula[lang])
  }
  add_paragraph(doc, k.Assignments[lang].title)
  for (let i = 0; i < lesson.Assignments.length; i++) {
    let text = lesson.Assignments[i].text
    if (text) {
      add_line(doc, text[lang]);
    } else {
      console.log("ERROR! > Assignment " + lesson.Assignments[i].id + " doesn't have a solution text assigned...");
    }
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