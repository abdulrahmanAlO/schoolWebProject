import type { Prisma, string_content } from "@prisma/client";
import type { RequestHandler } from "./$types";
import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ params}) => {
    let text_content_id = Number(params.id)
    let res: string_content = await db.string_content.findUniqueOrThrow({where: {id: text_content_id}})
    return json(res);
};

export const PATCH: RequestHandler = async ({request, params}) => {
    let req: Prisma.string_contentUpdateInput =await request.json()
    let text_content_id = Number(params.id)
    let res = await db.string_content.update({where: {id: text_content_id}, data: {de: req.de, en: req.en}})
    return json(res);
};

export const DELETE: RequestHandler = async ({params}) => {
    let id: number = Number(params.id)
    await db.string_content.delete({where: {id}})
    return new Response();
};