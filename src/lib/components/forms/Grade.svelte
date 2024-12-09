<script lang="ts">
  import type { Prisma } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";
  import { fly } from "svelte/transition";

  let { number = 0, id }: { number?: number; id?: number } = $props();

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
    console.log(res);
  }
</script>

<div in:fly={{ x: 100 }}>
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
    width: 30%;
    background-color: gray;
    padding: 2em;
    border-radius: 1em;
  }
</style>
