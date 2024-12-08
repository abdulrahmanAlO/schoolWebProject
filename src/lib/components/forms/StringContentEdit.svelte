<script lang="ts">
  import type { Prisma, string_content } from "@prisma/client";
  import { fly } from "svelte/transition";
  import SubmitButton from "./SubmitButton.svelte";
  import { goto, invalidateAll } from "$app/navigation";

  let data: { string_content_id: number, notify?: (new_text_de?: string, new_string_en?: string)=>void } = $props();
  let de_text = $state("");
  let en_text = $state("");
  $effect(() => {
    new Promise<string_content>(async (res) => {
      return fetch(`/api/string_content/${data.string_content_id}`)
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
    let res = await fetch(`/api/string_content/${data.string_content_id}`, {
      method: "PATCH",
      body: JSON.stringify(req),
    }).then((r) => r.json()).then(async r=> {
      if (data.notify) {
        data.notify(de_text, en_text);
      }
    });
    console.log("udpated", res);
  }
</script>

<div transition:fly={{ x: 100 }}>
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
    position: absolute;
    top: 0;
    right: 0;
    display: flex;
    flex-direction: column;
    gap: 1em;
    width: 30%;
    background-color: gray;
    padding: 2em;
    border-radius: 1em;
  }
</style>
