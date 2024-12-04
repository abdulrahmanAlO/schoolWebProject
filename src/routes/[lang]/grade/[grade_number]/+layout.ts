import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({params, fetch}) => {
    let grade_id: number = await fetch("/api/grade", {method: "PATCH", body: params.grade_number}).then(r=>r.json())
    if (!grade_id) {
        throw "Grade id was undefined"
    }
    return {grade_number: params.grade_number, grade_id}
};