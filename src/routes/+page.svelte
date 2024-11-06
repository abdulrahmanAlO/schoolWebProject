<script lang="ts">
  import { goto, preloadData } from "$app/navigation";
  import type { PageData } from "./$types";

  export let data: PageData;
  function changeWindow(location: string) {
    goto("/"+location)
  }
  function preloadlesson(lesson: string) {
    console.log(lesson);
    
    preloadData(lesson)
  }
</script>

<div class="center">
  {#each data.lectures as lesson}
    <button class="edublock" on:mouseenter={()=>preloadlesson(lesson)} on:click={() => changeWindow(lesson)}>{lesson}</button>
  {/each}
</div>

<style>
  div.center {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    height: 1000px;
  }
  button.edublock {
    padding: 20px;
    padding-top: 40px;
    padding-bottom: 40px;
    background-color: cornflowerblue;
    height: fit-content;
    cursor: pointer;
    font-size: larger;
  }
</style>
