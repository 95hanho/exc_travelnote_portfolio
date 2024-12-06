<script>
  import { initTravelNote } from "../compositions/travel";
  import { company } from '../store/login';
  import { link, push } from 'svelte-spa-router';
  import Loding from "../components/loding.svelte";
	import { onMount } from "svelte";

  // 파라미터 객체
  export let params = {};

  let weekCount = 0;
  $: items = Array.from({length:weekCount}, (_, index) => index + 1);
  let weekList = [];


    let initResult;

    onMount(() => {
        initResult = initTravelNote($company.id).then((data) => {
            if(data.response_code === 200) {
                weekCount = data.list.length;
                weekList = data.list;

            }
            return data;
        })
    });
</script>

<main id="brandContent">
    <div class="inner_cont">
        <h1 class="page_tit">트레블노트 작성</h1>
        {#await initResult}
        <div class=inLoding>
            <Loding />
        </div>
        {:then initResult} 
        {#if initResult}
            {#if initResult.response_code !== 200}
            <h1 style="text-align: center;">준비중...</h1>
            {:else}
        <div class="mynote-tab_warp">
            <div class="tab-list_wrap col_4" role="tablist" aria-label="travel-note">
                {#each items as item, index}
                <button class="btn-tab_col" role="tab" aria-selected={params.week == item} aria-controls={`myNote${item}-tab`}
                on:click={() => push(`/travelnote/${index + 1}`)}>{item}주차</button>
                {/each}
            </div>

            {#each weekList as weekInfo, index}
            <div role="tabpanel" id={`myNote${index + 1}-tab`} 
                aria-labelledby={`myNote${index + 1}`}
                hidden={index + 1 == params.week ? undefined : "hidden"}>
                <ul class="mynote-list_wrap">
                    {#each weekInfo as program}
                    <li class="active">
                        <a use:link href={`/travelnote/${program.week}/${program.lecture_idx}`}>
                            <div class="shadow-box">
                                <div class="mynote-item_top">
                                    <strong class="item_label date">{program.sc_date.substring(5).replace(/-/g, '/')}</strong>
                                    <p class="item_tit">{program.program_title}</p>
                                </div>
                                <div class="mynote-item_body">
                                    {@html program.program_description}
                                </div>
                            </div>
                        </a>
                    </li>
                    {/each}
                </ul>
            </div>
            {/each}
        </div>
            {/if}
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