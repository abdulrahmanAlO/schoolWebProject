<script lang="ts">
  import { goto, preloadData } from "$app/navigation";
  import type { PageData } from "./$types";

  export let data: PageData;
  function changeWindow(location: string) {
    goto("/lesson/"+location)
  }
  function preloadlesson(lesson: string) {
    console.log(lesson);
    
    preloadData(lesson)
  }
</script>

<div class="center">
  {#each data.lectures as lesson}
    <button class="edublock" on:click={() => changeWindow(lesson)}>{lesson}</button>
  {/each}
</div>

<style>
  div.center {
    margin-top: 13em;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 10px;
  }
  button.edublock {
    border: 0;
    cursor: pointer;
    border-radius: 6px;
    font-weight: bold;
    box-shadow: 1px 2px 3px rgba(0,0,0,0.2 );
    color: white;

    padding: 20px;
    padding-top: 40px;
    padding-bottom: 40px;

    width: 20em;    
    height: 7em;
    
    
    background-color: cornflowerblue;
    cursor: pointer;
    font-size: larger;
  }
</style>
