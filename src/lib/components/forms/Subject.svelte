<script lang="ts">
  import type { Prisma, string_content } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";
  import { fly } from "svelte/transition";

  let data: { grade_id: number } = $props();
  let de_text = $state("");
  let en_text = $state("");

  async function submit(event: MouseEvent) {
    if (de_text.length == 0 || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
    }

    let req = {
      Grade: { connect: { id: data.grade_id } },
      name: { create: { de: de_text, en: en_text } },
    } satisfies Prisma.SubjectCreateInput;

    let res = await fetch("/api/subject", {
      method: "POST",
      body: JSON.stringify(req),
    }).then((r) => r.json());
    console.log("created", res);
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
    display: flex;
    flex-direction: column;
    gap: 1em;
    width: 30%;
    background-color: gray;
    padding: 2em;
    border-radius: 1em;
  }
</style>
