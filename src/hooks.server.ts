import { redirect, type Handle } from "@sveltejs/kit";


export const handle: Handle = async ({resolve, event}) => {
    const paths = event.url.pathname.split("/")
    if (paths.length >= 4 && paths[1] == "generated") {
        const lang = paths[2]
        const lesson_id = Number(paths[3])
        const solved = paths[4] == "solved" || undefined
        console.log(lang, lesson_id, solved);
        return await event.fetch("/api/file", {method: "POST", body: JSON.stringify({lang, lesson_id, solved})})
    }
    if (event.url.pathname == "/") {
        throw redirect(303,"/en");        
    }
    return resolve(event)
}