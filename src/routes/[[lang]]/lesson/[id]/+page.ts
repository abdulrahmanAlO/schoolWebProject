import type { PageLoad } from "./$types";
export const load: PageLoad = async ({params}) => {
    let lesson_id = params.id
    
    return {lesson_id}
};