<script lang="ts">
  import type {
    load_lessons_from_subject,
    load_lessons_from_subject_req,
  } from "$lib/server/api";
  import { lang } from "$lib/stores/lang.svelte";
  import { fly } from "svelte/transition";
  import SubmitButton from "./SubmitButton.svelte";
  import type { Prisma } from "@prisma/client";
  import { onDestroy } from "svelte";

  let {
    refer_to_by_id,
    parent_subject_id,
    width = $bindable(0),
    notify
  }: {
    refer_to_by_id: number;
    parent_subject_id: number;
    width?: number;
    notify?: ()=> void
  } = $props();
  let req: load_lessons_from_subject_req = {
    lang: $lang,
    id: parent_subject_id,
  };

  let lessons = fetch("/api/subject", {
    method: "PUT",
    body: JSON.stringify(req),
  })
    .then((r) => r.json() as Promise<load_lessons_from_subject | undefined>)
    .then((r) => {
      if (!r) {
        return [];
      }
      return r.filter(lesson=> lesson.id != refer_to_by_id);
    });

  async function submit() {
    let req: Prisma.LessonUpdateInput = {ReferTo: {connect: {id: (await lessons)[selected_lesson_idx].id}}}
    let res = await fetch(`/api/lesson/${refer_to_by_id}`, {method: "PATCH", body: JSON.stringify(req)})
    console.log("connected", res);
    
    if (notify) {
        notify()
    }
  }


  onDestroy(()=>width=0)

  let selected_lesson_idx: number = $state(0);
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  {#await lessons}
    loading lessons
  {:then lesson_arr}
    <select bind:value={selected_lesson_idx} placeholder="keine ausgewählt">
      {#each lesson_arr as lesson}
        {#if lesson.Header}
          <option value={lesson.id}>
            {lesson.Header[$lang]}
          </option>
        {/if}
      {/each}
    </select>
  {/await}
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
