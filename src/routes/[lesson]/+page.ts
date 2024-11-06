import type { PageLoad } from "./$types";
export const load: PageLoad = async ({params, fetch}) => {
    let lectures: lecturejson = await fetch("/lecture.json").then(r=> r.json());
    let lessonName = params.lesson
    let lesson = lectures[lessonName]
    console.log(lesson);
    
    return {lessonName: lessonName, lesson: lesson}
};