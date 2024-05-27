<script>
    import { useSchedule } from '../compositions/schedule.js';
    import { onMount } from "svelte";
    import { company } from '../store/login.js'
  import Loding from '../components/loding.svelte';

  const { uiSchedule, initSchedule, getScheduls } = useSchedule();

  let dateList = [];
  let scheduleObj = {};
  let list_title = '';
  let curSchedule = '';

  const monthPrev = () => {
    getScheduls(dateList);
  }
  const monthNext = () => {
    getScheduls(dateList);
  }

  let initResult = initSchedule($company.id);
  initResult.then((data) => {
    if(data.response_code === 200) {
        list_title = data.list_title;
        data.list.map((v) => {
            const date = v.sc_date_build.replaceAll('-', '/');
            dateList.push(date);
            scheduleObj[date] = v.html_raw;
        });
        new Lightpick({
            field: document.getElementById('calendar1'),
            firstDay: 0,
            singleDate: true,
            repick: true,
            startDate: new Date(),
            inline: true,
            onSelect: (date) => {
                getScheduls(dateList);
                //document.getElementById('result-1').innerHTML = date.format('Do MMMM YYYY');
                const selectedMonth = date.format('YYYY/MM/DD');
                curSchedule = scheduleObj[selectedMonth] || '';
            },
            onMonthsChange: (month) => {
                getScheduls(dateList);
            },
            onYearsChange(a, b, c) {
                getScheduls(dateList);
            },
            onSelectStart() {
            },
            onOpen() {
                const today = new Date();
                const month = today.getMonth() + 1;
                const formatToday = `${today.getFullYear()}/${month < 10 ? '0' + month : month}/${today.getDate()}`;
                curSchedule = scheduleObj[formatToday] || '';
                getScheduls(dateList);
            },
        });
    }
    
  });
</script>

<main id="brandContent">
    <div class="inner_cont">
        <h1 class="page_tit">시간표</h1>

        <div class="calendar-body_wrap">
            <!-- <p id="result-1">&nbsp;</p> -->
            <input type="text" id="calendar1" class="form-control form-control-sm" style="display: none;"/>
        </div>

        <div style="visibility: hidden;height:0px;">
            <button on:click={monthPrev} class="custom_prev">prev</button>
            <button on:click={monthNext} class="custom_next">next</button>
        </div>

        <div class="calendar-list_wrap">
            {#await initResult}
            <div class=inLoding>
                <Loding />
            </div>
            {:then initResult} 
                {#if initResult.response_code !== 200}
            <h1 style="text-align: center;">준비중...</h1>
                {:else}
                <h2 class="calendar-list_tit">{list_title}</h2>
                {@html curSchedule}
                {/if}
            {/await}
        </div>

    </div>
</main>

<style>
    .inLoding {
        width:100%;
        text-align: -webkit-center;
    }
</style>