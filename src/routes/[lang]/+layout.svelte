<script lang="ts">
  import Header from "$lib/components/Header.svelte";
  import type { Snippet } from "svelte";
  import type { LayoutData } from "./$types";
  import { window_height, window_width } from "$lib/stores/window.store";
  let {data, children}: {data: LayoutData, children: Snippet} = $props()
</script>
<div class="page" bind:clientHeight={$window_height}>
  <Header lesson_topic={data.lesson} url={data.url.pathname}/>
  <div class="head" bind:clientWidth={$window_width}>
    {@render children()}
  </div>
</div>
<style>
  div.page {
    height: 100%;
    overflow-x: hidden;
  }
  div.head {
    width: 100%;
    position: relative;
  }
</style>