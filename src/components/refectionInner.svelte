<script>
	import { content, sc_id, sc_datetime, sc_idx } from './../store/modal.js';
    import { useReflection } from "../compositions/reflection";

    const { uiReflect } = useReflection();

    export let reflect = {};
    export let reflectIndex = -1;

    const getDateAndDay = (datetime) => {
        const date = new Date(datetime);

        return {
        date:date.toString().substring(0, 3).toUpperCase(),
        day:date.toString().substring(8, 10)
        }
    }
</script>


<li>
    <div class="date_wrap">
        {#await getDateAndDay(reflect.sc_datetime) then datetime}
        <span class="txt">{datetime.date}</span>
        <span class="num">{datetime.day}</span>
        {/await}
    </div>
    <!-- 컨텐츠가 있을 시 -->
    {#if reflect.reflection_content}
    <div class="cont_wrap">
        <p class="txt">{reflect.reflection_content}</p>
    </div>
    <button
        class="bt-view_block"
        aria-haspopup="dialog"
        data-popup="lyReflection1"
        on:click={() => {
        uiReflect.popOpen();
        sc_id.set(reflect.sc_id);
        content.set(reflect.reflection_content);
        sc_datetime.set(reflect.sc_datetime);
        sc_idx.set(reflectIndex);
        }}>
        내용 자세히보기
    </button>
    <!-- 컨텐츠가 비었을 시 -->
    {:else}
    <div class="cont_wrap dir-write_wrap">
        <div class="bt_write">
        <i class="ico_comm ico_write"></i>작성하기
        </div>
    </div>
    <button
        class="bt-view_block"
        aria-haspopup="dialog"
        data-popup="lyReflection1"
        on:click={() => {
        uiReflect.popOpen();
        sc_id.set(reflect.sc_id);
        content.set('');
        sc_datetime.set(reflect.sc_datetime);
        sc_idx.set(reflectIndex);
        }}>
    </button>
    {/if}
</li>