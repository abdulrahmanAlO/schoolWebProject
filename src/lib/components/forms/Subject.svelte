<script lang="ts">
  import type { Prisma, string_content } from "@prisma/client";
  import SubmitButton from "./Buttons/Submit.svelte";
  import { fly } from "svelte/transition";
  import { onDestroy } from "svelte";

  let {
    grade_id,
    notify,
    subject_id,
    width = $bindable(),
  }: {
    grade_id: number;
    subject_id?: number;
    notify?: () => void;
    width?: number;
  } = $props();
  let de_text = $state("");
  let en_text = $state("");

  async function submit(event: MouseEvent) {
    if (de_text.length == 0 || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
    }

    let req = {
      Grade: { connect: { id: grade_id } },
      name: { create: { de: de_text, en: en_text } },
    } satisfies Prisma.SubjectCreateInput;

    let res = await fetch("/api/subject", {
      method: "POST",
      body: JSON.stringify(req),
    }).then((r) => r.json());
    console.log("created", res);

    if (notify) {
      notify();
    }
  }
  onDestroy(() => (width = 0));
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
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
