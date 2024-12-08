import { db } from "$lib/server/db";
import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import type { string_content_create_prep, string_content_create_req } from "$lib/server/api";

export const POST: RequestHandler = async ({request}) => {
    let req: string_content_create_req = await request.json();
    let res_prep: string_content_create_prep = {de: req.de, en: req.en}
    res_prep[req.forSelect] = {connect: {id: req.id}}
    let res = await db.string_content.create({data: res_prep})
    return json(res);
};