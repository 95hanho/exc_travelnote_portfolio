<script>
    import { location } from "svelte-spa-router";
    import { uiTravel } from "../compositions/travel";
    import { content, sc_datetime, status, innerFile, limit, sc_id } from "../store/modal";
	import { company } from "../store/login";
	import { saveReflect, uiReflect } from "../compositions/reflection";

    $: curDate = new Date($sc_datetime);
    $: dateObj = {
      year:curDate.getFullYear(),
      month: curDate.toDateString().substring(4, 7),
      day:changeDay(curDate.getDay()),
      date: curDate.getDate(),
    };

    let contentTxt = "";
    let contentImg = "";

    $: if($status) {
        if($status === 'imgOpen') {
            contentImg = $content;
            document.getElementById('preview').src = contentImg;
            if(!contentImg) document.getElementsByClassName('frame_g')[0].className = 'frame_g';
            innerFile.set(null);
            status.set('');
        } else if($status === 'textOpen') {
            alertOn = false;
            contentTxt = $content;
            // enterLeng = $content.match(/\n/g) ? $content.match(/\n/g).length : 0;
            enterLeng = contentTxt.match(/\n/g) ? contentTxt.match(/\n/g).length : 0;
            limitCount = $limit === 1000 ? 10 : 4;
            status.set('');
        }
    }

    let fileBtn = null;
    let fileBtn2 = null;

    let alertOn = false;
    let enterLeng = 0;
    let limitCount = 0;

    const readURL = (e) => {
        const target = e.target;
        if (target.files && target.files[0]) {
            let reader = new FileReader();
            reader.onload = function(e) {
            contentImg = e.target.result; 
            // document.getElementById('preview').src = e.target.result;
            document.getElementsByClassName('frame_g')[0].className = 'frame_g on';
            };
            reader.readAsDataURL(target.files[0]);
            innerFile.set(target.files[0]);
        } else {
            contentImg = '';
            // document.getElementById('preview').src = "";
            document.getElementsByClassName('frame_g')[0].className = 'frame_g';
            innerFile.set(null);
        }
    }

    const changeDay = (day) => {
      switch(day) {
        case 0: return 'Sunday';
        case 1: return 'Monday';
        case 2: return 'Tuesday';
        case 3: return 'Wednesday';
        case 4: return 'Thursday';
        case 5: return 'Friday';
        case 6: return 'Saturday';
      }
    }

    let lineLimit = true;
    const lineLimit_calc = () => {
        enterLeng = contentTxt.match(/\n/g) ? contentTxt.match(/\n/g).length : 0;
        if(enterLeng <= limitCount) lineLimit = true;
        else lineLimit = false;
    }

</script>

