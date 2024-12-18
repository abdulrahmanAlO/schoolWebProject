import type { Prisma } from "@prisma/client";
import type { RequestHandler } from "./$types";
import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ params }) => {
  let id: number = Number(params.id);
  let category = await db.category.findUnique({ where: { id }, include: { name: true } });
  return json(category);
};

export const PATCH: RequestHandler = async ({ params, request }) => {
  let id: number = Number(params.id);
  let update_args: Prisma.CategoryUpdateInput = await request.json();
  let updated = await db.category.update({ where: { id }, data: update_args, include: { name: true } });
  return json(updated);
};

export const DELETE: RequestHandler = async ({ params }) => {
  let id: number = Number(params.id);
  await db.category.delete({ where: { id }});
  return json(null, { status: 200 });
};
