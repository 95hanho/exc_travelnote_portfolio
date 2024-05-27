import axios from "axios";
import { loginStore, company } from "./store/login";
import { cookies } from "./cookie";
import { replace } from "svelte-spa-router";

// 요청 전 처리
axios.interceptors.request.use(
  async (res) => {
    if (res.url !== "/api/v1/auth/re-generator/refresh/token") {
      const access_token = cookies.get("access_token");
      const refresh_token = cookies.get("refresh_token");
      const loginOn = cookies.get("loginOn");

      if (loginOn) {
        // 둘 다 있을 시 토큰시간연장(여기선 안함X)
        if (access_token && refresh_token) {
          // 토큰 두개를 새로 저장을 한다.
        } else if (!access_token && refresh_token) {
          await loginStore.reToken(refresh_token);
          // 로그아웃 시키고, 메인페이지로
        } else if (!refresh_token) {
          loginStore.logout();
          company.subscribe((v) => {
            replace(`/login/${v.url}`);
          });
          return;
        }
      }
    }

    return res;
  },
  (err) => {
    console.log(err.message + "--->>>" + err.config.url);
    return err;
  }
);

// 요청 후 처리
axios.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    console.log(err.message + "--->>>" + err.config.url);
    alert("서버요청실패 새로고침 후 다시이용해주세요.");
    return err;
  }
);

export default axios;
