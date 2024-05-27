import $api from "../axios";
import { cookies } from "../cookie";
import { status } from "../store/modal";

export const useReflection = () => {
  const uiReflect = {
    popOpen() {
      $('section[data-popup="lyReflection1"]').addClass("popup-open");
      uiReflect.createDimmed();
    },
    popClose() {
      const ele = $('section[data-popup="lyReflection1"]');
      ele.addClass("delay");
      setTimeout(function () {
        ele.removeClass("delay popup-open");
        uiReflect.deleteDimmed();
      }, 380);
    },
    // 뒷배경생성
    createDimmed() {
      const dimmed = $('<div class="popup-dimmed">');
      $("body").append(dimmed);
    },
    // 뒷배경삭제
    deleteDimmed() {
      $(".popup-dimmed").remove();
    },
  };

  const initReflection = async (id) => {
    let result = null;
    await $api
      .get(`/api/v1/reflection/list?company_id=${id}`, {
        headers: {
          ["Expert-Access"]: cookies.get("access_token"),
        },
      })
      .then((res) => {
        result = res.data;
      });
    return result;
  };

  const saveReflect = async (content, sc_id, id) => {
    const formData = new FormData();
    formData.append("reflection_content", content);
    formData.append("sc_id", sc_id);
    formData.append("company_id", id);
    const url_form_data = new URLSearchParams(formData);
    await $api
      .post("/api/v1/reflection/content", url_form_data, {
        headers: {
          ["Expert-Access"]: cookies.get("access_token"),
        },
      })
      .then((res) => {});
    status.set("save");
  };

  return { uiReflect, initReflection, saveReflect };
};
