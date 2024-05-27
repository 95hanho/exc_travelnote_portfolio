<script>
    import { replace } from 'svelte-spa-router';
    import { onDestroy, onMount } from "svelte";

  export let params = {};

    onMount(() => {
        document.getElementsByTagName('body')[0].id = 'pageIntro';
        setTimeout(() => {
            document.getElementsByClassName('intro--wrap')[0].className = 'intro--wrap';
        }, 300);
        setTimeout(() => {
            replace(`/login/${params.company_url}`);
        }, 5000);
    });
    onDestroy(() => {
        document.getElementsByTagName('body')[0].id = '';
    });
</script>

<div class="intro--wrap hide" on:click={() => {
    replace(`/login/${params.company_url}`);
}}>
    <div class="intro--logo-wrap">
    <h1 class="intro--logo">우리의여행을 기록하는 travel note</h1>
    </div>
</div>