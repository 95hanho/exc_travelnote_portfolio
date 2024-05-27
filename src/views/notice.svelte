<script>
	import { company } from './../store/login.js';
  import { useNotice } from '../compositions/notice';
  import Loding from '../components/loding.svelte';
  import { push, replace } from 'svelte-spa-router';

    export let params = {};

    let noticeFnc = null;

    const { initNotice } = useNotice();

    let totalPage = 1;

    $: {
        noticeFnc = initNotice($company.id, params.pageNum);
        noticeFnc.then((data) => {
            if(data.response_code === 200) {
                totalPage = Math.ceil(data.total_record / 8);
            }
        });
    }

</script>

<main id="brandContent">
  <div class="inner_cont">
    <h1 class="page_tit">공지사항</h1>
            {#await noticeFnc}
            <div class=inLoding>
                <Loding />
            </div>
            {:then noticeFnc} 
                {#if noticeFnc.response_code !== 200}
                <h1 style="text-align: center;">준비중...</h1>
                {:else}
                <div class="board--wrap">
                    <ul class="board--list">
                        {#each noticeFnc.list as notice}
                        <li>
                            <a href="#none" on:click|preventDefault={() => {
                                push(`/notice/${params.pageNum}/${notice.id}`);
                            }}>
                                <strong class="tit">{notice.title}</strong>
                                <span class="date">{notice.date}</span>
                            </a>
                        </li>
                        {/each}
                    </ul>
                    <div class="board--paging">
                        <div class="inner">
                            <a href="#none" on:click|preventDefault={() => {
                                if(params.pageNum > 1) 
                                    replace(`/notice/${Number(params.pageNum) - 1}`);
                            }}>◀</a> 
                            <span>{params.pageNum} / {totalPage}</span>
                             <a href="#none" on:click|preventDefault={() => {
                                if(params.pageNum < totalPage)
                                    replace(`/notice/${Number(params.pageNum) + 1}`); 
                             }}>▶</a>
                        </div>
                    </div>
                </div>
                {/if}
            
            {/await}

            
            

  </div>
</main>

<style>
.inLoding {
    width:100%;
    text-align: -webkit-center;
}
</style>