import type { PageLoad } from "./$types";

export const load: PageLoad = async ({params}) => {
    let lectures: lecturejson = await fetch("/lecture.json").then(r=> r.json());
    let lessonName = params.lesson
    let lessonValue = lectures[lessonName]
    return {lessonName, lessonValue}
};