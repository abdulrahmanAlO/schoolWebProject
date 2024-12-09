import { db } from "$lib/server/db";
import { error, json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";
import type { load_subjects_from_grade, load_subjects_from_grade_req } from "$lib/server/api";

export const GET: RequestHandler = async () => {
  let classes = await db.grade.findMany();
  return json(classes);
};

export const POST: RequestHandler = async ({request}) => {
  let req: Prisma.GradeCreateInput = await request.json()
  let res = await db.grade.create({data: req})
  return json(res);
};

export const PATCH: RequestHandler = async ({request}) => {
  let grade_number: number = await request.json()
  let grade = await db.grade.findFirst({where: {number: grade_number}})
  if (!grade) {
    throw error(404, "Grade with number " + grade_number + " not found")
  }
  return json(grade.id);
};

/** END OF REST API */

export const PUT: RequestHandler = async ({ params, request }) => {
  let req: load_subjects_from_grade_req = await request.json();
  let text_content: Prisma.string_contentSelect = {id: true}
  text_content[req.lang] = true
  let grade = await db.grade.findFirst({
    where: {number:req.number},
    include: {Subjects: {include: {name: {select: text_content}}}},
  });
  console.log(grade, req.number, await db.grade.findMany());
  
  return json(grade?.Subjects || []);
};