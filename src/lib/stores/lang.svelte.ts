import { writable, type Writable } from "svelte/store";

export let lang: Writable<"en" | "de"> = writable("de");

export let keys: Writable<keys> = writable()
