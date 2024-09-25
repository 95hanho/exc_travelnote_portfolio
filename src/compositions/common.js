import $ from "jquery";
import $api from "../axios";

export const uiMenu = {
	open() {
		$("body").addClass("menu_on");
	},
	close() {
		$("body").removeClass("menu_on");
	},
};

export const getProgramImage = (companyId) => $api.get(`/api/v1/program/${companyId}`);
