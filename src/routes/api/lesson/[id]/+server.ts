import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";

export const GET: RequestHandler = async ({ params }) => {
  let id: number = Number(params.id);
  let lesson = await db.lesson
    .findUnique({ where: { id }, include: {Header: true} })
    .catch((e) => console.log(e));
  return json(lesson);
};

export const PATCH: RequestHandler = async ({ params, request }) => {
  let id: number = Number(params.id);
  let update_args: Prisma.LessonUpdateInput = await request.json();
  if (update_args.Category?.disconnect) {
    await db.category.findFirst({where:{Lessons: {some: {id}}}, include: {Lessons: true}})
  }
  let updated = await db.lesson
    .update({ where: { id }, data: update_args })
    .catch((e) => console.log(e));
  return json(updated);
};

export const DELETE: RequestHandler = async ({ params }) => {
  let id: number = Number(params.id);
  await db.lesson.delete({ where: { id } }).catch((e) => console.log(e));
  return json(null, { status: 200 });
};
