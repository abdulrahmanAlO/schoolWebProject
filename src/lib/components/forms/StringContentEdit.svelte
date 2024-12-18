<script lang="ts">
  import type { Prisma, string_content } from "@prisma/client";
  import { fly } from "svelte/transition";
  import SubmitButton from "./SubmitButton.svelte";
  import { goto, invalidateAll } from "$app/navigation";
  import { onDestroy } from "svelte";

  let {
    string_content_id,
    notify,
    width = $bindable(),
  }: {
    string_content_id: number;
    notify?: (new_text_de?: string, new_string_en?: string) => void;
    width?: number;
  } = $props();
  let de_text = $state("");
  let en_text = $state("");
  $effect(() => {
    new Promise<string_content>(async (res) => {
      return fetch(`/api/string_content/${string_content_id}`)
        .then((r) => r.json())
        .then((r) => res(r));
    }).then((str) => {
      de_text = str.de;
      en_text = str.en;
    });
  });
  async function submit(event: MouseEvent) {
    if (de_text.length == 0 || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
    }
    let req: Prisma.string_contentUpdateInput = { de: de_text, en: en_text };
    let res = await fetch(`/api/string_content/${string_content_id}`, {
      method: "PATCH",
      body: JSON.stringify(req),
    })
      .then((r) => r.json())
      .then(async (r) => {
        if (notify) {
          notify(de_text, en_text);
        }
      });
    console.log("udpated", res);
  }
  onDestroy(()=>width=0)

</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  <input
    type="text"
    bind:value={de_text}
    placeholder="deutscher text"
  />
  <input
    type="text"
    bind:value={en_text}
    placeholder="english text"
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
