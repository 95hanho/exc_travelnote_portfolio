import { replace } from "svelte-spa-router";
import { cookies } from "./cookie";
import { loginStore, company } from "./store/login";
import { wrap } from "svelte-spa-router/wrap";
import NotPage from "./views/notPage.svelte";
import Intro from "./views/intro.svelte";
import Login from "./views/login.svelte";
import Notice from "./views/notice.svelte";
import NoticeDetail from "./views/noticeDetail.svelte";
import Program from "./views/program.svelte";
import Reflection from "./views/reflection.svelte";
import Schedule from "./views/schedule.svelte";
import Travelnote from "./views/travelnote.svelte";
import Travelwrite from "./views/travelwrite.svelte";

export default {
  // 메인
  "/main/:company_url": wrap({
    component: Intro,
    // asyncComponent: () => {
    //   //   push("/login?company_url=ojturl");
    //   return Login;
    // },
  }),
  "/login/:company_url": wrap({
    component: Login,
  }),
  // 공지사항
  "/notice/:pageNum": wrap({
    asyncComponent: async () => {
      await tokenCheck();
      return Notice;
    },
  }),
  // 공지사항 디테일
  "/notice/:pageNum/:id": wrap({
    asyncComponent: async () => {
      await tokenCheck();
      return NoticeDetail;
    },
  }),
  // 공지사항 페이지넘 없을시
  "/notice": wrap({
    asyncComponent: async () => {
      replace("/notice/1");
      return null;
    },
  }),
  // 과정소개
  "/program": wrap({
    asyncComponent: async () => {
      await tokenCheck();
      return Program;
    },
  }),
  // 시간표
  "/schedule": wrap({
    asyncComponent: async () => {
      await tokenCheck();
      return Schedule;
    },
  }),
  // 트레블노트 조회
  "/travelnote/:week": wrap({
    asyncComponent: async () => {
      await tokenCheck();
      return Travelnote;
    },
  }),
  // 트레블노트 디테일
  "/travelnote/:week/:id": wrap({
    asyncComponent: async () => {
      await tokenCheck();
      return Travelwrite;
    },
  }),
  // 트레블노트 조회
  "/travelnote": wrap({
    asyncComponent: async () => {
      replace("/travelnote/1");
      return null;
    },
  }),
  // reflection
  "/reflection": wrap({
    asyncComponent: async () => {
      await tokenCheck();
      return Reflection;
    },
  }),
  "/notPage": wrap({
    component: NotPage,
  }),
  // 없는 페이지
  "/*": wrap({
    asyncComponent: () => {
      company.subscribe((v) => {
        if (v.id && v.url) {
          replace(`/login/${v.url}`);
        } else {
          replace(`/notPage`);
        }
      });
      return null;
    },
  }),
};

/// 로그인 정보유지
const tokenCheck = async () => {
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
    }
  } else {
    alert("로그인이 필요합니다.");
    company.subscribe((v) => {
      replace(`/login/${v.url}`);
    });
  }
};
