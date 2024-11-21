<script>
  import Router, { location } from 'svelte-spa-router';
  import routes from './routes';
  import { loginStore, company } from "~/store/login";
  import { menu } from "~/store/menu";
  import { onMount } from 'svelte';
	import { cookies } from './cookie.js';
  import Header from './components/header.svelte';
  import Modal from './components/modal.svelte';
  // import '/template/js/init.js';


  if(loginStore.getRtoken()) {
    loginStore.set(true);
  }

  // 회사 정보있고, 로그인돼있고, 메뉴없을 때 다시 받아오기
  $: if($company.id && $loginStore && !$menu) {
    menu.initMenu($company.id);
  }

  onMount(async () => {
    // 로그인 여부
    if(cookies.get('loginOn') === 'on') loginStore.set(true);
    // 회사 정보
    const curCompany = JSON.parse(localStorage.getItem("company")) || "";
    if(Object.keys(curCompany).length && !$company.id) company.set(curCompany);
  });
</script>

{#if $location.startsWith('/main') || $location.startsWith('/login')
|| $location.startsWith('/notPage')}
<Router {routes}/>
{:else}
<div id="brandWrap">
  <Header />
  <Router {routes} />
  <Modal />
</div>
{/if}

<style>
</style>
