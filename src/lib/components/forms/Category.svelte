<script lang="ts">
  import type {
    load_categories_from_subject_req,
    load_categories_from_subjects,
    load_lesson_from_subject,
  } from "$lib/server/api";
  import { lang } from "$lib/stores/lang.svelte";
  import type { Category, Prisma } from "@prisma/client";
  import { fly } from "svelte/transition";
  import SubmitButton from "./SubmitButton.svelte";
  import { onDestroy } from "svelte";

  let {
    subject_id,
    lesson,
    width = $bindable(0),
    notify,
  }: {
    subject_id: number;
    lesson: load_lesson_from_subject[number];
    width?: number;
    notify?: () => void;
  } = $props();

  let categories = $derived(loadCategories());
  let selected_category: Category | undefined = $state(undefined);
  let new_category = $state({
    name: { create: { de: "", en: "" } },
    Lessons: { connect: { id: lesson.id } },
  } satisfies Prisma.CategoryCreateInput);
  async function loadCategories() {
    let req: load_categories_from_subject_req = { subject_id };
    return (await fetch("/api/category", {
      method: "PATCH",
      body: JSON.stringify(req),
    })
      .then((r) => r.json())
      .then((r) => {
        console.log(r);
        return r;
      })) as load_categories_from_subjects;
  }

  async function submitEdit(event: MouseEvent) {
    let req: Prisma.LessonUpdateInput;
    if (selected_category) {
      req = {
        Category: { connect: { id: selected_category?.id } },
      };
    } else {
      req = {
        Category: { disconnect: true },
      };
    }
    let res = await fetch(`/api/lesson/${lesson.id}`, {
      method: "PATCH",
      body: JSON.stringify(req),
    }).then((r) => r.json());
    if (notify) {
      notify();
    }
  }

  async function submitCreate() {
    await fetch("/api/category", {
      method: "POST",
      body: JSON.stringify(new_category),
    }).then((r) => r.json());
    if (notify) {
      notify();
    }
  }
  onDestroy(()=>width=0)
</script>

<div class="main" transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  <div>
    <p>Categorie auswählen</p>
    {#if lesson.Header}
      <p>
        für {lesson.Header[$lang]}
      </p>
    {/if}
  </div>
  {#await categories}
    loading categories
  {:then category_arr}
    <select bind:value={selected_category} placeholder="keine ausgewählt">
      {#each category_arr as category}
        {#if category.name}
          <option value={null}> Keine </option>
          <option value={category}>
            {category.name[$lang]}
          </option>
        {/if}
      {/each}
    </select>
  {/await}
  <SubmitButton submit_func={submitEdit}></SubmitButton>
  <p>Neue Categorie</p>
  <input
    bind:value={new_category["name"]["create"]["de"]}
    placeholder="deutscher Name"
  />
  <input
    bind:value={new_category["name"]["create"]["en"]}
    placeholder="englischer Name"
  />
  <SubmitButton submit_func={submitCreate}></SubmitButton>
</div>

<style>
  div.main {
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
