import type { lang, load_subjects_from_grade, load_subjects_from_grade_req } from "$lib/server/api";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({fetch, params}) => {
    let body: load_subjects_from_grade_req = {lang: params.lang as lang, number: Number(params.grade_number)}
    let subjects: load_subjects_from_grade | undefined = await fetch("/api/grade", {method: "PUT", body: JSON.stringify(body)}).then(r=>r.json())
    return {subjects}
};