import type { PageLoad } from "./$types";
export const load: PageLoad = async ({params, fetch}) => {
    let lessonName = params.id
    
    return {lessonName: lessonName}
};