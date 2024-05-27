import $ from "jquery";
import $api from "../axios";
import { cookies } from "../cookie";
import { status, content } from "../store/modal";

export const useTravel = () => {
  const uiTravel = {
    weekOn(target) {
      $("[aria-selected]").attr("aria-selected", "false");
      $(target).attr("aria-selected", "true");
      $('[role="tabpanel"]').attr("hidden", "hidden");
      const contId = $(target).attr("aria-controls");
      $(`#${contId}`).removeAttr("hidden");
    },
    writeOpen() {
      $('section[data-popup="lyNoteWrite1"]').addClass("popup-open");
      uiTravel.createDimmed();
    },
    writeClose() {
      const ele = $('section[data-popup="lyNoteWrite1"]');
      ele.addClass("delay");
      setTimeout(function () {
        ele.removeClass("delay popup-open");
        uiTravel.deleteDimmed();
      }, 380);
    },
    imgOpen() {
      $('section[data-popup="lyNoteWrite2"]').addClass("popup-open");
      uiTravel.createDimmed();
    },
    imgClose() {
      const ele = $('section[data-popup="lyNoteWrite2"]');
      ele.addClass("delay");
      setTimeout(function () {
        ele.removeClass("delay popup-open");
        uiTravel.deleteDimmed();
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

  const initTravelNote = async (id) => {
    let result = null;
    await $api.get(`/api/v1/lecture/list?company_id=${id}`).then((res) => {
      result = res.data;
    });
    return result;
  };

  const weekChange = (e) => {
    uiTravel.weekOn(e.target);
  };

  const initTravelWrite = async (id) => {
    let result = null;
    await $api
      .get(`/api/v1/lecture/detail/${id}`, {
        headers: {
          ["Expert-Access"]: cookies.get("access_token"),
        },
      })
      .then((res) => {
        result = res.data;
      });
    return result;
  };

  const saveTravel = async (content, sc_id, id) => {
    const formData = new FormData();
    formData.append("answer_text_data", content);
    formData.append("question_id", sc_id);
    formData.append("company_id", id);
    await $api
      .post("/api/v1/lecture/content", formData, {
        headers: {
          ["Expert-Access"]: cookies.get("access_token"),
        },
      })
      .then((res) => {});
    status.set("");
  };

  const saveTravelImg = async (innerFile, sc_id, id) => {
    const formData = new FormData();
    formData.append("answer_img_data", innerFile);
    formData.append("question_id", sc_id);
    formData.append("company_id", id);
    await $api
      .post("/api/v1/lecture/content", formData, {
        headers: {
          ["Expert-Access"]: cookies.get("access_token"),
        },
      })
      .then((res) => {
        content.set(res.data.contents);
      });
    status.set("saveComplete");
  };

  return {
    uiTravel,
    weekChange,
    initTravelNote,
    initTravelWrite,
    saveTravel,
    saveTravelImg,
  };
};
