import type { Prisma } from "@prisma/client";
import type { PageLoad } from "./$types";
import type { lang, load_categories_from_subjects, load_lessons_from_subject, load_lessons_from_subject_req } from "$lib/server/api";

export const load: PageLoad = async ({fetch, params}) => {
    let where_subject = Number(params.subject_id) satisfies Prisma.SubjectWhereInput["id"]
    let include_args: Prisma.string_contentSelect = {}
    include_args[params.lang as lang] = true
    let req: load_lessons_from_subject_req = {lang: params.lang as lang, id: where_subject}
    
    let lessons: load_lessons_from_subject | undefined = await fetch("/api/subject", {method: "PUT", body: JSON.stringify(req)}).then(r=> r.json())

    let categories: load_categories_from_subjects | undefined = await fetch("/api/category", {method: "PATCH", body: JSON.stringify(req)}).then(r=>r.json())
    return {lessons, categories}
};