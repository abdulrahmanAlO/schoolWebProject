<script lang="ts">
  import type {
    load_categories_from_subject_req,
    load_categories_from_subjects,
    load_lesson_from_subject,
  } from "$lib/server/api";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import type { Category, Prisma } from "@prisma/client";
  import { fly } from "svelte/transition";
  import SubmitButton from "./Buttons/Submit.svelte";
  import { onDestroy } from "svelte";
  import Delete from "./Buttons/Delete.svelte";

  let {
    subject_id,
    lesson,
    width = $bindable(0),
    notify,
    notifyDelete,
  }: {
    subject_id: number;
    lesson: load_lesson_from_subject[number];
    width?: number;
    notify?: () => void;
    notifyDelete?: () => void;
  } = $props();

  let categories = $state(loadCategories(true));

  let selected_category: Category | null = $state(null);

  let new_category = $state({
    name: { create: { de: "", en: "" } },
    Lessons: { connect: { id: lesson.id } },
  } satisfies Prisma.CategoryCreateInput);

  $effect(() => {
    loadLesson(lesson);
  });

  async function loadLesson(new_lesson: load_lesson_from_subject[number]) {
    categories.then((r) => {
      if (new_lesson.category_id) {
        selected_category = find_category(
          new_lesson.category_id,
          r
        ) as load_categories_from_subjects[number];
      }
      return r;
    });
  }

  async function loadCategories(load_selected?: boolean) {
    let req: load_categories_from_subject_req = { subject_id };
    let categories = await fetch("/api/category", {
      method: "PATCH",
      body: JSON.stringify(req),
    }).then((r) => r.json() as Promise<load_categories_from_subjects>);
    return categories;
  }

  function find_category(
    id: number,
    category_arr: load_categories_from_subjects,
    only_name?: boolean
  ) {
    let cat = category_arr.find((c) => c.id == lesson.category_id);
    if (!cat || !cat.name) {
      return null;
    }
    if (only_name) {
      return cat.name[$lang];
    }
    return cat;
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
    let new_cat = await fetch("/api/category", {
      method: "POST",
      body: JSON.stringify(new_category),
    }).then((r) => r.json());
    categories = loadCategories().then((r) => {
      selected_category = r.find((c) => new_cat?.id == c.id) || null;
      return r;
    });
  }

  async function submitDelete() {
    if (confirm("sicher")) {
      await fetch(`/api/category/${lesson.category_id}`, { method: "DELETE" });
      if (notifyDelete) {
        notifyDelete();
      }
    }
  }

  async function submitDeleteLesson() {
    if (confirm("sicher")) {
      await fetch(`/api/lesson/${lesson.id}`, { method: "DELETE" });
      if (notify) {
        notify();
      }
    }
  }

  onDestroy(() => (width = 0));
</script>

<div
  class="main"
  transition:fly={{ x: "100%", duration: 200 }}
  bind:clientWidth={width}
>
  {#if lesson.Header}
    <h3>{lesson.Header[$lang]}</h3>
  {/if}
  <Delete submit_func={submitDeleteLesson}></Delete>
  <div>
    <p>{$keys["Category"][$lang]["choose"]}</p>
  </div>

  {#await categories}
    {$keys["Category"][$lang]["loading"]}
  {:then category_arr}
    <select bind:value={selected_category} placeholder="keine ausgewählt">
      <option value={null}> {$keys["Category"][$lang]["none"]} </option>
      {#each category_arr as category}
        {#if category.name}
          <option value={category}>
            {category.name[$lang]}
          </option>
        {/if}
      {/each}
    </select>
  {/await}
  <SubmitButton submit_func={submitEdit}></SubmitButton>
  <p>{$keys["Category"][$lang]["new"]}</p>
  <input
    bind:value={new_category["name"]["create"]["de"]}
    placeholder="deutscher Name"
  />
  <input
    bind:value={new_category["name"]["create"]["en"]}
    placeholder="englischer Name"
  />
  <SubmitButton submit_func={submitCreate}></SubmitButton>
  {#if lesson.category_id}
    {#await categories then category_arr}
      <p>
        {$keys["Category"][$lang]["delete"].replace(
          "*",
          find_category(lesson.category_id, category_arr, true) as string
        )}
      </p>
      <SubmitButton submit_func={submitDelete}></SubmitButton>
    {/await}
  {/if}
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
