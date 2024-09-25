import $api from "../axios";

export const initNotice = async (cId, pageNum) => {
	let result = null;
	await $api.get(`/api/v1/gonzi/list/${pageNum}?company_id=${cId}`).then((res) => {
		result = res.data;
	});
	return result;
};

export const initNoticeDetail = async (nId, cId) => {
	let result = null;
	await $api.get(`/api/v1/gonzi/detail/${nId}?company_id=${cId}`).then((res) => {
		result = res.data;
	});
	return result;
};
