import { readable, writable } from "svelte/store";

export const accessGranted= writable(false)
export const password= readable("meinPasswort")