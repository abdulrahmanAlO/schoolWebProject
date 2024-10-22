import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({fetch}) => {

    let lectures: lecturejson = await fetch("/lecture.json").then(r=> r.json());
    
    return {lectures: Object.keys(lectures)}    
};