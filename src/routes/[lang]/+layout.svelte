<script lang="ts">
  import Header from "$lib/components/Header.svelte";
  import type { Snippet } from "svelte";
  import type { LayoutData } from "./$types";
  let {data, children}: {data: LayoutData, children: Snippet} = $props()
</script>
<div>
  <Header lesson_topic={data.lesson} url={data.url.pathname}/>
  {@render children()}
</div>
<style>
  div {
    height: 100%;
  }
</style>