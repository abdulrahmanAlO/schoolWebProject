import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";
import type { lang_based_request, lang_optional_arg, load_categories_from_subject_req, load_categories_from_subjects} from "$lib/server/api";

export const GET: RequestHandler = async () => {
    let categories = await db.category.findMany({include: {name: true}})
    return json(categories);
};

export const POST: RequestHandler = async ({ request }) => {
    let req: Prisma.CategoryCreateInput = await request.json()
    let res = await db.category.create({ data: req, include: {name: true} })
    console.log(res);
    
    return json(res);
};

/** END OF REST API */

export const PATCH: RequestHandler = async ({ request }) => {
    let req: load_categories_from_subject_req = await request.json();
    let res: load_categories_from_subjects = await db.category.findMany({ where: { Lessons: { some: { subject_id: req.subject_id } } }, include: {name: true} })
    console.log(res);
    
    return json(res);
};