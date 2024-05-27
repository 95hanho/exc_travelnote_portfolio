<script>
	import { content, status, sc_idx } from './../store/modal.js';
  import { useReflection } from "../compositions/reflection";
  import { company } from '../store/login';
  import Loding from "../components/loding.svelte";
  import RefectionInner from '../components/refectionInner.svelte';

  const { initReflection } = useReflection();

  let reflectList = [];
  let todayInfo = null;
  let curDate = null;

  const separMonth = (datetime) => {
    if(curDate != datetime.substring(0, 7)) {
      curDate = datetime.substring(0, 7);
      return true;
    } else {
      return false;
    }
  }

  $: if($status === "save") {
      if($sc_idx === -1) {
        todayInfo.reflection_content = $content;
        todayInfo = todayInfo;
      } else {
        reflectList[$sc_idx].reflection_content = $content;
        reflectList = reflectList;
      }
      curDate = null;
      status.set('');
  }

  let initResult = initReflection($company.id);
  initResult.then((data) => {
    if(data.response_code === 200) {
      const now = new Date().toISOString().substring(0, 10);
      // 오늘값이 있으면 따로 저장하기
      for (let i in data.list) {
        data.list[i].init = false;
        if(separMonth(data.list[i].sc_datetime)) {
          data.list[i].init = true;
        }
      }
      reflectList = data.list;
      if(data.today_info) todayInfo = data.today_info;
    }
  });

</script>

<main id="brandContent">
  <div class="inner_cont">
    <h1 class="page_tit">Reflection</h1>
    {#await initResult}
    <div class=inLoding>
      <Loding />
    </div>
    {:then initResult}
      {#if initResult.response_code !== 200}
      <h1 style="text-align: center;">준비중...</h1>
      {:else}
      <p class="page_top_msg type_violet">
        <i class="ico_comm ico_note1"></i>{initResult.reflection_title}
      </p>
      <div class="reflection-list_wrap">
        <ul class="reflection_list">
          {#if todayInfo}
          <li style="box-shadow: none;">
            <h2 class=list_date--tit>TODAY</h2>
          </li>
          <RefectionInner reflect={todayInfo} reflectIndex={-1}/>
          {/if}
        {#each reflectList as reflect, index}
          {#if reflect.init}
          <li style="box-shadow: none;">
              <h2 class="list_date--tit">{reflect.sc_datetime.substring(0, 7)}</h2>
          </li>
          {/if}
          <RefectionInner reflect={reflect} reflectIndex={index}/>
        {/each} 
        </ul>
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
  .writeOff {
    display: none;
  }
  .reflection_list {
    padding-bottom: 64px;
  }
</style>