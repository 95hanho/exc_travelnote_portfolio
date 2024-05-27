import { writable } from "svelte/store";
import $api from "../axios";

export const menu = create_menu();
export const top_title = writable("");
export const top_title_strong = writable("");

function create_menu() {
  const { set, subscribe, update } = writable(null);

  const initMenu = async (cId) => {
    await $api.get(`api/v1/company/menu/${cId}`).then((res) => {
      set(res.data.menu_list);
      top_title.set(res.data.custom_top_title_plain);
      top_title_strong.set(res.data.custom_top_title_bold);
    });
  };

  return {
    set,
    subscribe,
    update,
    initMenu,
  };
}
