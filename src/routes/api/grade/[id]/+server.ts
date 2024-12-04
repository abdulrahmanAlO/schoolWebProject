import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";

export const GET: RequestHandler = async ({ params }) => {
  let id: number = Number(params.id);
  let class_res = await db.grade
    .findUnique({ where: { id } })
    .catch((e) => console.log(e));
  return json(class_res);
};

export const PATCH: RequestHandler = async ({ params, request }) => {
  let id: number = Number(params.id);
  let update_args: Prisma.GradeUpdateInput = await request.json();
  let class_res = await db.grade
    .update({ where: { id }, data: update_args })
    .catch((e) => console.log(e));
  return json(class_res);
};

export const DELETE: RequestHandler = async ({ params }) => {
  let id: number = Number(params.id);
  await db.grade.delete({ where: { id } }).catch((e) => console.log(e));
  return json(null, { status: 200 });
};

