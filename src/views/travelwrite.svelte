<script>
	import { content, sc_id, status, sc_idx, innerFile, limit } from './../store/modal.js';
    import { link } from 'svelte-spa-router';
    import { onMount, onDestroy } from "svelte";
    import { useTravel } from "../compositions/travel";
    import { company } from './../store/login.js';
    import '../assets/css/swiper.css';
    import Loding from "../components/loding.svelte";

    // 파라미터 객체
    export let params = {};

    const { uiTravel, initTravelWrite, saveTravel, saveTravelImg } = useTravel();

    let program_title = '';
    let program_sub_title = '';
    let main_imgList = [];
    let question_info = [];
    let limit_value = 0;

    $: if($status === "save") {
        saveTravel($content, $sc_id, $company.id);
        if(!$content) {
            question_info[$sc_idx].answer = false;
        } else {
            question_info[$sc_idx].answer = {};
            question_info[$sc_idx].answer.contents = $content;
        }
        question_info = question_info;
    }

    $: if($status === "imgSave"){
        saveTravelImg($innerFile, $sc_id, $company.id);
        question_info[$sc_idx].imgLoding = false;
        question_info = question_info;
    }

    $: if($status === 'saveComplete') {
        setTimeout(() => {
            status.set("");
            question_info[$sc_idx].answer = {};
            question_info[$sc_idx].answer.contents = $content;
            question_info[$sc_idx].imgLoding = true;
            question_info = question_info;
        }, 200)
    }

    const initResult = initTravelWrite(params.id);
    initResult.then((data) => {
        if(data.response_code === 200) {
            program_title = data.program_title;
            program_sub_title = data.program_sub_title;
            main_imgList = data.program_description_img;
            limit_value = data.limit_value;
            if(data.question_info) {
                data.question_info.map((v) => {
                    if(v.type === 'IMG') {
                        v.imgLoding = true;
                    }
                });
                question_info = data.question_info;
            }
            var mainSwiper = new Swiper('#brnSlide', {
                autoplay: false,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                slidesPerView: 'auto',
                spaceBetween: 10,
                centeredSlides: true, 
            });
        }
        
    });

    onMount(async () => {
        document.getElementsByTagName('body')[0].className = 'page-layout__sub';
    });
    onDestroy(() => {
        document.getElementsByTagName('body')[0].className = '';
    })
</script>

<main id="brandContent">
    <div class="inner_cont">
        <h1 class="page_tit">트레블노트 작성</h1>

        {#await initResult}
        <div class=inLoding>
            <Loding />
        </div>
        {:then initResult}
            {#if initResult.response_code !== 200}
            <h1 style="text-align: center;">준비중...</h1>
            {:else}
            <p class="page_top_msg type_blue">
                <i class="ico_comm ico_note3"></i>
                {program_sub_title}.  {program_title}
            </p>
    
            <div class="mynote-write_wrap">
                <div id="brnSlide" class="swiper-container">
                    <ul class="swiper-wrapper">
                        {#each main_imgList as mainImg}
                        <li class="swiper-slide">
                            <a href="/" use:link={{disabled: true}} class="swiper-slide_item">
                                <img src={mainImg} alt="">
                            </a>
                        </li>
                        {/each}
                    </ul>
                    {#if main_imgList.length > 1}
                    <div class="swiper-pagination type-color_gray"></div>
                    {/if}
                </div>
    
                <div class="mynote-question_wrap">
                    <ul class="mynote-question_list">
    
                        {#each question_info as question, index}
                        <li>
                            <div class="mynote-question_top">
                                <i class="ico_comm ico_question">Q</i>
                                <p class="mynote-question_txt">{question.title}</p>
                            </div>
    
    
                            <!-- 텍스트 형식 -->
                            <!-- 응답 X -->
                            {#if question.type === 'TEXT' && !question.answer}
                            <div class="mynote-answer_wrap type_empty">
                                <button class="btn_medium ty_blue" aria-haspopup="dialog" data-popup="lyNoteWrite1" 
                                on:click={() => {
                                    uiTravel.writeOpen();
                                    content.set('');
                                    sc_id.set(question.id);
                                    sc_idx.set(index);
                                    status.set('textOpen');
                                    limit.set(limit_value);
                                }}>
                                    <i class="ico_comm ico_write"></i>
                                    작성하기
                                </button>
                            </div>
                            <!-- 응답 O -->
                            {:else if question.type === 'TEXT' && question.answer}
                            <div class="mynote-answer_wrap">
                                <p class="mynote-answer_p">{@html question.answer.contents.replaceAll('\n', '<br/>')}</p>
                                <button
                                    class="bt-view_block"
                                    aria-haspopup="dialog"
                                    data-popup="lyReflection1"
                                    on:click={() => {
                                        uiTravel.writeOpen();
                                        content.set(question.answer.contents);
                                        sc_id.set(question.id);
                                        sc_idx.set(index);
                                        status.set('textOpen');
                                        limit.set(limit_value);
                                    }}
                                    >
                                    내용 자세히보기
                                </button>
                            </div>
                            <!-- 이미지 형식 -->
                            <!-- 응답 X -->
                            {:else if !question.imgLoding}
                            <div class=inLoding>
                                <Loding />
                            </div>
                            {:else if question.type === 'IMG' && !question.answer}
                            <div class="mynote-answer_wrap type_empty">
                                <button class="btn_medium ty_blue" 
                                aria-haspopup="dialog" 
                                data-popup="lyNoteWrite1" 
                                on:click={() => {
                                    uiTravel.imgOpen();
                                    content.set('');
                                    sc_id.set(question.id);
                                    sc_idx.set(index);
                                    status.set('imgOpen');
                                }}>
                                    <i class="ico_comm ico_write"></i>
                                    작성하기
                                </button>
                            </div>
                            <!-- 응답 O -->
                            {:else if question.type === 'IMG' && question.answer}
                            <div class="swiper-container">
                                <ul class="swiper-wrapper">
                                    <li class="swiper-slide">
                                        <a href="#" class="swiper-slide_item" 
                                        on:click|preventDefault>
                                            <img src={question.answer.contents} alt="사진없음">
                                        </a>
                                    </li>
                                </ul>
                                <!-- <div class="swiper-pagination type-color_gray"></div> -->
                                <button
                                    class="bt-view_block"
                                    aria-haspopup="dialog"
                                    on:click={() => {
                                        uiTravel.imgOpen();
                                        content.set(question.answer.contents);
                                        sc_id.set(question.id);
                                        sc_idx.set(index);
                                        status.set('imgOpen');
                                    }}>
                                </button>
                            </div>
                            {/if}
    
                        </li>
                        {/each}
                    </ul>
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