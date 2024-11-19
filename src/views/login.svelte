<script>
  import { onDestroy, onMount } from "svelte";
  import { uiLogin, initLogin, login, pwdSend, pwdChange } from "../compositions/user";
  import { replace, push, querystring } from 'svelte-spa-router';
  import { loginStore, company } from "~/store/login";

  // 파라미터 객체
  export let params = {};
//   const query = JSON.parse('{"' + decodeURI($querystring).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g,'":"') + '"}');

  let initData = {
    custom_id_placeholder:'',
    custom_pw_placeholder:'',
    custom_tom_title:''
  }

  // 로그인 파라미터
  const user = {
    id:'',
    pwd:'',
  }
  // test : kick9999 / 12345
  // test2 : kick8888 / 
  // 로그인 요소
  let idEle = null;
  let pwdEle = null;
  // 핸드폰 번호
  let phone = "";
  let phoneEle = null;
  // 비밀번호 변경
  let newPwd = "";
  let newPwdEle = null;
  let newPwdCheck = "";
  let newPwdCheckEle = null;
  let newPwdCheckAlert = false;
  let newPwdCheckAlertEle = null;

  // 토큰 잠시 저장용
  let access_token = null;
  let refresh_token = null;

  let duplPrevent = false; // 이중제출 방지

  // 비밀번호 재발급
  const pwdReIssueCheck = async () => {
    if(duplPrevent) return;
    duplPrevent = true;

    const phoneRegExp = /^[0-9]{10,11}$/;
    if(!phoneRegExp.test(phone)) {
        alert('전화번호 형식에 맞춰주세요.');
        phoneEle.focus();
    }
    else {
        const result = await pwdSend(phone, initData.company_id);
        phone = "";
        if(result.response_code === 200) {
            alert(result.msg);
            uiLogin.pwdFindClose();
        }
        else if(result.response_code === 400) alert(result.msg);
    }

    duplPrevent = false;
  }

  // 새 비밀번호 동일 확인
  const newPwdSame = () => {
    newPwdCheckAlert = true;
    if(newPwd != newPwdCheck) {
        newPwdCheckAlertEle.innerText = `입력하신 신규 비밀번호와 일치하지 않습니다.`;
        newPwdCheckAlertEle.className = "c_red";
    } else {
        newPwdCheckAlertEle.innerText = `입력하신 신규 비밀번호와 일치합니다.`;
        newPwdCheckAlertEle.className = "c_blue";
    }
  }

  // 로그인 전 체크
  const loginCheck = async () => {
    if(duplPrevent) return;
    duplPrevent = true;

    // 알림창 & 포커스
    if(!user.id) {
        alert('아이디를 입력해주세요.');
        idEle.focus();
    } else if(!user.pwd) {
        alert('비밀번호를 입력해주세요.');
        pwdEle.focus();
    } else {
        const result = await login(user, initData.company_id);
        if (result.response_code === 200) {
            loginStore.loginOn({
                access_token:result.access_token, 
                refresh_token:result.refresh_token
            });
            push('/program');
        } else if (result.response_code === 430) {
            // 입력하신 아이디 또는 비밀번호가 일치하지 않습니다.
            alert(result.msg);
        } else if (result.response_code === 210) {
            // 비밀번호 설정 필요
            access_token = result.access_token;
            refresh_token = result.refresh_token;
            uiLogin.pwdChangeOpen();
        }
    }
    duplPrevent = false;
  }
  
  // 비밀번호 변경 전 체크 
  const pwdChangeCheck = async () => {
    if(!newPwd) {
        alert('신규 비밀번호를 입력해주세요.');
        newPwdEle.focus();
    } else if(!newPwdCheck) {
        alert('신규 비밀번호 확인을 입력해주세요.');
        newPwdCheckEle.focus();
    } else if(newPwd != newPwdCheck) {
        alert("입력하신 신규 비밀번호와 일치하지 않습니다.");
        newPwdCheckEle.focus();
    } else {
        const result = await pwdChange(user.id, initData.company_id, newPwd);
        if(result.response_code === 200) {
            alert('비밀번호가 변경되었습니다.');
            uiLogin.pwdChangeClose();
        } else {
            alert('서버 오류로 나중에 다시 시도해주세요.');
        }
    }
  }

    $:if(params.company_url) {
        console.log(123);
        init();
    }

    const init = async () => {
        document.getElementsByTagName('body')[0].id = 'pageLogin';
        const result = await initLogin(params.company_url);
        if(result.response_code === 200) {
            for (let key in result.data) initData[key] = result.data[key];
            initData = initData;
            if(!$company.id || ($company.url && $company.url !== params.company_url)) {
                company.init({
                    id:initData.company_id,
                    url:params.company_url,
                });
            }
        } else {
            alert('잘못된 url로 접속하였습니다.\n접속기록있을 시 로그인 페이지로 갑니다.');
            replace('/');
        }

        // TEST용
        if($querystring === 'test') {
            user.id = 'kick9999',
            user.pwd = '12345'
        }
    }

    onDestroy(() => {
        document.getElementsByTagName('body')[0].id = '';
    });

</script>

