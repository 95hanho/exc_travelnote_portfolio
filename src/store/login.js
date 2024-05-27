import { writable } from "svelte/store";
import { cookies } from "../cookie";
import $api from "../axios";

export const loginStore = create_login();
export const company = create_company();

function create_login() {
  const { set, subscribe, update } = writable(false);

  const loginOn = (value) => {
    cookies.set("access_token", value.access_token, 60 * 60);
    cookies.set("refresh_token", value.refresh_token, 60 * 60 * 3);
    cookies.set("loginOn", "on");
    set(true);
  };

  const retokenExtend = (value) => {
    cookies.set("access_token", value.access_token, 60 * 60);
    cookies.set("refresh_token", value.refresh_token, 60 * 60 * 3);
  };

  const logout = () => {
    alert("로그아웃 되었습니다.");
    cookies.remove("access_token");
    cookies.remove("refresh_token");
    cookies.remove("loginOn");
    set(false);
  };

  const reToken = async (in_refreshToken) => {
    const formData = new FormData();
    formData.append("refresh_token", in_refreshToken);
    const url_form_data = new URLSearchParams(formData);
    await $api
      .post("/api/v1/auth/re-generator/refresh/token", url_form_data)
      .then((res) => {
        retokenExtend({
          access_token: res.data.access_token,
          refresh_token: res.data.refresh_token,
        });
      });
  };

  return { loginOn, logout, reToken, subscribe, set, update };
}

function create_company() {
  const { set, subscribe, update } = writable({
    url: "",
    id: "",
  });

  const init = (value) => {
    localStorage.setItem("company", JSON.stringify(value));
    set(value);
  };

  return {
    init,
    subscribe,
    set,
    update,
  };
}