{#if $location.startsWith('/travelnote')}
<section class="wrap-layer-popup type_w_100" data-popup="lyNoteWrite1" role="dialog">
  <div class="inner-layer-popup">
    <div class="wrap-layer-popup-title" tabindex="0">
      <div class="popup-center-title popup-travel-title">
        {#if $status === 'textOpen' && $limit !== 0}
        <h3>글자제한) 엔터:{enterLeng}/{limitCount}, 텍스트:{`${contentTxt.length}/${$limit}`}</h3>
        {/if}
      </div>
    </div>
    <div class="layer-popup-contents">
      <div class="inner popup-travel-inner">
        <textarea placeholder="입력해주세요."
        bind:value={contentTxt}
        on:keyup={lineLimit_calc} 
        on:keydown={lineLimit_calc}
          rows={$limit === 1000 ? 10 : 4}></textarea>
        <p style="color:red">{alertOn? "* 최대 글자 수를 초과하였습니다.": ""}</p>
        <p style="color:red">{!lineLimit? "* 최대 라인 수를 초과하였습니다.": ""}</p>
      </div>
    </div>
    <div class="layer-popup-bottom popup-travel-tail single">
              <!-- <button class="btn_medium ty_gray"><i class="ico_comm ico_camera"></i>사진 업로드</button> -->
              <button class="btn_medium ty_sky" 
              aria-haspopup="dialog" 
              data-popup="lyNoteWrite2"
              on:click={() => {
                $content = contentTxt.trim();
                setTimeout(() => {
                  lineLimit_calc();
                  if(!lineLimit) {
                    return;
                  } else if($limit !== 0 && contentTxt.length > $limit) {
                    alertOn = true;
                  } else {
                    status.set("save");
                    uiTravel.writeClose();
                  }
                }, 200);
              }}>
                <i class="ico_comm ico_talk"></i>
                저장
              </button>
      <!-- <button popup-close="mbLayerPopup1">현재 팝업 닫기</button> -->
    </div>
    <button class="btn-layer-close" popup-close="lyNoteWrite1"
    on:click={() => {
      uiTravel.writeClose();
      status.set("");
      }}><span class="hidden">현재 팝업 닫기</span></button>
  </div>
</section>
<section class="wrap-layer-popup type_w_100" data-popup="lyNoteWrite2" role="dialog">
  <div class="inner-layer-popup">
    <div class="wrap-layer-popup-title" tabindex="0">
      <div class="popup-center-title popup-travel-title">
      </div>
    </div>
    <div class="layer-popup-contents">
      <div class="inner popup-travel-inner">
        <div class="photo-upload--wrap">
            <!-- 사진이 없을 경우 { -->
            {#if !contentImg}
            <p class="notice_txt">{$innerFile ? "등록된 사진" :"사진을 등록해주세요."}</p>
            <div class="frame_g">
                <i class="ico_camera"></i>
                <span>사진없음</span>
                <input type="file" accept="image/*" bind:this={fileBtn}
                on:change={(e) => {
                  readURL(e);
                }}>
                <!-- <input type="file" 
                accept="file_extension|audio/*|video/*|image/*|media_type" 
                bind:this={fileBtn}
                on:change={(e) => {
                  readURL(e);
                }}> -->
                <div class="photo">
                  <img id="preview" src={contentImg} alt="">
                </div>
            </div>
            {:else}
            <!-- 사진이 있을 경우 { -->
            <p class="notice_txt">등록된 사진</p>
            <div class="frame_g on">
                <i class="ico_camera"></i>
                <span>사진없음</span>
                <input type="file" accept="image/*" bind:this={fileBtn2}
                on:change={(e) => {
                  readURL(e);
                }}>
                <!-- <input type="file" 
                accept="file_extension|audio/*|video/*|image/*|media_type" 
                bind:this={fileBtn}
                on:change={(e) => {
                  readURL(e);
                }}> -->
                <div class="photo">
                  <img id="preview" src={contentImg} alt="등록된사진">
                </div>
            </div>
            {/if}
        </div>
      </div>
    </div>
    <div class="layer-popup-bottom popup-travel-tail">
      <button class="btn_medium ty_gray" 
      on:click={() => {
        if(!contentImg) {
          fileBtn.click();
        } else {
          fileBtn2.click();
        }
      }}>
        <i class="ico_comm ico_camera"></i>
        사진 업로드
      </button>
      <button class="btn_medium ty_sky" 
      popup-close="mbLayerPopup2" 
      popup-close-all="true"
      on:click={() => {
        uiTravel.imgClose();
        if($innerFile) status.set('imgSave');
      }}>
        <i class="ico_comm ico_talk"></i>
        저장
      </button>
      <!-- <button popup-close="mbLayerPopup1">현재 팝업 닫기</button> -->
    </div>
    <button class="btn-layer-close" popup-close="lyNoteWrite2"
    on:click={uiTravel.imgClose}>
      <span class="hidden">현재 팝업 닫기</span>
    </button>
  </div>
</section>
{:else if $location.startsWith('/reflection')}
    <section class="wrap-layer-popup type_w_100" data-popup="lyReflection1" role="dialog">
      <div class="inner-layer-popup">
        <div class="wrap-layer-popup-title" tabindex="0">
          <div class="popup-center-title popup-rf-title">
            <h1>
              <i class="ico_comm ico_note2">글쓰기</i>
              <span class="day">{dateObj.day}</span> / {dateObj.month} {dateObj.date} / {dateObj.year}
            </h1>
          </div>
        </div>
        <div class="layer-popup-contents">
          <div class="inner popup-rf-inner">
            <textarea bind:value={$content}></textarea>
          </div>
        </div>
        <div class="layer-popup-bottom popup-travel-tail single">
          <button class="btn_medium ty_sky"
          on:click={() => {
            saveReflect($content, $sc_id, $company.id);
            uiReflect.popClose();
            }}><i class="ico_comm ico_talk"></i>저장</button>
        </div>
        <button class="btn-layer-close"
        on:click={() => {
          uiReflect.popClose();
          status.set("");
        }}><span class="hidden">현재 팝업 닫기</span></button>
      </div>
    </section>
{/if}
