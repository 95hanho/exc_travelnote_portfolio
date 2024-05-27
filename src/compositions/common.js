import $ from "jquery";

export const useMenu = () => {
  const uiMenu = {
    open() {
      $("body").addClass("menu_on");
    },
    close() {
      $("body").removeClass("menu_on");
    },
  };

  return { uiMenu };
};
