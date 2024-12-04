import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";
import type { load_subjects_from_grade, load_subjects_from_grade_req } from "$lib/server/api";

export const GET: RequestHandler = async () => {
  let classes = await db.grade.findMany();
  return json(classes);
};

/** END OF REST API */

export const PUT: RequestHandler = async ({ params, request }) => {
  let req: load_subjects_from_grade_req = await request.json();
  let text_content: Prisma.string_contentSelect = {}
  text_content[req.lang] = true
  let grade = await db.grade.findFirst({
    where: {number:req.number},
    include: {Subjects: {include: {name: {select: text_content}}}},
  });
  return json(grade?.Subjects);
};
