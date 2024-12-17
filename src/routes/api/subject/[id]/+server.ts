import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";

export const GET: RequestHandler = async ({params}) => {
    let id: number = Number(params.id)
    let subject = await db.subject.findUnique({where: {id}, include: {name: true}})
    return json(subject);
};

export const PATCH: RequestHandler = async ({params, request}) => {
    let id: number = Number(params.id)
    let update_args: Prisma.SubjectUpdateInput = await request.json()
    let updated = await db.subject.update({where: {id}, data: update_args})
    return json(updated);
};

export const DELETE: RequestHandler = async ({params}) => {
    let id: number = Number(params.id)
    await db.subject.delete({where: {id}})
    return json(null, {status: 200});
};