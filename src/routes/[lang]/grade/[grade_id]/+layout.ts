import type { Grade } from "@prisma/client";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({params, fetch}) => {
    let grade = await fetch(`/api/grade/${params.grade_id}`).then(r=>r.json()) as Grade

    if (!grade) {
        throw "No grade provided"
    }
    
    return {grade}
};