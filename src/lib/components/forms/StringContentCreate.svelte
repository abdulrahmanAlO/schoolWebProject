<script lang="ts">
  import type { Prisma, string_content } from "@prisma/client";
  import { fly } from "svelte/transition";
  import SubmitButton from "./SubmitButton.svelte";
  import type {
    forSelect as forSelectType,
    string_content_create_req,
  } from "$lib/server/api";
  import { invalidateAll } from "$app/navigation";
  import { onDestroy } from "svelte";

  let {
    forSelect,
    notify,
    parent_id,
    width = $bindable(),
  }: {
    parent_id: number;
    forSelect: forSelectType;
    notify: () => void;
    width?: number;
  } = $props();
  let de_text = $state("");
  let en_text = $state("");
  async function submit(event: MouseEvent) {
    if (de_text.length == 0 || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
    }
    let req: string_content_create_req = {
      de: de_text,
      en: en_text,
      forSelect: forSelect,
      id: parent_id,
    };
    let res = await fetch(`/api/string_content`, {
      method: "POST",
      body: JSON.stringify(req),
    })
      .then((r) => r.json())
      .then((r) => {
        invalidateAll();
        notify();
      });
    console.log("created", res);
  }
  onDestroy(()=>width=0)

</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  <div>
    {forSelect}
  </div>
  <input
    type="text"
    bind:value={de_text}
    placeholder="deutscher Name des Themas"
  />
  <input
    type="text"
    bind:value={en_text}
    placeholder="english name of subject"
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
