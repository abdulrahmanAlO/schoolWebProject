<script lang="ts">
  import { fly } from "svelte/transition";
  import AssignmentContained from "./AssignmentContained.svelte";
  import SubmitButton from "./Buttons/Submit.svelte";
  import {
    SolutionTypeEnum,
    type Prisma,
    type string_content,
  } from "@prisma/client";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { splitString } from "$lib/assignment";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import { onDestroy } from "svelte";
  let {
    width,
    notify,
    edit_with_op,
    input_str,
    lesson_id,
    self_id,
    text_id,
  }: {
    lesson_id: number;
    self_id?: number;
    width?: number;
    notify?: () => void;
    edit_with_op?: SolutionTypeEnum;
    input_str?: string;
    text_id?: number;
  } = $props();

  let solution_str: string = $state(input_str ||"");

  let create_with_op: SolutionTypeEnum = $state("str_comp");
  let solution_ops = Object.keys(SolutionTypeEnum) as SolutionTypeEnum[];
  let de_text = $state("");
  let en_text = $state("");

  $effect(() => {
    fetchText();
  });

  async function fetchText() {
    if (!text_id) {
      return;
    }
    await fetch(`/api/string_content/${text_id}`)
      .then((r) => r.json())
      .then((str) => {
        de_text = str.de;
        en_text = str.en;
      });
  }

  async function create() {
    if (!de_text || de_text.length == 0 || !en_text || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
      return;
    }

    let req = {
      Lesson: { connect: { id: lesson_id } },
      op: create_with_op,
      solution: solution_str,
      text: { create: { de: de_text as string, en: en_text as string } },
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
    if (!de_text || de_text.length == 0 || !en_text || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
      return;
    }

    let req: Prisma.AssignmentUpdateInput = {
      text: { update: { de: de_text, en: en_text } },
    };
    if (solution_str!=="") req["solution"] = solution_str;
    let res = await fetch(`/api/assignment/${self_id}`, {
      method: "PATCH",
      body: JSON.stringify(req),
    }).then((r) => r.json());
    console.log(res);
    if (notify) {
      notify();
    }
  }
  let submit = $edit_mode == "create" ? create : edit;

  onDestroy(() => (width = 0));
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  {#if edit_with_op}
    <AssignmentContained
      bind:de_text
      bind:en_text
      op={edit_with_op}
      bind:solution_str
      edit_mode={true}
    ></AssignmentContained>
  {:else}
    <div>
      <select bind:value={create_with_op} onchange={() => (solution_str = "")}>
        {#each solution_ops as op}
          <option value={op}>{$keys.SolutionType[$lang][op].op}</option>
        {/each}
      </select>
    </div>
    <AssignmentContained
      bind:de_text
      bind:en_text
      bind:op={create_with_op}
      bind:solution_str
    ></AssignmentContained>
  {/if}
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
