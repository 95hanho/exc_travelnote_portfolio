import { push, replace } from "svelte-spa-router";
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
  // 포폴 메인으로 가게 하기
  "/": wrap({
    asyncComponent: () => {
      push("/main/hanho");
      return false;
    }
  }),
  // 메인
  "/main/:company_url": wrap({
    component: Intro
    // asyncComponent: () => {
    //   //   push("/login?company_url=ojturl");
    //   return Login;
    // },
  }),
  "/login/:company_url": wrap({
    component: Login
  }),
  // 공지사항
  "/notice/:pageNum": wrap({
    asyncComponent: async () => {
      await loginUrlCheck();
      return Notice;
    }
  }),
  // 공지사항 디테일
  "/notice/:pageNum/:id": wrap({
    asyncComponent: async () => {
      await loginUrlCheck();
      return NoticeDetail;
    }
  }),
  // 공지사항 페이지넘 없을시
  "/notice": wrap({
    asyncComponent: async () => {
      replace("/notice/1");
      return null;
    }
  }),
  // 과정소개
  "/program": wrap({
    asyncComponent: async () => {
      await loginUrlCheck();
      return Program;
    }
  }),
  // 시간표
  "/schedule": wrap({
    asyncComponent: async () => {
      await loginUrlCheck();
      return Schedule;
    }
  }),
  // 트레블노트 조회
  "/travelnote/:week": wrap({
    asyncComponent: async () => {
      await loginUrlCheck();
      return Travelnote;
    }
  }),
  // 트레블노트 디테일
  "/travelnote/:week/:id": wrap({
    asyncComponent: async () => {
      await loginUrlCheck();
      return Travelwrite;
    }
  }),
  // 트레블노트 조회
  "/travelnote": wrap({
    asyncComponent: async () => {
      replace("/travelnote/1");
      return null;
    }
  }),
  // reflection
  "/reflection": wrap({
    asyncComponent: async () => {
      await loginUrlCheck();
      return Reflection;
    }
  }),
  "/notPage": wrap({
    component: NotPage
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
    }
  })
};

/// 로그인 정보유지
const loginUrlCheck = async () => {
  await loginStore.tokenCheck();
};
