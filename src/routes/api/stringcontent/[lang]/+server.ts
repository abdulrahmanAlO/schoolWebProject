import type { Prisma } from "@prisma/client";
import type { RequestHandler } from "./$types";
import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";

export const PUT: RequestHandler = async ({params, request}) => {
    let lang = params.lang as 'de' | 'en'
    let select: Prisma.string_contentSelect = {}
    select[lang] = true
    let where_args: Prisma.string_contentWhereInput = await request.json()
    let string_content = await db.string_content.findMany({where: where_args, select})
    return json(string_content);
};