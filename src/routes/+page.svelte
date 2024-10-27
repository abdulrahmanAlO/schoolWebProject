<script lang="ts">
  import { goto } from "$app/navigation";
  import type { PageData } from "./$types";

  export let data: PageData;
  function changeWindow(location: string) {
    goto("/"+location)
  }
</script>

<h1>School Project</h1>

<div class="center">
  {#each data.lectures as lesson}
    <button class="edublock" on:click={() => changeWindow(lesson)}>{lesson}</button>
  {/each}
</div>

<style>
  div.center {
    display: flex;
    justify-content: center;
    gap: 10px;
  }
  button.edublock {
    padding: 20px;
    background-color: cornflowerblue;
    cursor: pointer;
  }
</style>
