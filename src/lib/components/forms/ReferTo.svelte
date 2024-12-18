<script lang="ts">
  import type {
    load_lessons_from_subject,
    load_lessons_from_subject_req,
  } from "$lib/server/api";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import { fly } from "svelte/transition";
  import SubmitButton from "./Buttons/Submit.svelte";
  import type { Prisma } from "@prisma/client";
  import { onDestroy } from "svelte";

  let {
    refer_to_by_id,
    parent_subject_id,
    refer_to_id,
    width = $bindable(0),
    notify,
  }: {
    refer_to_by_id: number;
    parent_subject_id: number;
    refer_to_id?: number;
    width?: number;
    notify?: () => void;
  } = $props();
  let req: load_lessons_from_subject_req = $derived({
    lang: $lang,
    id: parent_subject_id,
  });

  let lessons = $derived(loadLessons(req));

  async function loadLessons(req:load_lessons_from_subject_req) {
    return fetch("/api/subject", {
      method: "PUT",
      body: JSON.stringify(req),
    })
      .then((r) => r.json() as Promise<load_lessons_from_subject | undefined>)
      .then((r) => {
        if (!r) {
          return [];
        }
        if (refer_to_id) {
          selected_lesson_idx =
            r.findIndex((lesson) => lesson.id == refer_to_id) || null;
        }
        return r.filter((lesson) => lesson.id != refer_to_by_id);
      });
  }

  async function submit() {
    let req: Prisma.LessonUpdateInput;
    if (selected_lesson_idx) {
      req = {
        ReferTo: { connect: { id: (await lessons)[selected_lesson_idx].id } },
      };
    } else {
      req = {
        ReferTo: { disconnect: true },
      };
    }
    await fetch(`/api/lesson/${refer_to_by_id}`, {
      method: "PATCH",
      body: JSON.stringify(req),
    });

    if (notify) {
      notify();
    }
  }

  onDestroy(() => (width = 0));

  let selected_lesson_idx: number | null = $state(null);
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  {#await lessons}
    loading lessons
  {:then lesson_arr}
    <select bind:value={selected_lesson_idx} placeholder="keine ausgewählt">
      <option value={null}>{$keys["Category"][$lang]["none"]}</option>
      {#each lesson_arr as lesson, i}
        {#if lesson.Header}
          <option value={i}>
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
