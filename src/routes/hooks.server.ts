import { redirect, type Handle } from "@sveltejs/kit";

export const handle: Handle = async ({event, resolve})=> {
    if (!/^\/(de|en)/.test(event.url.pathname)) {
        throw redirect(308, "/en")
    }
    return resolve(event)
}