import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({fetch}) => {

    let lectures: lecturejson = await fetch("/lecture.json").then(r=> r.json());
    console.log(Object.keys(lectures))
    console.log(lectures["Test Cool"])

    return {lectures: Object.keys(lectures)}    
};