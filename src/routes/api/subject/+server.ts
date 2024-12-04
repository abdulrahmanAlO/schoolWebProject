import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";
import type { load_lessons_from_subject_req } from "$lib/server/api";

export const GET: RequestHandler = async () => {
    let subjects = await db.subject.findMany()
    return json(subjects);
};

/** END OF REST API */

export const PUT: RequestHandler = async ({request}) => {
    let args: load_lessons_from_subject_req = await request.json()
    let where: {name: {de?: string, en?:string}} = {name: {}} satisfies Prisma.SubjectWhereInput
    where["name"][args.lang] = args.text_content
    let lang_select: Prisma.string_contentSelect = {}
    lang_select[args.lang] = true
    let subject: Prisma.SubjectGetPayload<{include: {Lessons: {include: {Header: {select: {de?:true, en?:true}}}}}}> | null = await db.subject.findFirst({where, include: {Lessons: {include: {Header: {select: lang_select}}}}})
    return json(subject?.Lessons);
};