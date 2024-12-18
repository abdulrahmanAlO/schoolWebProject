import { readable, writable, type Writable } from "svelte/store";

export const accessGranted = writable(false);
export const password = readable("meinPasswort");

export const edit_mode: Writable<"create" | "edit" | undefined> =
  writable(undefined);
export const Authenticated= writable(false);  
