import { readable, writable, type Writable } from "svelte/store";

export const parent_authenticated = writable(false);
export const password = readable("meinPasswort");

export const edit_mode: Writable<"create" | "edit" | undefined> =
  writable(undefined);
export const teacher_authenticated= writable(false);  
