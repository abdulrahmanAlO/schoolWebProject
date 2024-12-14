<script module lang="ts">
  export type content_type = {unique_key: string | number, display_content:string};
  export type content_container = (content_type & {sub_contents?: content_type[]})[]
</script>

<script lang="ts">
  import Edublock from "./Edublock.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  
  let data: {
    content: {unique_key: string | number, display_content:string, category_unique_key?: number}[];
    clickAction: (arg: string | number) => void;
    changeWindowToForm: () => void;
    categorize?: { unique_key: string | number; display_content: string };
  } = $props();
  let content: content_container = $derived(formContent(data.content, data.categorize))
  function formContent(content: typeof data.content, categorize: typeof data.categorize) {
    if (!categorize) {
      return content;
    }
    let categorized_content = [];
    let uncategorized_content = [];
    content.forEach(value=> {
      if (value.category_unique_key) {
        
      }
    })
    return []
  }
</script>

<div>
  <div class="center">
    {#each unique_keys as key, i}
      {#key string_contents[i]}
        <Edublock click={() => clickAction(key)} display={string_contents[i]}
        ></Edublock>
      {/key}
    {/each}
  </div>
  {#if $edit_mode == "create"}
    <Edublock display="+" click={changeWindowToForm}></Edublock>
  {/if}
</div>

<style>
  div.center {
    background-color: transparent;
    margin: 5em 0em;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 10px;
    /* animation: aasba 2s forwards; */
    will-change: transform, box-shadow;
    backface-visibility: hidden;
  }
  @keyframes aasba {
    0% {
      transform: scale(1);
      transform: translateY(3em);
      box-shadow: none;
    }
    100% {
      transform: scale(1.2);
      transform: translateY(-3em);
      box-shadow: none;
    }
  }

  @keyframes box-shadow {
    0% {
      box-shadow: 0 0 0px rgb(0, 0, 0);
    }
    100% {
      box-shadow: 0 0 2em rgb(0, 0, 0);
    }
  }
</style>
