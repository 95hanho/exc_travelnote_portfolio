<script>
	import { menu, top_title, top_title_strong } from '~/store/menu';
  import { loginStore, company } from "~/store/login";
  import { push, link, location } from 'svelte-spa-router';
  import { useMenu } from '../compositions/common';

  const { uiMenu } = useMenu();

  let backUrlstr = '';

  $: {
    if($location.startsWith('/travelnote') || $location.startsWith('/notice')) {
        let backUrl = $location.split('/');
        backUrl.pop();
        backUrlstr = backUrl.join('/');
    }
  }

  let menuList = [];
  $: if($menu) menuList = $menu;

</script>

<header id="brandHead">
    <div class="inner_head">
        <h1 id="brandLogo" class="head_logo">
            <a use:link href="/program">{$top_title}
                <strong>{$top_title_strong}</strong>
            </a>
        </h1>
        <nav id="brandGnb">
            <h2 class="tit_gnb">
                <button type="button" class="btn_menu"
                on:click={uiMenu.open}>
                    <span class="sr_only">주요메뉴 열기/닫기</span>
                    <span class="bar_1"></span>
                    <span class="bar_2"></span>
                    <span class="bar_3"></span>
                </button>
            </h2>
            <a href="#none" class="btn-mb_log"
                on:click|preventDefault={() => {
                    loginStore.logout();
                    push(`/login/${$company.url}`);
                }}>로그아웃</a>
            <aside class="gnb_container">
                <div class="gnb_depths">
                    <ul class="gnb-1depth_list">
                        {#each menuList as me, index}
                            <li><a use:link 
                                href={`/${me.code}`} 
                                class={`gnb-1depth_item item${index + 1} active`}                                 
                                on:click={uiMenu.close}>{me.name}</a></li>
                        {/each}
                        
                        <!-- <li><a use:link href="/program" class="gnb-1depth_item item2"
                            on:click={uiMenu.close}>과정소개</a></li>
                        <li><a use:link href="/schedule" class="gnb-1depth_item item3"
                            on:click={uiMenu.close}>시간표</a></li>
                        <li><a use:link href="/travelnote/1" class="gnb-1depth_item item4"
                            on:click={uiMenu.close}>트레블노트 작성</a></li>
                        <li><a use:link href="/reflection" class="gnb-1depth_item item5"
                            on:click={uiMenu.close}>Reflection</a></li> -->
                    </ul>
                </div>
                <div class="gnb_footer">
                    <button type="button" class="btn_menu"
                    on:click={uiMenu.close}>
                        <span class="sr_only">주요메뉴 닫기</span>
                        <span class="bar_1"></span>
                        <span class="bar_2"></span>
                        <span class="bar_3"></span>
                    </button>
                </div>
            </aside>
        </nav>

        <div class="nav-page--back">
            <a href="#none" class="btn-page--back"
            on:click|preventDefault={() => push(backUrlstr)}>뒤로가기</a>
        </div>
    </div>
</header>