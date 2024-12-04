import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";

export const GET: RequestHandler = async () => {
    let assignments = await db.assignment.findMany()  
    return json(assignments);
};

export const POST: RequestHandler = async ({request}) => {
    let req: Prisma.AssignmentCreateInput = await request.json()
    let res = await db.assignment.create({data: req})
    return json(res);
  };