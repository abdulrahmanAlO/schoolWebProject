<script lang="ts">
  import { fly } from "svelte/transition";
  import Edublock from "./Edublock.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte";

  let {
    unique_keys,
    string_contents,
    clickAction,
    changeWindowToForm,
  }: {
    unique_keys: (string | number)[];
    clickAction: (arg: string | number) => void;
    string_contents: string[];
    changeWindowToForm: () => void;
  } = $props();
</script>

<div>
  <div class="center">
    {#each unique_keys as key, i}
      {#key key}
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
