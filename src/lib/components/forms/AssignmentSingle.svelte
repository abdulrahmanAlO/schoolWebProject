<script lang="ts">
  import { fly } from "svelte/transition";
  import AssignmentContained from "./AssignmentContained.svelte";
  import SubmitButton from "./SubmitButton.svelte";
  import type { Prisma, SolutionTypeEnum } from "@prisma/client";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  let {
    width,
    notify,
    op = "str_comp",
    en_text,
    de_text,
    input_str = "",
    lesson_id,
    self_id
  }: {
    lesson_id: number
    self_id?: number
    width?: number;
    notify?: () => void;
    op?: SolutionTypeEnum;
    en_text?: string;
    de_text?: string;
    input_str?: string;
  } = $props();

  async function create() {
    if (!de_text|| de_text.length == 0 || !en_text || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
    }

    let req = { Lesson: {connect: {id:lesson_id}}, op,solution: input_str, text: { create: { de: de_text as string, en: en_text as string } },
    } satisfies Prisma.AssignmentCreateInput;

    let res = await fetch("/api/assignment", {
      method: "POST",
      body: JSON.stringify(req),
    }).then((r) => r.json());
    console.log("created", res);

    if (notify) {
      notify();
    }
  }
  async function edit() {
    if (!de_text|| de_text.length == 0 || !en_text || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
    }
  }
  let submit = $edit_mode == "create"? create: edit;
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  <AssignmentContained></AssignmentContained>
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