<div class="login_wrap">
    <header class="login_head">
        <h1 id="loginLogo" class="head_logo">
            <a href="#" class="link_logo" on:click|preventDefault>우리의 여행을 기록하는 TRAVEL NOTE</a>
        </h1>
    </header>
    <main class="login_body">
        <div class="login_body-wrap">
            <div class="login_body-intro">
                <h2 class="login_body-logo">
                    <img src={initData.company_logo} alt="">
                </h2>
                <p class="login_body-text">여러분 <br />환영합니다</p>
            </div>
            <form action="#">
                <fieldset>
                    <legend class="sr_only">로그인양식</legend>
                    <div class="input_box-wrap">
                        <label>
                            <input type="text" name="user_id" title="아이디 입력" 
                            placeholder={`아이디(${initData.custom_id_placeholder})를 입력해주세요.`}
                            bind:value={user.id} bind:this={idEle}>
                        </label>
                    </div>
                    <div class="input_box-wrap">
                        <label>
                            <input type="password" name="user_pw" title="비밀번호 입력" 
                            placeholder={`비밀번호(${initData.custom_pw_placeholder})를 입력해주세요.`} 
                            autocomplete="off"
                            bind:value={user.pwd} bind:this={pwdEle}>
                        </label>
                    </div>
                    <div class="tail_button-wrap">
                        <button type="button" class="btn_large ty_blue"
                        on:click={loginCheck}>LOGIN</button>
                    </div>
                    <div class="tail_text-wrap">
                        <a href="#none" class="c_blue" aria-haspopup="dialog" data-popup="mbLayerPopup1" on:click|preventDefault={uiLogin.pwdFindOpen}>비밀번호가 기억나지 않으신가요?</a>
                    </div>
                </fieldset>
            </form>
        </div>
        <div class="login_body-end">

        </div>
    </main>
</div>

<!-- 레이어팝업 [핸드폰번호 입력] -->
<section class="wrap-layer-popup type_w_100" data-popup="mbLayerPopup1" role="dialog">
    <div class="inner-layer-popup">
        <div class="wrap-layer-popup-title" tabindex="0">
            <div class="popup-center-title popup-mb-title">
                <h1 class="ty_none_ico">
                    <span class="c_sky">핸드폰 번호를 입력하시면</span> <br />
                    임시 비밀번호를 문자<span class="c_sky">로 보내드립니다.</span>
                </h1>
            </div>
        </div>
        <div class="layer-popup-contents">
            <div class="inner popup-mb-inner">
                <div class="input_box-wrap">
                    <label>
                        <input type="text" name="user_phone" title="핸드폰 번호 입력" placeholder="핸드폰 번호 ‘-’없이 입력" class="ty_gray" bind:value={phone} bind:this={phoneEle}>
                    </label>
                </div>

                <div class="inform_box-wrap">
                    
                </div>
            </div>
        </div>
        <div class="layer-popup-bottom popup-mb-tail">
            <button class="btn_large ty_blue" aria-haspopup="dialog" data-popup="mbLayerPopup2" on:click={pwdReIssueCheck}>비밀번호 재발급</button>
            <!-- <button popup-close="mbLayerPopup1">현재 팝업 닫기</button> -->
        </div>
        <button class="btn-layer-close" popup-close="mbLayerPopup1" on:click={uiLogin.pwdFindClose}><span class="hidden">현재 팝업 닫기</span></button>
    </div>
</section>
<!--// 레이어팝업 [핸드폰번호 입력] -->

<!-- 레이어팝업 [비밀번호 변경] -->
<section class="wrap-layer-popup type_w_100" data-popup="mbLayerPopup2" role="dialog">
    <div class="inner-layer-popup">
        <div class="wrap-layer-popup-title" tabindex="0">
            <div class="popup-center-title popup-mb-title">
                <h1>
                    <i class="ico_comm ico_password"></i>
                    <span class="c_sky">보안을 위해 최초 접속시</span> <br />
                    기존 비밀번호를 <span class="c_sky">변경해주세요.</span>
                </h1>
            </div>
        </div>
        <div class="layer-popup-contents">
            <form action="#">
                <div class="inner popup-mb-inner">
                    <!-- <div class="input_box-wrap">
                        <label>
                            <input type="password" name="user_pw" title="기존 비밀번호 입력" placeholder="기존 비밀번호 입력" class="ty_gray" autocomplete="off">
                        </label>
                    </div> -->

                    <div class="input_box-wrap">
                        <label>
                            <input type="password" name="user_pw_new1" title="신규 비밀번호 입력" placeholder="신규 비밀번호 입력" class="ty_blue" autocomplete="off" 
                            bind:value={newPwd} 
                            bind:this={newPwdEle}
                            on:keyup={newPwdSame}>
                        </label>
                    </div>

                    <div class="input_box-wrap">
                        <label>
                            <input type="password" name="user_pw_new2" title="신규 비밀번호 확인" placeholder="신규 비밀번호 확인" class="ty_blue" autocomplete="off" 
                            bind:value={newPwdCheck} 
                            bind:this={newPwdCheckEle}
                            on:keyup={newPwdSame}>
                        </label>
                    </div>

                    <div class="inform_box-wrap">
                        <p class="c_red" bind:this={newPwdCheckAlertEle}></p>
                    </div>
                </div>
            </form>
        </div>
        <div class="layer-popup-bottom popup-mb-tail">
            <button class="btn_large ty_blue" popup-close="mbLayerPopup2" popup-close-all="true" on:click={pwdChangeCheck}>확인</button>
            <!-- <button popup-close="mbLayerPopup1">현재 팝업 닫기</button> -->
        </div>
        <button class="btn-layer-close" popup-close="mbLayerPopup2" on:click={() => {
            uiLogin.pwdChangeClose();
            loginStore.loginOn({
                access_token, 
                refresh_token
            });
            push('/program');
        }}><span class="hidden" >현재 팝업 닫기</span></button>
    </div>
</section>
<!--// 레이어팝업 [비밀번호 변경] -->