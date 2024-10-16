import { writable } from "svelte/store";

export const status = writable("");
export const content = writable("");
export const sc_id = writable("");
export const sc_idx = writable(null);
export const limit = writable(0);
export const sc_datetime = writable("");
export const innerFile = writable(null);
export const innerSrc = writable(null);

export const test = writable("");
