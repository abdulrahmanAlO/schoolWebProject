import { redirect, type Handle } from "@sveltejs/kit";


export const handle: Handle = async ({resolve, event}) => {
    let paths = event.url.pathname.split("/")
    if (paths.length >= 4 && paths[1] == "generated") {
        let lang = paths[2]
        let lesson_header = paths[3]
        let solved = undefined
        if (paths[4] == "solved") {
            solved = true
        }
        console.log(lang, lesson_header);
        return await event.fetch("/api/file", {method: "POST", body: JSON.stringify({lang, lesson_header, solved})})
    }
    if (event.url.pathname == "/") {
        throw redirect(303,"/en");        
    }
    return resolve(event)
}