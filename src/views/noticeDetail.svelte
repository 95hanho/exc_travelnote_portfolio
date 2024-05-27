<script>
	import { company } from './../store/login.js';
	import { location, push } from 'svelte-spa-router';
    import { onDestroy, onMount } from "svelte";
    import { useNotice } from '../compositions/notice';
    import Loding from "../components/loding.svelte";
    import exampleImage from '~/assets/images/intro_background.jpg';

    export let params = {};

    const { initNoticeDetail } = useNotice();

  let noticeFnc = null;
  $: {
    noticeFnc = initNoticeDetail(params.id, $company.id);
  }

  let backUrlstr = '';
  $: {
    if($location.startsWith('/notice')) {
        let backUrl = $location.split('/');
        backUrl.pop();
        backUrlstr = backUrl.join('/');
    }
  }


    onMount(() => {
        document.getElementsByTagName('body')[0].className = 'page-layout__sub';
    });
    onDestroy(() => {
        document.getElementsByTagName('body')[0].className = '';
    });
</script>

<main id="brandContent">
    <div class="inner_cont">
        <h1 class="page_tit">공지사항</h1>
        {#await noticeFnc}
        <div class=inLoding>
            <Loding />
        </div>
        {:then noticeFnc} 
        <div class="board--wrap">
            <div class="board-view--head">
                <h2 class="board-view--tit">{noticeFnc.title}</h2>
                <span class="date">{noticeFnc.date}</span>
            </div>
            <div class="board-view--cont">
                {@html noticeFnc.content}
            </div>

            <div class="board--direct">
                <a href="#none" class="btn_medium ty_black" 
                on:click|preventDefault={() => {
                    push(backUrlstr);
                }}>목록</a>
            </div>
            <ul class="board--list view_post">
                {#if noticeFnc.prevInfo}
                <li>
                    <a href="#none" 
                    on:click|preventDefault={() => {
                        push(`/notice/${noticeFnc.prevInfo.this_page}/${noticeFnc.prevInfo.id}`);
                    }}>
                        <strong class="s_tit">이전글</strong>
                        <strong class="tit">{noticeFnc.prevInfo.title}</strong>
                        <span class="date">{noticeFnc.prevInfo.date}</span>
                    </a>
                </li>
                {/if}
                {#if noticeFnc.nextInfo}
                <li>
                    <a href="#none"
                    on:click|preventDefault={() => {
                        push(`/notice/${noticeFnc.nextInfo.this_page}/${noticeFnc.nextInfo.id}`);
                    }}>
                        <strong class="s_tit">다음글</strong>
                        <strong class="tit">{noticeFnc.nextInfo.title}</strong>
                        <span class="date">{noticeFnc.nextInfo.date}</span>
                    </a>
                </li>
                {/if}
            </ul>
        </div> 
        {/await}
        

    </div>
</main>

<style>
     .inLoding {
        width:100%;
        text-align: -webkit-center;
    }
</style>