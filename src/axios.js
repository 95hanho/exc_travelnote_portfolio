import axios from "axios";
import { company, loginStore } from "./store/login";
import { replace } from "svelte-spa-router";

// 토큰체크 안하는 url
const notTokenCheckUrl = [
  "/api/v1/auth/re-generator/refresh/token", // 토큰리프레시
  "/api/v1/auth/login", // 로그인
  "/api/v1/company/" // 초기 기업정보 가져오기
];

const instance = axios.create({
  // baseURL: "https://ds-api.exc.co.kr",
  baseURL: process.env.VITE_BASEURL
});

// 요청 전 처리
instance.interceptors.request.use(
  async (res) => {
    if (!notTokenCheckUrl.some((v) => res.url.startsWith(v))) {
      await loginStore.tokenCheck();
    }

    // if (aToken) res.headers["Expert-Access"] = aToken;

    return res;
  },
  (err) => {
    console.log(err.message + "--->>>" + err.config.url);
    return Promise.reject(err.response);
  }
);

// 요청 후 처리
instance.interceptors.response.use(
  (res) => {
    if (res.data.response_code == 400) {
      loginStore.logout();
      company.subscribe((v) => {
        replace(`/login/${v.url}`);
      });
    }

    return res;
  },
  (err) => {
    console.log(err.message + "--->>>" + err.config.url);
    alert("서버요청실패 새로고침 후 다시이용해주세요.");
    return Promise.reject(err.response.data);
  }
);

export default instance;
