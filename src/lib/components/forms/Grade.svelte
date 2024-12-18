<script lang="ts">
  import type { Prisma } from "@prisma/client";
  import Submit from "./Buttons/Submit.svelte";
  import { fly } from "svelte/transition";
  import { onDestroy } from "svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import Delete from "./Buttons/Delete.svelte";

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
  }

  async function deleteGrade() {
    if (id && confirm("sicher")) {
      await fetch(`/api/grade/${id}`, {method: "DELETE"})
      if (notify) {
        notify();
      }
    }
  }
  onDestroy(() => (width = 0));
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  {#if id}
    {$keys["Action"][$lang]["edit"]}
  {:else}
    {$keys["Action"][$lang]["create"]}
  {/if}
  <input
    type="number"
    bind:value={number}
    placeholder="Klassennummer bzw. grade number"
  />
  <Submit submit_func={submit}></Submit>
  <Delete submit_func={deleteGrade}></Delete>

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
