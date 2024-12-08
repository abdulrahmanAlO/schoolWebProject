<script lang="ts">
    import type { Prisma, string_content } from "@prisma/client";
    import { fly } from "svelte/transition";
    import SubmitButton from "./SubmitButton.svelte";
  import type { forSelect, string_content_create_req } from "$lib/server/api";
  import { invalidateAll } from "$app/navigation";
  
    let data: { parent_id: number, forSelect: forSelect, notify: ()=>void } = $props();
    let de_text = $state("");
    let en_text = $state("");
    async function submit(event: MouseEvent) {
      if (de_text.length == 0 || en_text.length == 0) {
        alert("Bitte vollständigen Namen angeben");
      }
      let req: string_content_create_req = { de: de_text, en: en_text, forSelect: data.forSelect, id: data.parent_id };
      let res = await fetch(`/api/string_content`, {
        method: "POST",
        body: JSON.stringify(req),
      }).then((r) => r.json()).then(r=> {
        invalidateAll();
        data.notify();
    });
      console.log("created", res);
    }


  </script>
  
  <div class="main" transition:fly={{ x: 100 }}>
    <div>
        {data.forSelect}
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
    div.main {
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
  