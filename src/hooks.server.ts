import type { Handle } from "@sveltejs/kit";


export const handle: Handle = async ({resolve, event}) => {
    let paths = event.url.pathname.split("/")
    if (paths.length >= 4 && paths[1] == "generated") {
        let lang = paths[2]
        let lesson_id = paths[3]
        let solved = undefined
        if (paths[4] == "solved") {
            solved = true
        }
        console.log(lang, lesson_id);
        return await event.fetch("/api", {method: "POST", body: JSON.stringify({lang, lesson_id, solved})})
    }
    return resolve(event)
}