import $api from "../axios";

export const useNotice = () => {
  const initNotice = async (cId, pageNum) => {
    let result = null;
    await $api
      .get(`/api/v1/gonzi/list/${pageNum}?company_id=${cId}`)
      .then((res) => {
        result = res.data;
      });
    return result;
  };

  const initNoticeDetail = async (nId, cId) => {
    let result = null;
    await $api
      .get(`/api/v1/gonzi/detail/${nId}?company_id=${cId}`)
      .then((res) => {
        result = res.data;
      });
    return result;
  };

  return { initNotice, initNoticeDetail };
};
