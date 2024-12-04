import type { lang, load_lesson, load_lesson_req } from "$lib/server/api";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({params, fetch}) => {
    let req: load_lesson_req = {lang: params.lang as lang, text_content: params.lesson_header}
    let lesson: load_lesson = await fetch("/api/lesson", {method: "PUT", body: JSON.stringify(req)}).then(r=> r.json())
    return {lesson}
};