import $ from "jquery";
import $api from "../axios";

export const useSchedule = () => {
  const uiSchedule = {
    dateMark(dateList) {
      setTimeout(() => {
        dateList.map((v) => {
          const ele = $(`[data-time="${new Date(v).getTime()}"]`);
          if (ele.length)
            ele.css({
              ["background-image"]: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle fill='rgba(242, 203, 97, 1)' cx='16' cy='16' r='16'/%3E%3C/svg%3E")`,
              ["background-position"]: "center bottom",
              // ["background-color"]: "rgba(242, 203, 97, 1)",
              // ["border-radius"]: "150px",
            });
        });
      }, 100);
    },
  };

  const initSchedule = async (id) => {
    let result = null;
    await $api.get(`/api/v1/schedule/list?company_id=${id}`).then((res) => {
      result = res.data;
    });
    return result;
  };

  const getScheduls = (dateList) => {
    uiSchedule.dateMark(dateList);
  };

  return { uiSchedule, initSchedule, getScheduls };
};
