import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";

export const GET: RequestHandler = async () => {
    let categories = await db.category.findMany()
    return json(categories);
};

export const POST: RequestHandler = async ({request}) => {
    let req: Prisma.CategoryCreateInput = await request.json()
    let res = await db.category.create({data: req})
    return json(res);
  };