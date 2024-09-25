<script>
	import { link } from 'svelte-spa-router';
  import image1 from '~/assets/images/travelnote_intro.png'
	import { company } from '../store/login';
	import { getProgramImage } from '../compositions/common';

  let programImageAwait = getProgramImage($company.id);
</script>

<main id="brandContent">
  <div class="inner_cont">
    <h1 class="page_tit">과정소개</h1>
    <div class="guide--wrap">
      <ul class="guide--list">
        <li>
          <div class="cont--box">
            <a use:link href="/travelnote">
              {#await programImageAwait then { data }}
              {#if data.data.program_detail_img_url}
              <img src={data.data.program_detail_img_url} alt="">
              {:else}
              <h4>사진 없음...</h4>
              {/if}
              {/await }
            </a>
          </div>
        </li>
      </ul>
    </div>
  </div>
</main>

<style>
  a {
    display: inline-block;
    width:100%;
    height: 100%;
  }
  .guide--wrap {
    padding-bottom: 50px;
  }
</style>