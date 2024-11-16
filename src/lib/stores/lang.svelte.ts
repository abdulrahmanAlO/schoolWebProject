import { writable, type Writable } from "svelte/store";

export let lang: Writable<"en" | "de"> = writable("de");

lang.subscribe((lang_update)=> console.log(lang_update))

export let keys: Writable<keys> = writable()