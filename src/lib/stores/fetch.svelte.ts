import { writable, type Writable } from "svelte/store";

export let svelteFetch = writable <(input: RequestInfo | URL, init?: RequestInit) => Promise<Response>> (undefined)


