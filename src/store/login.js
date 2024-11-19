import { writable } from "svelte/store";
import { cookies } from "../cookie";
import $api from "../axios";
import { replace } from "svelte-spa-router";

export const loginStore = create_login();
export const company = create_company();

function create_login() {
	const { set, subscribe, update } = writable(false);

	const loginOn = (value) => {
		cookies.set("access_token", value.access_token, 60 * 60);
		cookies.set("refresh_token", value.refresh_token, 60 * 60 * 3);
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
		set(false);
	};

	const getAtoken = () => cookies.get("access_token");
	const getRtoken = () => cookies.get("refresh_token");

	let refreshIng = false;
	const tokenCheck = async () => {
		const aToken = getAtoken();
		const rToken = getRtoken();
		let lOn = false;
		subscribe((val) => {
			lOn = val;
		});
		if (lOn) {
			if (!rToken) {
				// 로그아웃시키기
				logout();
				company.subscribe((v) => {
					replace(`/login/${v.url}`);
				});
			} else if (!aToken && rToken) {
				if (!refreshIng) {
					refreshIng = true;
					const formData = new FormData();
					formData.append("refresh_token", rToken);
					const url_form_data = new URLSearchParams(formData);
					await $api
						.post("/api/v1/auth/re-generator/refresh/token", url_form_data)
						.then((res) => {
							if (res.data.response_code == 200) {
								retokenExtend({
									access_token: res.data.access_token,
									refresh_token: res.data.refresh_token,
								});
							}
						})
						.catch((err) => {
							logout();
							company.subscribe((v) => {
								replace(`/login/${v.url}`);
							});
						});
					refreshIng = false;
				}
			}
		} else {
			// alert("로그아웃 되었습니다.");
			logout();
			company.subscribe((v) => {
				replace(`/login/${v.url}`);
			});
		}
	};

	return { loginOn, logout, tokenCheck, getAtoken, getRtoken, subscribe, set, update };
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
