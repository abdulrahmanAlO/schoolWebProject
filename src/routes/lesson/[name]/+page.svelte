<script lang="ts">
  import ComponentA from "$lib/components/ComponentA.svelte";
  import type { PageData } from "./$types";

  export let data: PageData;
  function getContent(key: string) {
    return data.lesson[key as keyof typeof data.lesson];
  }
  console.log("frontend");
  
</script>

{#each Object.keys(data.lesson) as key}
  <div>
    {key}: {getContent(key)}
  </div>
{/each}

<ComponentA></ComponentA>
