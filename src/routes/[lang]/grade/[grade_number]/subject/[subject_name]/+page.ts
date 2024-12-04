import type { Prisma } from "@prisma/client";
import type { PageLoad } from "./$types";
import type { lang, load_lessons_from_subject, load_lessons_from_subject_req } from "$lib/server/api";

export const load: PageLoad = async ({fetch, params}) => {
    let name_args: Prisma.SubjectWhereInput["name"] = {}
    let include_args: Prisma.string_contentSelect = {}
    name_args[params.lang as lang] = params.subject_name
    include_args[params.lang as lang] = true
    let req: load_lessons_from_subject_req = {lang: params.lang as lang, text_content: params.subject_name}

    let lessons: load_lessons_from_subject | undefined = await fetch("/api/subject", {method: "PUT", body: JSON.stringify(req)}).then(r=> r.json())
    console.log(lessons);
    
    return {lessons}
};