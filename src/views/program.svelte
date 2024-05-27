<script>
	import { link } from 'svelte-spa-router';
  import image1 from '~/assets/images/travelnote_intro.png'
</script>

<main id="brandContent">
  <div class="inner_cont">
    <h1 class="page_tit">과정소개</h1>
    <div class="guide--wrap">
      <ul class="guide--list">
        <li>
          <div class="cont--box">
            <a use:link href="/travelnote">
              <img src={image1} alt="">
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