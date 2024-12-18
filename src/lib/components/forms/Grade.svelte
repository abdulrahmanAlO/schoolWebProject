<script lang="ts">
  import type { Prisma } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";
  import { fly } from "svelte/transition";
  import { onDestroy } from "svelte";

  let {
    number = 0,
    id,
    notify,
    width = $bindable(0),
  }: {
    number?: number;
    id?: number;
    notify?: () => void;
    width?: number;
  } = $props();

  async function submit(event: MouseEvent) {
    let req: Prisma.GradeUpdateInput | Prisma.GradeCreateInput = { number };
    let res;
    if (id) {
      res = await fetch(`/api/grade/${id}`, {
        method: "PATCH",
        body: JSON.stringify(req),
      }).then((r) => r.json());
    } else {
      res = await fetch("/api/grade", {
        method: "POST",
        body: JSON.stringify(req),
      }).then((r) => r.json());
    }
    if (notify) {
      notify();
    }
    console.log(res);
  }
  onDestroy(()=>width=0)

</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  {#if id}
    Anpassen
  {:else}
    Anlegen
  {/if}
  <input
    type="number"
    bind:value={number}
    placeholder="Klassennummer bzw. grade number"
  />
  <SubmitButton submit_func={submit}></SubmitButton>
</div>

<style>
  div {
    display: flex;
    flex-direction: column;
    gap: 1em;
    width: 20%;
    background-color: gray;
    padding: 2em;
    border-radius: 1em;
    position: absolute;
    right: 0;
    top: 10px;
  }
</style>
