<script lang="ts">
  import { fly } from "svelte/transition";

  let {
    click,
    display,
    svg_ref,
    title,
  }: {
    click: Function;
    display: string | number;
    title?: string | number;
    svg_ref?: string;
  } = $props();
</script>

<div class="main" transition:fly={{ x: 100, duration: 250 }}>
  <button class="edublock" onclick={() => click()}
    ><div class="flex">
      <div>
        {#if title}
          <p>{title}</p>
        {/if}
        <p>{display}</p>
      </div>
      <p class="grow"></p>
      {#if svg_ref}
        <img src="/topic_svgs/{svg_ref}" alt="img" />
      {/if}
    </div></button
  >
</div>

<style>
  div.main {
    text-align: center;
  }
  .edublock {
    border: 0;
    cursor: pointer;
    border-radius: 6px;
    font-weight: bold;
    box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.2);
    color: white;

    align-content: center;
    padding: 0px 10px;

    width: 20em;
    height: 7em;

    background-color: rgba(0, 18, 178, 0.716);
    cursor: pointer;
    font-size: larger;
  }
  .edublock:hover {
    animation: box-shadow 1s forwards cubic-bezier(0.075, 0.82, 0.165, 1);
  }
  .flex {
    display: flex;
    flex-direction: column;
  }
  .grow {
    flex-grow: 1;
  }
  .edublock img {
    display: inline-block;
    vertical-align: middle;
    margin: 0.5em;
    height: 2em;
    object-fit: contain;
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
