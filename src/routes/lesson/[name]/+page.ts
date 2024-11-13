import type { PageLoad } from "./$types";
export const load: PageLoad = async ({params, fetch, }) => {
    let lessonName = params.name
    
    return {lessonName: lessonName}
};