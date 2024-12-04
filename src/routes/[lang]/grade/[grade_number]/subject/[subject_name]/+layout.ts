import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({params}) => {
    return {subject_name: params.subject_name}
};