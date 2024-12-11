<script lang="ts">
  import { fly } from "svelte/transition";
  import AssignmentContained from "./AssignmentContained.svelte";
  import SubmitButton from "./SubmitButton.svelte";
  import { SolutionTypeEnum, type Prisma, type string_content } from "@prisma/client";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { splitString } from "$lib/assignment";
  import { keys, lang } from "$lib/stores/lang.svelte";
  let {
    width,
    notify,
    edit_with_op,
    input_str = "",
    lesson_id,
    self_id,
    text_id
  }: {
    lesson_id: number;
    self_id?: number;
    width?: number;
    notify?: () => void;
    edit_with_op?: SolutionTypeEnum;
    input_str?: string;
    text_id?: number
  } = $props();

  let solution_str: string = $state("");
  $effect(() => {
    if (input_str) solution_str = input_str;
  });

  let input_num = $derived(
    input_str && edit_with_op ? splitString(input_str, edit_with_op) : undefined
  );
  let create_with_op: SolutionTypeEnum = $state("str_comp");
  let solution_ops = Object.keys(SolutionTypeEnum) as SolutionTypeEnum[];
  let de_text = $state("")
  let en_text = $state("")

  $effect(()=>{
    new Promise<string_content>(async (res) => {
      return fetch(`/api/string_content/${text_id}`)
        .then((r) => r.json())
        .then((r) => res(r));
    }).then((str) => {
      de_text = str.de;
      en_text = str.en;
    });
  })

  async function create() {
    if (!de_text || de_text.length == 0 || !en_text || en_text.length == 0) {
      alert("Bitte vollständigen Namen angeben");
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
    }

    let req: Prisma.AssignmentUpdateInput = {
      text: { update: { de: de_text, en: en_text } },
    };
    if (input_str) req["solution"] = input_str;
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
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  {#if edit_with_op}
    <AssignmentContained
      bind:de_text
      bind:en_text
      op={edit_with_op}
      bind:solution_str
      {input_num}
    ></AssignmentContained>
  {:else}
  <div>
    <select bind:value={create_with_op} onchange={()=>solution_str=""}>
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
      {input_num}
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
