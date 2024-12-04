import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({params}) => {
    return {grade_number: params.grade_number}
};